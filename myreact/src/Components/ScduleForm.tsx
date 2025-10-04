import React, { useState } from 'react';
import { Button, TimePicker, Select, Space, Typography } from 'antd';
import type { TimePickerProps } from 'antd';
import dayjs from 'dayjs';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Title } = Typography;

export type ScheduleItem = {
  day: string;
  startTime: string;
  endTime: string;
  courseofferingId?:string;
  Id?:string;
};

type ScheduleFormProps = {
  value: ScheduleItem[];
  onChange: (schedule: ScheduleItem[]) => void;
};

const daysOfWeek = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
];

const ScheduleForm: React.FC<ScheduleFormProps> = ({ value, onChange }) => {
  const [schedule, setSchedule] = useState<ScheduleItem[]>(value || []);

  const handleAdd = () => {
    const newItem: ScheduleItem = {
      day: 'Monday',
      startTime: '08:00',
      endTime: '09:00',
    };
    const updated = [...schedule, newItem];
    setSchedule(updated);
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    const updated = [...schedule];
    updated.splice(index, 1);
    setSchedule(updated);
    onChange(updated);
  };

  const handleChange = (
    index: number,
    field: keyof ScheduleItem,
    value: string
  ) => {
    const updated = [...schedule];
    updated[index][field] = value;
    setSchedule(updated);
    onChange(updated);
  };

  return (
    <div>
      <Title level={5}>Schedule</Title>
      {schedule.map((item, index) => (
        <Space key={index} style={{ display: 'flex', marginBottom: 8 }} align="start">
          <Select
            value={item.day}
            onChange={(val) => handleChange(index, 'day', val)}
            style={{ width: 120 }}
          >
            {daysOfWeek.map((day) => (
              <Option key={day} value={day}>
                {day}
              </Option>
            ))}
          </Select>
          <TimePicker
            value={dayjs(item.startTime, 'HH:mm')}
            format="HH:mm"
            onChange={(val) =>
              handleChange(index, 'startTime', val?.format('HH:mm') || '08:00')
            }
          />
          <TimePicker
            value={dayjs(item.endTime, 'HH:mm')}
            format="HH:mm"
            onChange={(val) =>
              handleChange(index, 'endTime', val?.format('HH:mm') || '09:00')
            }
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleRemove(index)}
          />
        </Space>
      ))}
      <Button icon={<PlusOutlined />} type="dashed" onClick={handleAdd}>
        Add Schedule
      </Button>
    </div>
  );
};

export default ScheduleForm;
