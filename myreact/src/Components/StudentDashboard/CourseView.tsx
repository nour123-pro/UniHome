import { useEffect, useState } from "react";
import type { Course } from "../AdvisorPage";
import { FetchCourseByCourseId } from "../../Services/AuthServices";
import type { ClassNames } from "@emotion/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Navbar2 from "./Navbar";
import OverViewCard from "./OverViewCard";
import AuthorView from "./AuthorView";
import FAQView from "./FAQView";
import AnnouncmentView from "./AnnouncmentView";
import ReviewsView from "./ReviewsView";
import LessonProgressBarMain from "./LessonProgressBarMain";
import LessonSidebar from "./LessonProgressBarMain";
import LessonOverView from "./LessonOverView";
import Swal from "sweetalert2";

export default function CourseView(){
   const[course,setcourse]=useState<Course>();
   const[selectedoption,setselectedoption]=useState<string>('OverView');
   const location = useLocation();
  const navigate=useNavigate();
   const courseid=location.state.courseid;
    const HandleInitailzation=async ()=>{
        const data=await FetchCourseByCourseId(courseid);
        if(data?.status==200){
            setcourse(data.data.data);
        }
        
    };

    const HandleEnrollment=()=>{
        const ui=localStorage.getItem("ui");
        alert("inside handle HandleEnrollment"+ui);
        if(ui==null){
            Swal.fire({
                title:'Become A Member Of UniHome',
                text:'Create Account If New?',
                icon:'info',
                showCancelButton:false,
                //iconColor:'var(--purple-lightest)'
            }).then(()=>{
                 navigate("/SignUpPage");
            });
        }
    }
    useEffect(()=>{
       HandleInitailzation();
    },[courseid]);
    if (course==null) return;
    return(
        <div className="  container1">
        <Navbar2></Navbar2>
       
      <div className="white-background  " style={{width:'100%',paddingTop:"12px"}} >
      <span className="graytext normalfont smallfont margin">
      <i className="fi fi-tr-lesson margin"></i>
        Courses
        <span className="blackcolor margin"><i className="fi fi-rr-angle-square-right"></i></span>
        {course.program.name}
        <span className="blackcolor margin"><i className="fi fi-rr-angle-square-right"></i></span>
        {course.courseName}</span>
        <div className="fullwidth space-between flex-row " >
           <div className="flex-row">
            <div>
                <Link to={"/"}>
              <span className="icon blackcolor"><i className="fi fi-rr-angle-square-left"></i></span>
              </Link>
              </div>
              <div className="flex-col">
              <div className="flex-row centered gap" style={{flexWrap:'wrap'}}>

            
              <span className="normalfont"  style={{whiteSpace:'nowrap'}}>{course.courseName}</span>
              <span className="normalfont graytext  smallfont status-yellow" style={{whiteSpace:'nowrap'}}>{course.program?.name}</span>
              </div>
              <div className="flex-row gap normalfont borderline graytext">
                <div className="flex-row  gap blackcolor mediumfont ">
                <i className="fi fi-br-play-alt purple-text  "></i>
                    <div style={{whiteSpace:'nowrap'}} className="graytext">
                    {course.lessons.length}
                    </div>

                </div>

                <div className="flex-row gap blackcolor  mediumfont graytext">
                <i className="fi fi-rr-clock-three purple-text"></i>
                    <div style={{whiteSpace:'nowrap'}} className="graytext">
                    {course.lessons[0]?.durationMinutes||'12h 30min'}
                    </div>

                </div>

                <div className="flex-row gap mediumfont graytext">
                <i className="fi fi-tr-star purple-text"></i>
                    <div style={{whiteSpace:'nowrap'}} >
                    {course.level||'4'}
                    </div>

                </div>
              </div>
              </div>
           </div>
           <div className="flex-row">
            <div className="normalfont button purple-text"  style={{color:'var(--purple-dark)'}}>Share</div>
            <div className="button  normalfont purple-text purple-background " style={{color:'var(--purple-dark)',whiteSpace:'nowrap'}} onClick={()=>HandleEnrollment()}>Enroll Now</div>
           </div>
        </div>

        <div className="flex-row space-around marginTop">
            <div className="flex-col  width65">
                <div className="courseimage border margin">
                    <img src="/src/assets/Screenshot 2025-07-29 at 3.13.03 AM.png" alt="" />
                </div>
                <div className=" fullwidth flex-row gap normalfont smallfont purple-text margin" style={{color:'var(--purple-lightest)',flexWrap:'wrap'}}>
            <div className={`button  normalfont purple-text  ${selectedoption=="OverView"?'purple-background':''}`} style={{color:'var(--purple-dark)'}} onClick={()=>setselectedoption("OverView")}>OverView</div>
            <div className={`button  normalfont purple-text  ${selectedoption=="Author"?'purple-background':''}`} style={{color:'var(--purple-dark)'}}onClick={()=>setselectedoption("Author")} >Author</div>
            <div className={`button  normalfont purple-text  ${selectedoption=="FAQ"?'purple-background':''}`} style={{color:'var(--purple-dark)'}} onClick={()=>setselectedoption("FAQ")}>FAQ</div>
            <div className={`button  normalfont purple-text  ${selectedoption=="Announcment"?'purple-background':''}`} style={{color:'var(--purple-dark)'}} onClick={()=>setselectedoption("Announcment")}>Announcment</div>
            <div className={`button  normalfont purple-text  ${selectedoption=="Reviews"?'purple-background':''}`} style={{color:'var(--purple-dark)'}} onClick={()=>setselectedoption("Reviews")}>Reviews</div>
        </div>

        <div className="fullwidth fullheight">
            {selectedoption=="OverView"?(
               <OverViewCard course={course}></OverViewCard>
            ):(
                <></>
            )}
            {selectedoption=="Author"?(
          <AuthorView course={course}></AuthorView>
            ):(
               <></>
            )}

            {selectedoption=="FAQ"?(
             <FAQView course={course}></FAQView>
            ):(
                <></>
            )}

            {selectedoption=="Announcment"?(
             <AnnouncmentView course={course}></AnnouncmentView>
            ):(
           <></>
            )}

            {selectedoption=="Reviews"?(
               <ReviewsView course={course}></ReviewsView>
            ):(
                <></>
            )}
        </div>
            </div>
            <div className="container  width25 " >

           
            <LessonOverView course={course}></LessonOverView>
            </div>
        </div>
      </div>
      </div>
    );
}