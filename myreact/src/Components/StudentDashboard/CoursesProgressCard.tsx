import { useEffect, useState } from "react"
import type { Enrollment } from "../EnrollmentPage"
import { FetchCourseForStudent, FetchCoursesOffering, FetchEnrollments, FetchLessonsForCourse, FetchStudentInfo } from "../../Services/AuthServices";
import { Level, type Course } from "../AdvisorPage";
import { Role } from "../../data/interfaces";

export default function CoursesProgessCard(){
    const[allcourseenrollment,setcourses]=useState<Enrollment[]>([]);
    const[coursesforuser,setcourseuser]=useState<Course[]>([]);
    const HandleIntiolization=async ()=>{
        const role=localStorage.getItem("role");
        console.log("role"+role);
        
        const ui=localStorage.getItem("ui");
        console.log("ui"+ui+Role[Number.parseInt(role)]);
        let student;
        if( ui!=null){
           student= await FetchStudentInfo(ui);
           console.log("student"+student?.data.data);
        }else{
            return;
        }
        if(student==null) return;
         const[ac,cu]=await Promise.all([
           
            FetchCoursesOffering(),
            FetchCourseForStudent(student.data.data?.studentId)
         ]);
         setcourses(ac?.data.data);
         setcourseuser(cu?.data.data);
        cu?.data.data.forEach((course: Course) => {
            Handlelessonsnumber(course);
        }); 
    };

    const Handlelessonsnumber = async (course: Course) => {
        const data = await FetchLessonsForCourse(course.courseId);
        const lessons = data?.data.data;
    
        setcourseuser(prevCourses =>
            prevCourses.map(c =>
                c.courseId === course.courseId
                    ? { ...c, lessons: lessons }
                    : c
            )
        );
    };
    
    useEffect(()=>{
      HandleIntiolization();
    },[coursesforuser]);
    return(
        <div className="card width75vw flex-col gap">
        <div className="fullwidth gap flex-row" style={{ justifyContent: 'space-between' }}>
            <p className="whitetext">Your Courses</p>
            <i className="fi fi-br-menu-dots whitetext icon"></i>
            
        </div>
        <table style={{background:'black'}}>
                <thead>
                    <tr>
                    <th className="graytext">Course Mentor</th>
                    <th className="graytext">Course Title</th>
                    <th className="graytext">Status</th>
                    <th className="graytext">Lesson Progess</th>
                    </tr>
                </thead>
                <tbody>
                    {coursesforuser?.map((course)=>(
                         
 <tr>
    <td className="whitetext flex-row fullwidth centered gap"> 
        <div className="avatar"></div>
        {course?.tutor?.user?.firstName}</td>
    <td className="whitetext">{course?.courseName}</td>
    <td > <span className="status-purple  whitetext"> {course.level !== undefined && course.level !== null ? Level[course.level] : 'undefined'}</span></td>
    <td className="whitetext flex-row fullwidth centered" style={{gap:'12px'}}>
        
       <span className="whitetext"> 0 / <span className="graytext">{course?.lessons?.length}</span></span>
        <span className="status-yellow blackcolor" >97%</span>
    </td>
   </tr>
                    ))}
                   
                </tbody>
            </table>
        </div>

    )
}