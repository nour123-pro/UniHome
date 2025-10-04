import { useEffect, useState } from "react"
import SignIn from "./SignIn";
import Login from "./Login";

export default function Navbar(){
    const[showpopup,setshowpopup]=useState<boolean>(false);
    const[showLogin,setshowlogin]=useState<boolean>(false);
    const[username,setUsername]=useState<string>();
    useEffect(()=>{
      const us=localStorage.getItem("username");
      if(us!=null){
        setUsername(us);
      }
      
    },[username]);
    return(
        <>
        <div className="fullwidth flex">
            <div className="icon">
            <img src="../public/nature.png" alt="image" />
            </div>
            

            <div className="center">
            <h1 className="title">UNIVERSITY</h1>
            </div>
            <div className="leftcorner">
                
                <div className="icon" style={{backgroundColor:'',cursor:'pointer',width:'30px',height:'30px'}}>
                 {username?(
                   
       username[0].toUpperCase()
                 
                  
                 ):(
                 
                    <img src="../public/user.png" alt=""  onClick={()=>setshowpopup(true)} />
              
                 )
                }
                
                
               
                </div>
               
            </div>
           
        </div>
        <SignIn show={showpopup}  onCancel={()=>setshowpopup(false)} showLogin={()=>{
            setshowpopup(false);
            setshowlogin(true);
            
             }} ></SignIn>

             <Login showLogin={showLogin} onCancel={()=>setshowlogin(false)}></Login>
        </>
    )
}