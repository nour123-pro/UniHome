import React, { useEffect, useRef } from 'react';
import type { ScheduleItem } from './ScduleForm';
import { FetchScheduleByCourseOfferingId } from '../Services/AuthServices';

declare global {
  interface Window {
    FullCalendar: any;
  }
}

interface Props {
  courseofferingid: string;
}

const getNextDateForDay = (day: number): string => {
  const today = new Date();
  const resultDate = new Date();
  const todayDay = today.getDay(); // 0 = Sunday ... 6 = Saturday
  const diff = (day + 7 - todayDay) % 7;
  resultDate.setDate(today.getDate() + diff);
  return resultDate.toISOString().split('T')[0]; // "YYYY-MM-DD"
};

const CourseScheduleCalendarWithCDN: React.FC<Props> = ({ courseofferingid }) => {
  const calendarRef = useRef<HTMLDivElement>(null);

  const initializeCalendar = (events: any[]) => {
    if (calendarRef.current && window.FullCalendar) {
      const calendar = new window.FullCalendar.Calendar(calendarRef.current, {
        initialView: 'timeGridWeek',
        themeSystem: 'standard',
        headerToolbar: {
          left: 'prev,next today',
          center: 'title',
          right: 'timeGridWeek,timeGridDay',
        },
        allDaySlot: false,
        slotLabelFormat: {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true, // 🕒 forces AM/PM
        },
        events,
      });

      calendar.render();

      return () => {
        calendar.destroy();
      };
    }
  };

  const fetchDataAndInitialize = async () => {
    try {
      const response = await FetchScheduleByCourseOfferingId(courseofferingid);
      const data: ScheduleItem[] = response?.data?.data || [];

      if (!data || data.length === 0) {
        initializeCalendar([]);
        return;
      }

      const eventList = data.map((schedule: ScheduleItem) => {
        const date = getNextDateForDay(Number(schedule.day));
        return {
          title: '📘 Scheduled Class',
          start: `${date}T${schedule.startTime}:00`, // ⏰ Add seconds for ISO
          end: `${date}T${schedule.endTime}:00`,
          backgroundColor: '#10B981',
          borderColor: '#047857',
          textColor: 'white',
          display: 'block',
          extendedProps: {
            courseOfferingId: schedule.courseofferingId,
            scheduleId: schedule.Id,
          },
        };
      });

      initializeCalendar(eventList); // 📅 Initialize calendar AFTER fetching
    } catch (error) {
      console.error('Error fetching schedule data:', error);
      initializeCalendar([]); // Render empty calendar on error
    }
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/fullcalendar@6.1.8/index.global.min.js';
    script.async = true;
    script.onload = () => {
      fetchDataAndInitialize();
    };
    script.onerror = () => console.error('Failed to load FullCalendar');
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [courseofferingid]); // 🔁 Re-run if courseofferingid changes

  return (
    <div>
      <h2 style={{ color: '#2563eb', fontWeight: '600', marginBottom: '1rem' }}>Course Schedule</h2>
      <div id="calendar" ref={calendarRef} style={{ width: '100%', height: '800px' }} />
    </div>
  );
};

export default CourseScheduleCalendarWithCDN;
