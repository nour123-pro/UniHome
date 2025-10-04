import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import  CalendarApp  from "../StudentDashboard/c";
import CourseCard from "./CourseCard";
import CreateEventForm from "./CreateEventForm";
import { useEffect, useRef, useState } from "react";
import StarIcon from '@mui/icons-material/Star';
import { FetchCourses, FetchReviews, FetchTutorData, FetchTutors, SaveReview } from "../../Services/AuthServices";
import type { Course, Tutor } from "../AdvisorPage";
import Navbar2 from "./Navbar";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import PopularCourseMainCard from "./PopularCourseMainCard";

export default function TutorShowPage(){
    const location = useLocation();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
  const tutorid = location.state?.tutorid;
     const[courses,setcourses]=useState<Course[]>([]);
     const[tutors,settutors]=useState<Tutor[]>([]);
     const[tutor,settutor]=useState<Tutor>();
     const[update,setupdate]=useState<boolean>(false);
     const[showWriteReview,setshowwritereview]=useState<boolean>(false);
     const[comment,setcomment]=useState<string>('');
     const[Reviews,setreviews]=useState<any[]>([]);
     const navigate=useNavigate();
     const HandleInitailition=async ()=>{
            const[cn,rr,tn]=await Promise.all([
                FetchCourses(),
                FetchReviews(tutorid),
                FetchTutors()
            ]
              
        )
          settutors(tn?.data.data);
            setreviews(rr?.data.data);
           setcourses(cn?.data.data);
          
        };
     const[showcreateevent,setshowcreateevent]=useState<boolean>(false);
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
      const FetchTutorInfo=async (tutorid:string)=>{
        const data=await FetchTutorData(tutorid);
        if(data?.status==200){
            settutor(data.data.data);
        }else{
            Swal.fire({
                title:'Error',
                text:'Failed Fetching Tutor Info',
                icon:'error'
            })
        }

      }
      useEffect(()=>{
        HandleInitailition();
        if(tutorid!=null){
            FetchTutorInfo(tutorid);
        }
      },[tutorid]);

      const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
          const { current } = scrollContainerRef;
          const scrollAmount = 300;
          if (direction === "left") {
            current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
          } else {
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
          }
        }
      };

      const HandleWriteReview=async ()=>{
        const userid=localStorage.getItem("ui");
        if(userid==null){
          Swal.fire({
            title:'Unauthentication Block',
            text:'Action Require Authentication',
            icon:'error'
          }).then(()=>{
            navigate("/SignUpPage");
          })
        }
        const payload=
          {
                 
            SId: userid,  
            CId: "0aba1c9d-f59c-4dc8-bf38-7c095ec816ff",   // Required: Course ID
            RC: "Very helpful and clear explanation of concepts.", // Required: Review Comment
            
          }

          const response=await SaveReview(payload);
          if(response?.status==200){
            Swal.fire({
              title:'Success',
              text:'Thank you for Commenting',
              icon:'success'
            });
          }else{
            Swal.fire({
              title:'Failed',
              text:'Failed Saving Comment',
              icon:'error'
            });
          }
        
      }
    return(
        < div className="container1">
             <Navbar2></Navbar2>
             <div className="fullwidth flex-row  marginTop  gap" >
       <div className="card width75vw flex-col gap marginTop " >
  <div className="" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
    <div className="avatar margin" style={{width:'20%',borderRadius:'10px',backgroundImage: "url('https://i.pravatar.cc/40?img=3')"}}
    
    ></div>
   
   

    <div className="flex-col " >
      <p className="whitetext large-text">Nour Hammoud {tutor?.user.firstName }+{tutor?.user.lastName}</p>
      <p className="graytext medium-text smallfont">English Tutor {tutor?.createdAt}</p>

      <div className="flex-row smallfont gap">
        <div className="button-black whitetext border-purple">Top Tutor</div>
        <div className="button-black whitetext border-gold flex-row centered gap">
          <i className="fi fi-ts-star whitetext"></i> 4.3
        </div>
      </div>
    
      
    </div>
    <div className="flex-col fitwidth graytext smallfont ">
        <span className="flex-row margin-2"><i className="fi fi-tr-student-alt icon-black"></i> 8+ Years of experience</span>
        <span className="flex-row margin-2"> <i className="fi fi-tr-student-alt icon-black"></i> Helped 200+ students excel</span>
        <span className="flex-row margin-2"><i className="fi fi-tr-student-alt icon-black "></i> Personalized study plans</span>
    </div>

    <div className="icon">
      <i className="fi fi-tr-bookmark"></i>
    </div>
  </div>

  <div className="graytext normalfont margin-top mediumfont">
    {tutor?.biography}
    Enhance your language skills and master literary analysis with my courses. Gain the tools to excel in English studies, analyze texts effectively, and communicate your ideas with clarity. Whether you're a student or a literature enthusiast, these courses will help you achieve your goals and deepen your appreciation for language and literature.
  </div>
</div>

<div className="card flex-col width25vw  " style={{gap:'2vw'}}>
<div className="fullwidth gap flex-row" style={{ justifyContent: 'space-between' }}>
                <p className="whitetext">Reviews(233)
                </p>
                <div className="flex-row centered icon-black" style={{width:'fit-content'}}>
                <span className="smallfont whitetext">View All</span>
               
                <i className="fi fi-rr-angle-small-right purple-text flex-row centered"></i>
                </div>
               
            </div>
 <div className="fullwidth flex-row">
    <div className="flex-col purple-background centered">
        <span className="whitetext">4.9</span>
        <Box sx={{ width: 200, display: 'flex', alignItems: 'center',color:'white' }} >
      <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
        
      />
      {value !== null && (
        <Box sx={{ ml: 2 }} fontSize={'12px'} fontFamily={'sans-serif'}>{labels[hover !== -1 ? hover : value]} </Box>
      )}
    </Box>
    <span className="whitetext smallfont">235</span>
    </div>
   </div>   

  <div className="fullwidth flex-col normalfont margin-top">
      <div className="fullwidth flex-col">
        <div className="flex-row fullwidth" style={{justifyContent:'space-between'}}>
            <div className="flex-row groupe gap">
            <div className="avatar"></div>
            <div className="flex-col smallfont">
                <span className="whitetext">Kaytrhn Rayan</span>
                <span className="graytext">Student</span>
            </div>
            </div>
            <div>
            <Rating
        name="hover-feedback"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
        
      />
      </div>
        </div>
        <div className="flex-row graytext">
           <span className="smallfont">Absolutely brilliant course, trust me! Robert Smith's deep knowledge of English, coupled with her engaging teaching style, made every lesson a pleasure!</span>
        </div>
      </div>
    </div>    

    <div className="flex items-center border border-gray-700 rounded px-3 py-2 w-full max-w-md " style={{borderRadius:'25px'}}>
  {/* Left Icon */}
  <span className="text-gray-500 mr-2">🗨️</span>

  {/* Input */}
  <input
    type="text"
    className="comment graytext"
    placeholder="Enter your comment"
    disabled={false}
    style={{borderColor:'var(--purple-lightest)'}}
    onChange={(e)=>setcomment(e.target.value)}
  />

  {/* Button Icon */}
  <i className="fi fi-tr-file-edit icon" onClick={()=>HandleWriteReview()} ></i>
 
</div>

</div>
</div>
<div className=" flex-row marginTop gap" style={{marginTop:'10px'}}>
    <div className="card   width75vw">
        <div className=" fullwidth flex-row gap normalfont smallfont">
            <div className="button-black border-purple whitetext ">Schdule</div>
            <div className="button-black border-purple  whitetext" style={{borderColor:"gray"}}>Courses(20)</div>
            <div className="button-black border-purple  whitetext" style={{borderColor:'gray'}}>Lessons(120)</div>
        </div>

        <div className="flex-row fullwidth purple-background margin-top textcenter padding-2 ">
            <div className="flex-row space-between">
          <span className="graytext textcenter ">  Schedule</span>
          <span className="button border-purple" onClick={()=>setshowcreateevent(true)}>Add Event <i className="fi fi-rr-plus-small"></i> </span>
          </div>
        </div>
        <CreateEventForm show={showcreateevent} setcancel={()=>setshowcreateevent(false)} handleupdate={()=>setupdate(true)}   ></CreateEventForm>
        <div className="flex-row fullwidth  marginTop normalfont">
            {tutor!=null?(
 <CalendarApp userid={tutor?.userId} update={update}></CalendarApp>
            ):(
<></>
            )}
       
        </div>
    </div>
    <div className=" width25vw marginTop  " >    
       <PopularCourseMainCard></PopularCourseMainCard>
    </div>
</div>
        </div>
    )
}