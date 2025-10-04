import React, { useEffect, useState } from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Typography,
  IconButton,
} from '@mui/material';
import { ExpandLess, ExpandMore, Menu as MenuIcon } from '@mui/icons-material';
import type { Course, Lesson } from '../AdvisorPage';
import { FetchLessonsForCourse } from '../../Services/AuthServices';

export default function LessonSidebar({course}:{course:Course}) {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openLessons, setOpenLessons] = useState(true);
 
  const currentLesson = 3;
  const totalLessons = 12;
  const lessonsdefault = [
    {
      id: 0,
      title: "Introduction to Programming",
      duration: "5:30",
      completed: true
    },
    {
      id: 1,
      title: "Variables and Data Types",
      duration: "8:20",
      completed: true
    },
    {
      id: 2,
      title: "Conditional Statements",
      duration: "10:15",
      completed: true
    },
    {
      id: 3,
      title: "Loops and Iteration",
      duration: "12:00",
      completed: false
    },
    {
      id: 4,
      title: "Functions and Parameters",
      duration: "14:10",
      completed: false
    },
    {
      id: 5,
      title: "Arrays and Collections",
      duration: "11:45",
      completed: false
    },
    {
      id: 6,
      title: "Objects and Classes",
      duration: "13:30",
      completed: false
    },
    {
      id: 7,
      title: "Inheritance & Polymorphism",
      duration: "9:50",
      completed: false
    },
    {
      id: 8,
      title: "Error Handling",
      duration: "7:40",
      completed: false
    },
    {
      id: 9,
      title: "File Input/Output",
      duration: "10:05",
      completed: false
    },
    {
      id: 10,
      title: "Recursion",
      duration: "6:55",
      completed: false
    },
    {
      id: 11,
      title: "Project Wrap-up",
      duration: "15:00",
      completed: false
    }
  ];
  

  const lessons = Array.from({ length: totalLessons }).map((_, index) => ({
    title: `Lesson ${index + 1}`,
    id: index,
  }));

  const[lessonsdata,setlessonsdata]=useState<any[]>(lessonsdefault);
  const HandleInitialazation=async ()=>{
      const data=await FetchLessonsForCourse(course.courseId);

      if(data?.status==200){
        setlessonsdata(data.data.data);
      };
      
  };
  useEffect(()=>{
   HandleInitialazation();
  },[course]);

  return (
    <>
      <IconButton onClick={() => setOpenDrawer(true)} >
        <MenuIcon />
      </IconButton>

      <Drawer anchor="right" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <div style={{ width: 250, padding: 16 }}>
          <Typography variant="h6" gutterBottom>
            Course Lessons
          </Typography>

          <List component="nav">
            <ListItemButton onClick={() => setOpenLessons(!openLessons)}>
              <ListItemText primary="Lessons" />
              {openLessons ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>

            <Collapse in={openLessons} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {lessonsdata.map((lesson, index) => (
                  <ListItemButton
                    key={index}
                    sx={{
                      pl: 4,
                      backgroundColor: index === currentLesson ? '#e3f2fd' : 'transparent',
                    }}
                    onClick={() => {
                      console.log(`Go to lesson ${index}`);
                      setOpenDrawer(false);
                    }}
                  >
                    <ListItemText primary={lesson.title} />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          </List>
        </div>
      </Drawer>
    </>
  );
}
