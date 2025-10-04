import { FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { Role } from "../../data/interfaces";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import 'sweetalert2/dist/sweetalert2.min.css';


import NotificationButton from "./Notifications";
import { useNotifications } from "@toolpad/core/useNotifications";

export default function Navbar2({refresh}:{refresh?:boolean}){
    const navigate = useNavigate();
     const[username,setusername]=useState<string|null>('');
     const[role,setrole]=useState<number>(0);
     const handleLogout=()=>{
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        localStorage.removeItem("ui");
        localStorage.removeItem("token");
        navigate("/SignUpPage");
      };

      const notifications = useNotifications();  
      const dashboardLink = Role[role] === "Admin" ? "/AdminDashBoard" : "/StudentDashboard";

      

function notificationsLabel(count: number) {
    if (count === 0) {
      return 'no notifications';
    }
    if (count > 99) {
      return 'more than 99 notifications';
    }
    return `${count} notifications`;
  }
      const[selected,setselected]=useState<string>('Dashboard');
       useEffect(() => {
      
              const us = localStorage.getItem("username");
              const role2=localStorage.getItem("role");
             
              console.log(role2);
              if (us !== null) {
                  setusername(us);
                  setrole(role2);

              notifications.show(`Welcome ${us}`,{
                "severity":"success",
                "autoHideDuration":3000,
                
              })
                  
              } else {
               
                  Swal.fire({
                      title: 'Sign Up to start your journey',
                      text: 'Hello 👋',
                      icon: 'question',
                     
                    
                     confirmButtonText: 'Let\'s Go!',
                     cancelButtonText: 'Cancel',
                    
                      

                    

                    

  
                      
                  }).then((result) => {
                      if (result.isConfirmed) {
                          window.location.href = "/SignUpPage";
                      }
                  });

                
              }
             
              
             
          }, [username]);
    





   
    return(
        <div className="fullwidth margin-nottop " style={{borderRadius:'45px',border:'1px solid var(--gray-darker)'}}>
        <div className="flex-row    space-between navbar "
            style={{borderRadius:'45px'}}
        >
         <div className="logo">
             <h1 className="purple-text icon" onClick={()=>notifications.show('Consider yourself notified!', {
  autoHideDuration: 3000,
})}>EDUCATION</h1>
 
         </div>
         <div className="flex-row centered graybackground ">
            
 <Link to={dashboardLink}>
 <span className={`button ${selected=='Dashboard'?'selected':''}`} onClick={()=>(setselected('Dashboard'))}>Dashboard</span>
 </Link>
            
           
            
             <span className={`button ${selected=='Course'?'selected':''}`} onClick={()=>(setselected('Course'))}>My Courses</span>
             <Link to="/TeacherPage">
             <span className={`button ${selected=='Teacher'?'selected':''}`} onClick={()=>(setselected('Teacher'))}>Teachers</span>
             </Link>
             <Link to="/ChatPage">
             <span className={`button ${selected=='Chat'?'selected':''}`} onClick={()=>(setselected('Chat'))} >Chat</span>
             </Link>
             <span className={`button ${selected=='Payment'?'selected':''}`} onClick={()=>(setselected('Payment'))}>Payment</span>
         </div>
 
         <div className="flex-row centered" style={{alignSelf:'flex-end'}}>
             <span className="icon"  ><i className="fi fi-rr-search"></i></span>
           
            

  


   

<NotificationButton refresh={refresh||false}></NotificationButton>
              

             <div className="flex-col fullwidth ">
             <span className="avatar">
                 {username?(
                     <span className="whitetext fullwidth " style={{display:'flex',justifyContent:'center',alignItems:'center'}}> {username.charAt(0)}
                    
                     </span>
                      
                 ):(
                     <Link to="/SignUpPage">
                   <span>Loginin</span>
                   </Link>
                 )}
             </span>
            
             {username && (
                 <div className="flex-row centered gap-1">
                     <span className="graytext normalfont">
                         {Role[role]}
                     </span>
                     <FiLogOut
                         onClick={handleLogout}
                        
                         title="Logout"
                         className="icon-black"
                     />
                 </div>
             )}
             </div>
 
             
            
         </div>
        </div>
       
       
        </div>
    )
}