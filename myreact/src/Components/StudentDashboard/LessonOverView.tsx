import React, { useEffect, useState } from 'react';
import {
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Typography,
  Container,
  Box,
  Button,
  Step,
  StepButton,
  Stepper,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import type { Course, Lesson } from '../AdvisorPage';
import { FetchLessonsForCourse } from '../../Services/AuthServices';
//import CheckCircleIcon from '@mui/icons-material/CheckCircle';
export default function LessonOverView({ course }: { course: Course }) {
  const [openLessons, setOpenLessons] = useState(true);
 const [currentLesson, setcurrentLesson] = useState<Lesson>();
 const [activeStep, setActiveStep] = React.useState(0);
 const [completed, setCompleted] = React.useState<{
   [k: number]: boolean;
 }>({});


  const lessonsdefault = [
    {
      lessonId: 0,
      title: "Introduction to Programming",
      duration: "5:30",
      completed: false,
    },
    {
      lessonId: 1,
      title: "Variables and Data Types",
      duration: "8:20",
      completed: false,
    },
    {
      lessonId: 2,
      title: "Conditional Statements",
      duration: "10:15",
      completed: false,
    },
    {
      lessonId: 3,
      title: "Loops and Iteration",
      duration: "12:00",
      completed: false,
    },
    {
      lessonId: 4,
      title: "Functions and Parameters",
      duration: "14:10",
      completed: false,
    },
    {
      lessonId: 5,
      title: "Arrays and Collections",
      duration: "11:45",
      completed: false,
    },
    {
      lessonId: 6,
      title: "Objects and Classes",
      duration: "13:30",
      completed: false,
    },
    {
      lessonId: 7,
      title: "Inheritance & Polymorphism",
      duration: "9:50",
      completed: false,
    },
    {
      lessonId: 8,
      title: "Error Handling",
      duration: "7:40",
      completed: false,
    },
    {
      lessonId: 9,
      title: "File Input/Output",
      duration: "10:05",
      completed: false,
    },
    {
      lessonId: 10,
      title: "Recursion",
      duration: "6:55",
      completed: false,
    },
    {
      lessonId: 11,
      title: "Project Wrap-up",
      duration: "15:00",
      completed: false,
    }
  ];
    const steps = lessonsdefault.map((lesson) => lesson.title);
 const totalSteps = () => {
   return steps.length;
 };

 const completedSteps = () => {
   return Object.keys(completed).length;
 };

 const isLastStep = () => {
   return activeStep === totalSteps() - 1;
 };

 const allStepsCompleted = () => {
   return completedSteps() === totalSteps();
 };

 const handleNext = () => {
   const newActiveStep =
     isLastStep() && !allStepsCompleted()
       ? // It's the last step, but not all steps have been completed,
         // find the first step that has been completed
         steps.findIndex((step, i) => !(i in completed))
       : activeStep + 1;
   setActiveStep(newActiveStep);
 };

 const handleBack = () => {
   setActiveStep((prevActiveStep) => prevActiveStep - 1);
 };

 const handleStep = (step: number) => () => {
   setActiveStep(step);
   
 };

 const handleComplete = () => {
   setCompleted({
     ...completed,
     [activeStep]: true,
   });
   handleNext();
 };

 const handleReset = () => {
   setActiveStep(0);
   setCompleted({});
 };
  const [lessonsData, setLessonsData] = useState<any[]>(lessonsdefault);

  const handleInitialization = async () => {
    const data = await FetchLessonsForCourse(course.courseId);
    if (data?.status === 200 && data.data.data.length>0) {
      setLessonsData(data.data.data);
    }
  };

  useEffect(() => {
    handleInitialization();
  }, [course]);

  
  useEffect(() => {
    
    // Initialize completed steps based on lessonsdefault
    const initialCompleted: { [k: number]: boolean } = {};
    lessonsdefault.forEach((lesson, index) => {
      if (lesson.completed) {
        initialCompleted[index] = true;
      }
    });
    setCompleted(initialCompleted);
  }, []);

  const iconColor = completed ? '#800020' : active ? '#6A0DAD' : '#000000'; // burgundy, purple, black
  




  return (
    <>
    <div className='lessonprogess border-purple fullwidth marginBottom normalfont' style={{marginBottom:'12px'}}>
    <p className='darker'>Your Study Progess <span className='purple-text'>{Math.round((completedSteps() / totalSteps()) * 100)}%</span></p>

    <Box sx={{ width: '100%' }}>
    <Stepper activeStep={activeStep} alternativeLabel 
     sx={{
      flexWrap: 'wrap',           // enable wrapping of steps
      justifyContent: 'flex-start', // align steps to left on each line
      
      padding: 1,
    }}
    >
  {steps.map((_, index) => (
    <Step key={index} completed={completed[index]} 
    
    >
      <StepButton onClick={() => handleStep(index)}   
      >
        {}
      </StepButton>
    </Step>
  ))}
</Stepper>









      <div>
        {allStepsCompleted() ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              Congrats
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
          
         
          </React.Fragment>
        )}
      </div>
    </Box>
    </div>
    <Container style={{ maxWidth: 400, margin: '0 auto' }} maxWidth="sm" sx={{ py: 2 }} className='border-purple marginTop'>
     
      <h2 style={{display:'flex',alignItems:'center',justifyContent:'center',alignSelf:'center'}} className='graytext'>Course Lessons</h2>

      <List component="nav">
        <ListItemButton onClick={() => setOpenLessons(!openLessons)}>
          <ListItemText primary="Lessons" />
          {openLessons ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openLessons} timeout="auto" unmountOnExit>
          <List component="div" disablePadding className='border25 margin gap flex-col smallfont'>
            {lessonsData.map((lesson) => (
              <ListItemButton
                key={lesson.lessonId}
                sx={{
                  
               
                borderRadius:'25px'
                }}
                className={`border25 ${
                  lesson.lessonId === currentLesson?.lessonId
                    ? 'selected2'
                    : completed[lessonsdefault.findIndex((l) => l.lessonId === lesson.lessonId)]
                    ? 'completed'
                    : ''
                }`}
                onClick={() => {
                  console.log(`Go to lesson ${lesson.lessonId}`);
                  const lessonIndex = lessonsdefault.findIndex((l) => l.lessonId === lesson.lessonId);
               
                  if (!completed[lessonIndex]) {
                    setCompleted((prev) => ({
                      ...prev,
                      [lessonIndex]: true,
                    }));
                  }
                  setcurrentLesson(lesson);
                  setActiveStep(lessonIndex);
                }}
                
              >
                <ListItemText
                  primary={`${lesson.title}`}
                  secondary={`Duration: ${lesson.durationMinutes}`}
                  className='border25 smallfont'
                  style={{whiteSpace:'nowrap',fontSize:'10px'}}
                  
                  
                />
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </List>
    </Container>
    </>
  );
}
