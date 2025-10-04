import { Box, Rating } from "@mui/material";
import type { Course } from "../AdvisorPage";
import { useState } from "react";
import StarIcon from '@mui/icons-material/Star';
export default function AuthorView({course}:{course:Course}){
     const [hover, setHover] = useState(-1);
         const [value, setValue] =useState<number | null>(2);
         const labels: { [index: string]: string } = {
            0.5: 'Useless',
            1: 'Useless+',
            1.5: 'Poor',
            2: 'Poor+',
            2.5: 'Ok',
            3: 'Ok+',
            3.5: 'Good',
            4: 'Good+',
            4.5: 'Excellent',
            5: 'Excellent+',
          };
          
          function getLabelText(value: number) {
            return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
          }
    const defaultbio='Dr. Sarah Elaine Thompson is a seasoned academic and researcher in the field of Computer Science, with a specialization in Artificial Intelligence and Machine Learning. She currently serves as a Senior Lecturer and Academic Tutor at the Faculty of Computing and Informatics, where she has been a dedicated educator and mentor for over 12 years.Dr. Thompson earned her Ph.D. in Computer Science from the University of Cambridge, where her doctoral research focused on neural network optimization techniques for real-time data processing. Her passion for technology and education was evident from an early age, and she has since dedicated her career to bridging the gap between theoretical computing concepts and real-world applications.'
    return(
       <div className="flex-col fullwidth " style={{width:'100%'}}>
        <div className="fullwidth flex-row space-between normalfont">
            <div className="flex-row normalfont gap" >
                <div className="circle"></div>
                <div className="flex-col">
                    <span style={{whiteSpace:'nowrap'}}>{course.tutor?.user?.firstName || "Abbass"} {course.tutor?.user?.lastName || "Hasan"}</span>
                    <span>Publisher</span>
                </div>
            </div>
            <div className="flex-row normalfont gap">
                <div className="button  normalfont purple-text purple-background centered" style={{color:'var(--purple-dark)',whiteSpace:'nowrap'}}>
                <i className="fi fi-ts-heart mediumfont centered"></i>
                <span className="centered">  982</span>
              
                </div>

                <div className="button  normalfont purple-text purple-background" style={{color:'var(--purple-dark)',whiteSpace:'nowrap',minWidth:'fit-content'}}>
                <i className="fi fi-rr-share-square"></i>
                <span>   Share</span>
              
                </div>
               
            </div>
        </div>

        <div className="fullwidth normalfont flex-col margin">
            <span className="blackcolor darker">About The Author</span>
            <span className="wrap " style={{textWrap:'wrap'}}>{course?.tutor?.biography?course.tutor.biography:defaultbio}</span>
        </div>
        <div className="fullwidth flex-col margin normalfont">
        <span className="blackcolor darker">About The Author</span>
            <div className="fullwidth flex-row normalfont centered gap ">
                <div className="button  normalfont purple-text  centered mediumfont flex-row gap" style={{color:'var(--purple-dark)'}}><i className="fi fi-brands-linkedin"></i>
                <span>Linkdein link</span>
                </div>
              
                <div className="button  normalfont purple-text  centered mediumfont flex-row gap" style={{color:'var(--purple-dark)'}}><i className="fi fi-tr-circle-user"></i>
                <span>Portfolio</span>
                </div>
                <div className="button  normalfont purple-text  centered mediumfont flex-row gap" style={{color:'var(--purple-dark)'}}>  <i className="fi fi-tr-cv"></i>
                <span>CV</span>
                </div>
            </div>
        </div>


        <span className="blackcolor darker normalfont margin">About The Course</span>
        <div className="fullwidth flex-row padding  space-around  margin" style={{flexWrap:'wrap',gap:'3vw'}} >
       
    <div className="  flex-row centered normalfont mediumfont   border25 gap fitwidth  " >
        <span className="blackcolor">4.9</span>
        <Box sx={{ width:100, display: 'flex', alignItems: 'center' }} >
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        //getLabelText={getLabelText}
        
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
        
      />
      
    </Box>
   
    </div>

    <div className=" flex-row  centered normalfont padding mediumfont  minWidth border25 gap" >
    <i className="fi fi-ts-chart-pyramid"></i>
    <span className="flex-col">
        <span className="graytext">Level</span>
         <span> {course.level?course.level:'Beginner'}</span>
       </span>
    </div>
    <div className=" flex-row  centered normalfont padding mediumfont  minWidth border25 gap" >
    <i className="fi fi-rr-clock"></i>
    <span className="flex-col">
        <span className="graytext">Lessons Duration</span>
         <span> {course.lessons?.length?course.lessons.length:'12h 30min'}</span>
       </span>
    </div>


    <div className=" flex-row centered normalfont padding mediumfont  minWidth  border25 gap">
    <i className="fi fi-br-department-structure"></i>
    <span className="flex-col">
        <span className="graytext">Department</span>
         <span> {course.department?.name?course.department.name:'Medicine'}</span>
       </span>
    </div>


    <div className=" flex-row centered normalfont padding mediumfont  minWidth  border25 gap">
    <i className="fi fi-br-department-structure"></i>
    <span className="flex-col">
        <span className="graytext">Program</span>
         <span> {course.program?.name?course.program.name:'Medicine'}</span>
       </span>
    </div>




   </div>   


   <div className=" overflow-hidden flex-col normalfont ">
   <div
    className="flex animate-scroll-x space-x-6  margin"
    style={{
        width: '',
        flexWrap: 'nowrap', // important!
      }}
  >
    {[...Array(5)].map((_, index) => (
      <div
        key={index}
        className=" bg-[#1c1c1c] rounded-lg p-4 shadow-md"
      >
        <div className="flex justify-between items-start mb-2 normalfont">
          <div className="flex gap-3 items-center">
            <div className="circle"></div>
            <div className="flex flex-col text-sm">
              <span className="blackcolor">Kaytrhn Rayan</span>
              <span className="text-gray-400">Student</span>
            </div>
          </div>
          <Rating
            name={`rating-${index}`}
            value={value}
            precision={0.5}
            getLabelText={getLabelText}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
            onChangeActive={(event, newHover) => {
              setHover(newHover);
            }}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
          />
        </div>
        <p className="text-sm text-gray-400 normalfont">
          Absolutely brilliant course, trust me! Robert Smith's deep knowledge
          of English, coupled with her engaging teaching style, made every
          lesson a pleasure!
        </p>
      </div>
    ))}
  </div>
    </div>    


    <div className=" overflow-hidden   flex-col normalfont" >
  <div
    className="flex animate-scroll-x2 space-x-6  margin"
    style={{
        width: '100%',
        flexWrap: 'nowrap', // important!
      }}
  >
    {[...Array(5)].map((_, index) => (
      <div
        key={index}
        className=" bg-[#1c1c1c] rounded-lg p-4 shadow-md"
      >
        <div className="flex justify-between items-start mb-2 normalfont">
          <div className="flex gap-3 items-center">
            <div className="circle"></div>
            <div className="flex flex-col text-sm">
              <span className="blackcolor">Kaytrhn Rayan</span>
              <span className="text-gray-400">Student</span>
            </div>
          </div>
          <Rating
            name={`rating-${index}`}
            value={value}
            precision={0.5}
            getLabelText={getLabelText}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
            onChangeActive={(event, newHover) => {
              setHover(newHover);
            }}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
          />
        </div>
        <p className="text-sm text-gray-400 normalfont">
          Absolutely brilliant course, trust me! Robert Smith's deep knowledge
          of English, coupled with her engaging teaching style, made every
          lesson a pleasure!
        </p>
      </div>
    ))}
  </div>
</div>


   


       </div>
    )
}