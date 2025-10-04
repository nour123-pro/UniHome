import { useEffect, useState } from "react";
import "../css/side2.css" ;
import "../js/sidebarlogic.js";
import FacultyPage from "./FacultyPage.js";
import DepartmentPage from "./DepartmentPage.js";
import StudentPage from "./StudentPage.js";
import CoursePage from "./CoursePage.js";
import SemesterPage from "./SemesterPage.js";
import EnrollmentPage from "./EnrollmentPage.js";
import ProgramPage from "./ProgramPage.js";
import ScheduleForm from "./ScduleForm.js";
import CourseOfferingPage from "./CourseOfferingPage.js";
import ExamPage from "./ExamPage.js";
import AdvisorPage from "./AdvisorPage.js";
export default function Side2(){
    const[activetabes,setactivetabes]=useState<HTMLElement>();
    const[componttorender,setcompoenttorender]=useState<string>();
    const[username,setusername]=useState<string|null>();
    const [showDepartmentPage, setShowDepartmentPage] = useState(false);

    const HandleTabSelection=(e:React.MouseEvent<HTMLElement>)=>{
        const target=e.currentTarget;
        if(activetabes!=null){
            activetabes.classList.remove("active");
        }
        setactivetabes(target);
        target.classList.add("active");
       
    };
    useEffect(()=>{
        const user=localStorage.getItem("username");
        console.log("username"+user);
        setusername(user);
    },[username])
    return(
        <div className="sidebarmain">
        <div className="container">
        <aside className="sidebar">
            <div className="logo">
                <i className="fab fa-apple"></i>
            </div>
            <nav className="menu">
                <ul>
                    <li  onClick={HandleTabSelection}>
                        <a href="#">
                            <i className="fas fa-home"></i>
                            <span>Home</span>
                        </a>
                    </li>
                    <li onClick={HandleTabSelection}>
                        <a href="#">
                            <i className="fas fa-compass"></i>
                            <span>Explore</span>
                        </a>
                    </li>
                    <li onClick={HandleTabSelection}>
                        <a href="#">
                            <i className="fas fa-chart-simple"></i>
                            <span>Analytics</span>
                        </a>
                    </li>
                    <li onClick={HandleTabSelection}>
                        <a href="#">
                            <i className="fas fa-message"></i>
                            <span>Facilities</span>
                        </a>
                    </li>
                    <li onClick={(e)=>{ e.preventDefault();   setShowDepartmentPage(true)}
                     } >
                        <a href="#">
                            <i className="fas fa-folder"></i>
                            <span>Departments</span>
                        </a>
                    </li>
                    <li onClick={HandleTabSelection}>
                        <a href="#">
                            <i className="fas fa-bookmark"></i>
                            <span>Bookmarks</span>
                        </a>
                    </li>
                </ul>
            </nav>
            <div className="profile">
                <div className="avatar">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80" alt="Profile" />
                </div>
                <div className="user-info">
                    <h3>{username}</h3>
                    <p>Designer</p>
                </div>
            </div>
        </aside>
        <main className="content">
            <header>
                <h1>Welcome Back, Alex</h1>
                <p>Check out your project statistics for today</p>
            </header>
          
            <FacultyPage></FacultyPage>

           
              <DepartmentPage></DepartmentPage>
            
           <StudentPage></StudentPage>
           <CoursePage></CoursePage>
           <SemesterPage></SemesterPage>
           <EnrollmentPage></EnrollmentPage>
           <ProgramPage></ProgramPage>
          

                    <CourseOfferingPage></CourseOfferingPage>
                    <ExamPage></ExamPage>
                    <AdvisorPage></AdvisorPage>
        </main>
        




    </div>
    </div>
    );
}