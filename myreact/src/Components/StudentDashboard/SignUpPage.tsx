import Swal from "sweetalert2";
import SignUpService, { LoginInService, SaveTutor } from "../../Services/AuthServices";
import { useCallback, useRef, useState } from "react";
import StarIcon from '@mui/icons-material/Star';
import { motion } from "framer-motion";
import TutorCreationComponent from "./TutorCreationComponent";
import { useNavigate } from "react-router-dom";
import { Role } from "../../data/interfaces";
import { Rating } from "@mui/material";
export default function SignUpPage() {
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
         const formRef = useRef<HTMLFormElement>(null);
         const [phone, setPhone] = useState('');
         const[role,setrole]=useState<string>();
         const[datafromtutor,setdatafromtutor]=useState<any>();
         const[signup,setsignup]=useState<boolean>(true);
         const navigate=useNavigate();
         const [showPassword, setShowPassword] = useState(false);
        const handleSubmit=async (e: React.FormEvent)=>{
            e.preventDefault();
            if (!formRef.current) return;
        
            const formData = new FormData(formRef.current);
            let payload;
            if(signup==true){
                payload = {
                    FirstName: formData.get("FirstName") as string,
                    LastName: formData.get("LastName") as string,
                    Username: formData.get("Email") as string,
                    Password: formData.get("Password") as string,
                    DateOfBirth: formData.get("DateOfBirth") as string,
                    Email: formData.get("Email") as string,
                    PhoneNumber: formData.get("PhoneNumber") as string,
                    Role:role as string
                  };
            }else{
                payload = {
                    Email: formData.get("Email") as string,
                    Password: formData.get("Password") as string,
                }
            }
           
        console.log("payload"+payload);
              
              try {
                let result;
                if(signup==true){
                    result=await SignUpService(payload,payload?.Username||'');
                }else{
                    result=await LoginInService(payload);
                }
               console.log('response',result);
             
    if(result?.success==true){

   
    Swal.fire({
      title: 'Success!',
      text: `You have registered successfully .${result.user.firstName}`,
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(()=>{
        const userfirstname=payload.Email;
        console.log("user",result.user);
       
        localStorage.setItem("username",userfirstname||'');
        localStorage.setItem("role",result.user.role);
        localStorage.setItem("ui",result.user.id);
        localStorage.setItem("token",result.token);
       
         if(role==='Tutor'){
            handleSubmitTutor(result.user.id);
         }
        //window.location.href = '/'; // replace with your target page
        if(Role[Number.parseInt(result.user.role)]==="Student"){
            navigate("/StudentDashboard");
        }else if(Role[Number.parseInt(result.user.role)]=="Admin"){
            navigate("/AdminDashboard");
        }
       
        
    }); }else{
        console.log('response',result);
        Swal.fire({
            title: 'Fail!',
            text: `${result?.message || 'Something went wrong'}`,
            icon: 'error',
            confirmButtonText: 'Ok'
          })
    }
    
              } catch (error:unknown) {
                 Swal.fire({
                    title: 'Failed!',
      text: 'You have failed registion',
      icon: 'error',
      confirmButtonText: 'OK'
                 })
              }
        };

        const handleTutorDataChange = useCallback((data: any) => {
            console.log("Received data from child:", data);
            setdatafromtutor(data);
        }, []);
        

          const handleSubmitTutor = async (userid:string) => {
            const payload = {
                //TID: '', // leave empty or null if tutor ID is auto-generated
                UID: userid, // example placeholder, replace with your logic
                CIDs: datafromtutor.courseselected.map((c: { courseId: any; }) => c.courseId),
                Bio: datafromtutor.bio,
                Languages: datafromtutor.langselected,
                LinkedinLink: datafromtutor.linkedin,
                PortfolioLink: datafromtutor.portfolLink,
                ProfileImage: datafromtutor.profileImage,
                LevelsOfTeaching: datafromtutor.levelsselected
            };
            
            console.log("Payload ready to submit:", payload);
           // handleTutorDataChange(payload); // send to parent
           const response=await SaveTutor(payload);
           if(response?.status==200){
            Swal.fire({
                title: 'Success!',
                text: `You have registered successfully with tutor application .${response}`,
                icon: 'success',
                confirmButtonText: 'OK'
              }).then(()=>{
                navigate("/TutorDashboard")
              })
           }
           console.log("here i am",response?.data);


        };
          
    return (
        <div className="page flex-col ">
            <div className="button blackcolor margin flex-row purple-background gap " style={{justifySelf:'flex-start',alignSelf:'flex-start'}} 
            onClick={()=>navigate("/StudentDashboard")}
            >
                <span>Return</span>
            <i className="fi fi-tr-undo"></i>
            </div>
        <div className="session">
           
        <div className=" overflow-hidden  flex-col normalfont" >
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
        //className=" bg-[#] rounded-lg p-4 shadow-md"
         className="bg-purple-700 rounded-lg p-4 shadow-md"

         style={{
            backgroundColor: 'rgba(128, 90, 213, 0.2)', // purple with 70% opacity
          }}
      >
        <div className="flex flex-col justify-between items-start mb-2 normalfont">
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
            <form className="log-in" autoComplete="off" ref={formRef} >
                <div className="flex-row gap">
                <h4>We are <span>UniHome</span></h4>
                <span className="icon">  <img src="/nature.png"></img></span>
                </div>
                
                <p>Welcome back! Log in to your account to view today's clients:</p>

                <div className="floating-label">
                    <input placeholder="Email" type="email" name="Email" id="email" autoComplete="off" />
                    <label htmlFor="email">Email:</label>
                    <div className="icon">
                        <svg enableBackground="new 0 0 100 100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                            <style>{`.st0{fill:none;}`}</style>
                            <g transform="translate(0 -952.36)">
                                <path d="m17.5 977c-1.3 0-2.4 1.1-2.4 2.4v45.9c0 1.3 1.1 2.4 2.4 2.4h64.9c1.3 0 2.4-1.1 2.4-2.4v-45.9c0-1.3-1.1-2.4-2.4-2.4h-64.9zm2.4 4.8h60.2v1.2l-30.1 22-30.1-22v-1.2zm0 7l28.7 21c0.8 0.6 2 0.6 2.8 0l28.7-21v34.1h-60.2v-34.1z" />
                            </g>
                            <rect className="st0" width="100" height="100" />
                        </svg>
                    </div>
                </div>

                <div className="floating-label">
                    <div className="flex-row fullwidth centered" style={{justifyContent:'center',alignItems:'center'}}>
                    <input placeholder="Password"  name="Password" id="password" autoComplete="off" 
                     type={showPassword ? "text" : "password"}
                    
                    />
                    {showPassword?(
                        <i className="fi fi-tc-eye" onClick={()=>setShowPassword(false)}></i>
                    ):(
                        <i className="fi fi-tc-eye-crossed" onClick={()=>setShowPassword(true)}></i>
                    )}
                   
                   
                    <label htmlFor="password">Password:</label>
                    </div>
                   
                </div>
                {signup?(
                   <motion.div 
                   initial={{ y: -200, opacity: 0 }}
                   animate={{ y: signup ? 0 : -200, opacity: signup ? 1 : 0 }}
                   transition={{ duration: 2, ease: "easeOut" }}
                   style={{
                     cursor: "pointer",
                     width: "100%",
                   }}
                  
                > 
                <div className="floating-label">
                <input placeholder="FirstName" type="text" name="FirstName" id="FirstName" autoComplete="on" />
                <label htmlFor="password">FirstName:</label>
                <div className="icon">
                    <svg enableBackground="new 0 0 24 24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <style>{`.st0{fill:none;}.st1{fill:#010101;}`}</style>
                        <rect className="st0" width="24" height="24" />
                        <path className="st1" d="M19,21H5V9h14V21z M6,20h12V10H6V20z" />
                        <path className="st1" d="M16.5,10h-1V7c0-1.9-1.6-3.5-3.5-3.5S8.5,5.1,8.5,7v3h-1V7c0-2.5,2-4.5,4.5-4.5s4.5,2,4.5,4.5V10z" />
                        <path className="st1" d="m12 16.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5zm0-2c-0.3 0-0.5 0.2-0.5 0.5s0.2 0.5 0.5 0.5 0.5-0.2 0.5-0.5-0.2-0.5-0.5-0.5z" />
                    </svg>
                </div>
            </div>
            <div className="floating-label">
                <input placeholder="LastName" type="text" name="LastName" id="LastName" autoComplete="on" />
                <label htmlFor="LastName">LastName:</label>
                <div className="icon">
                    <svg enableBackground="new 0 0 24 24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <style>{`.st0{fill:none;}.st1{fill:#010101;}`}</style>
                        <rect className="st0" width="24" height="24" />
                        <path className="st1" d="M19,21H5V9h14V21z M6,20h12V10H6V20z" />
                        <path className="st1" d="M16.5,10h-1V7c0-1.9-1.6-3.5-3.5-3.5S8.5,5.1,8.5,7v3h-1V7c0-2.5,2-4.5,4.5-4.5s4.5,2,4.5,4.5V10z" />
                        <path className="st1" d="m12 16.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5zm0-2c-0.3 0-0.5 0.2-0.5 0.5s0.2 0.5 0.5 0.5 0.5-0.2 0.5-0.5-0.2-0.5-0.5-0.5z" />
                    </svg>
                </div>
            </div>

            <div className="floating-label">
                <input placeholder="DateOfBirth" type="date" name="DateOfBirth" id="DateOfBirth" autoComplete="on" />
                <label htmlFor="DateOfBirth">DateOfBirth:</label>
                <div className="icon">
                    <svg enableBackground="new 0 0 24 24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <style>{`.st0{fill:none;}.st1{fill:#010101;}`}</style>
                        <rect className="st0" width="24" height="24" />
                        <path className="st1" d="M19,21H5V9h14V21z M6,20h12V10H6V20z" />
                        <path className="st1" d="M16.5,10h-1V7c0-1.9-1.6-3.5-3.5-3.5S8.5,5.1,8.5,7v3h-1V7c0-2.5,2-4.5,4.5-4.5s4.5,2,4.5,4.5V10z" />
                        <path className="st1" d="m12 16.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5zm0-2c-0.3 0-0.5 0.2-0.5 0.5s0.2 0.5 0.5 0.5 0.5-0.2 0.5-0.5-0.2-0.5-0.5-0.5z" />
                    </svg>
                </div>
            </div>
          
            <div className="floating-label">
                <input placeholder="PhoneNumber" type="number" name="PhoneNumber" id="DateOfBirth" autoComplete="on" />
                <label htmlFor="PhoneNumber">PhoneNumber:</label>
               
                <div className="icon">
                    <svg enableBackground="new 0 0 24 24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <style>{`.st0{fill:none;}.st1{fill:#010101;}`}</style>
                        <rect className="st0" width="24" height="24" />
                        <path className="st1" d="M19,21H5V9h14V21z M6,20h12V10H6V20z" />
                        <path className="st1" d="M16.5,10h-1V7c0-1.9-1.6-3.5-3.5-3.5S8.5,5.1,8.5,7v3h-1V7c0-2.5,2-4.5,4.5-4.5s4.5,2,4.5,4.5V10z" />
                        <path className="st1" d="m12 16.5c-0.8 0-1.5-0.7-1.5-1.5s0.7-1.5 1.5-1.5 1.5 0.7 1.5 1.5-0.7 1.5-1.5 1.5zm0-2c-0.3 0-0.5 0.2-0.5 0.5s0.2 0.5 0.5 0.5 0.5-0.2 0.5-0.5-0.2-0.5-0.5-0.5z" />
                    </svg>
                </div>
            </div>
             
            <div className="floating-label fullwidth flex-row  gap margin" >
    <p style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start'}}>Role</p>
    <div className="button-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',backgroundColor: role === "Student" ? "" : "white", }} onClick={()=>{setrole("Student");style:{back}}}  >
        Student <i className="fi fi-ts-student"></i>
    </div>
    <div className="button-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',backgroundColor: role === "Tutor" ? "" : "white" }} onClick={()=>setrole("Tutor")}>
        Tutor <i className="fi fi-tr-chalkboard-user"></i>
    </div>
    <div className="button-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',backgroundColor: role === "Admin" ? "" : "white" }} onClick={()=>setrole("Admin")}>
       Admin <i className="fi fi-tr-chalkboard-user"></i>
    </div>
</div>




{role=='Tutor'?(
  <TutorCreationComponent  onSubmit={handleTutorDataChange}></TutorCreationComponent>
            ):(
<></>
            )}

            </motion.div>
                ):(
                    <></>
                )}


       

                <button type="submit" onClick={(e) => handleSubmit(e)}>{signup?"SignIn":'Login'}</button>
               {signup?(
 <span onClick={()=>setsignup(false)} className="discrete " style={{cursor:'pointer'}}>
 <a className="discrete" >Already A member?</a>
 </span>
               ):(
                <span onClick={()=>setsignup(true)} className="discrete " style={{cursor:'pointer'}}>
                <a className="discrete" >New To the gang?</a>
                </span>
               )}
              
            </form>


            <div className=" overflow-hidden   flex-col normalfont" >
  <div
    className="flex animate-scroll-x2 space-x-6  margin bg-[#1c1c1c] rounded-lg p-4 bg-opacity-70"
  
    style={{
        width: '100%',
        flexWrap: 'nowrap', // important!
          
      }}
  >
    {[...Array(5)].map((_, index) => (
      <div
        key={index}
        className=" bg-[#1c1c1c] rounded-lg p-4 shadow-md bg-opacity-70"
      >
        <div className="flex justify-between items-start mb-2 normalfont bg-opacity-70">
          <div className="flex gap-3 items-center bg-opacity-70">
            <div className="circle"></div>
            <div className="flex flex-col text-sm">
              <span className="blackcolor bg-opacity-70">Kaytrhn Rayan</span>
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
        </div>
    )
}
