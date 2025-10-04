
import { FetchEvents, FetchEventsForUser } from "../../Services/AuthServices"
import { useCalendarApp, ScheduleXCalendar } from '@schedule-x/react'
import {
  createViewDay,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from '@schedule-x/calendar'
import { createEventsServicePlugin } from '@schedule-x/events-service'
export interface Event {
    eventId: string;
    title: string;
    description: string;
    createdAt: string;
    scheduledAt: string;
    isDeleted: boolean;
    userId: string;
    user?: User;
}
import '@schedule-x/theme-default/dist/index.css'
import type { User } from "../../data/interfaces"
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
function CalendarApp({userid,update}:{userid:string,update:boolean}) {
    const eventsService = useState(() => createEventsServicePlugin())[0]
  
    // Create calendar once (on first render)
    const calendar = useCalendarApp({
      views: [createViewDay(), createViewWeek(), createViewMonthGrid(), createViewMonthAgenda()],
      events: [], // start empty
      plugins: [eventsService]
    })
   
    const [eventsData, setEventsData] = useState<Event[]>([]);
    async function fetchData() {
        //const res = await FetchEvents()
        const res=await FetchEventsForUser(userid);
        if(res?.status!=200){
         Swal.fire({
            title:'Error',
            text:'Failed Fetching User Events',
            icon:'error'
         })
        } 
        if (res?.data?.data) {
          setEventsData(res.data.data)
        }
      }
    useEffect(()=>{
          fetchData();
    },[update]);
    // Fetch event data
    useEffect(() => {
     
      fetchData()
    }, [])
  
    // When calendar and eventsData are ready, set events on calendar
    useEffect(() => {
      if (!calendar) return // wait for calendar to initialize
  
      const mappedEvents = eventsData.map(event => {
        const date = new Date(event.scheduledAt).toISOString().split('T')[0]
        const startDate = new Date(event.scheduledAt);
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // +1 hour


        const start2 = new Date(event.scheduledAt).toISOString() // string with time
  const endDate2 = new Date(new Date(event.scheduledAt).getTime() + 60*60*1000)
  const end2= endDate2.toISOString()
        return {
          id: event.eventId,
          title: event.title,
          start: `${date}`,
          end: `${date}`,
         // start:start2,
          //end:end2
          
        }
      })
      console.log('events',mappedEvents);
  
      calendar.events.set(mappedEvents)
    }, [calendar, eventsData]) // run when calendar or eventsData changes
  
    if (!calendar) return <div>Loading calendar...</div>
  
    return (
      <div className="fullwidth flex-row marginTop" style={{ borderRadius: '25px', marginTop: '10px' }}>
        <ScheduleXCalendar calendarApp={calendar} />
      </div>
    )
  }
  export default CalendarApp;
  