import { useEffect, useState } from "react";
import { type Course } from "../AdvisorPage";
import DateRangeCalendarCalendarsProp from "./Calender";
import Card from "./Card";
import CardBar from "./CardBar";
import PopularCourseMainCard from "./PopularCourseMainCard";
import "./Student.css";
import { FetchCourses, FetchStudents, FetchTutors } from "../../Services/AuthServices";
import YourTutorsCard from "./YourTutorsCard";
import CoursesProgessCard from "./CoursesProgressCard";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Navbar2 from "./Navbar";
import MyChatbot from "../ChatBot";
export default function StudentDashboard(){
    const[coursesnumber,setcoursesnumber]=useState<number>(0);
    const[studentsnumber,setStudentsnumber]=useState<number>(0);
    const[tutorsnumber,settutorsnumber]=useState<number>(0);
    const[username,setusername]=useState<string|null>('');
    const[role,setrole]=useState<number>(0);
    const[courses,setcourses]=useState<Course[]>([]);
    const navigate = useNavigate();
    const [value, setValue] =useState<number | null>(2);
    const[showcreateevent,setshowcreateevent]=useState<boolean>(false);
  const [hover, setHover] = useState(-1);
    const HandleInitailition=async ()=>{
        const[cn,sn,tn]=await Promise.all([
            FetchCourses(),
            FetchStudents(),
            FetchTutors()
        ]
          
    )
      
       setcoursesnumber(cn?.data.data.length);
       setcourses(cn?.data.data);
       setStudentsnumber(sn?.data.data.length);
       settutorsnumber(tn?.data.data.length);
    };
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
    useEffect(() => {
        HandleInitailition();
        const us = localStorage.getItem("username");
        const role2=localStorage.getItem("role");
        console.log(role2);
        if (us !== null) {
            setusername(us);
            setrole(role2);
        } else {
            Swal.fire({
                title: 'Sign Up to start your journey',
                text: 'Hello 👋',
                icon: 'question',
                confirmButtonText: 'Let\'s Go!',
                cancelButtonText: 'Cancel',
                
                showCancelButton: true,
                customClass: {
                  confirmButton: 'swal2-confirm-btn-custom',
                  cancelButton: 'swal2-cancel-btn-custom',
                  input: 'swal2-input-custom',
                  popup: 'swal2-custom-font',
                 
                }
                
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = "/SignUpPage";
                }
            });
        }
        setTimeout(()=>{localStorage.removeItem("username");setusername(null)},360000);
    }, [username]);
    
    const handleLogout=()=>{
      localStorage.removeItem("username");
      localStorage.removeItem("role");
      navigate("/SignUpPage");
    };
    return(
    <div className="container1" style={{width:'100%',height:'100%'}}>
        <div className="margin-nottop">
         <Navbar2></Navbar2>
         <MyChatbot></MyChatbot>
       <div className="flex-row margin-top">
        <div className="flex-col">
       <div className="flex-row   gap">
        <h1 className="whitetext bigsize"><span className="graytext">Learn New Skills With </span>Online Courses</h1>
         <div className="flex-row centered button-2 graytext margin"><p>J<span className="whitetext selectedtext">oin</span>Now</p> <i className="fi fi-rr-arrow-right arrow whitetext"></i></div>
        
         </div>
         <div className="flex-row  fullwidth gap margin-left">
       <Card icon={<i className="fi fi-tr-alarm-clock"></i>} text={"110h"} title={"Total Hours"} increase={true}></Card>
         <Card icon={<i className="fi fi-ts-book-open-cover"></i>} text={coursesnumber.toString()} title={"Completed Course"} increase={true}></Card>
         <Card icon={<i className="fi fi-tr-student"></i>} text={studentsnumber.toString()} title={"Total Students"} increase={false}></Card>
         <Card icon={<i className="fi fi-tr-chalkboard-user"></i>} text={tutorsnumber.toString()} title={"Total Tutors"} increase={true}></Card>
       </div>
         </div>
        <CardBar></CardBar>
       </div>
    <div className="flex-row fullwidth marginTop" style={{marginTop:'12px'}}>
        <div className="width75vw">
        <PopularCourseMainCard></PopularCourseMainCard>
        </div>
        <div className="width20vw">
   
    <DateRangeCalendarCalendarsProp></DateRangeCalendarCalendarsProp>
    </div>
    </div>
    <div className="fullwidth flex-row space-around margin-top " style={{gap:'1vw'}}>
        <CoursesProgessCard></CoursesProgessCard>
      <YourTutorsCard></YourTutorsCard>
      </div>

    
       






    


 
      
       

      



     
       
     

       </div>
       
       

      </div>







     
      
       
     

    );
}