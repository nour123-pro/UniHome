import { useEffect, useState } from "react";
import { Level, type Course } from "../AdvisorPage";
import { FetchCourses } from "../../Services/AuthServices";
export enum Language{
    English="English",
    French="French",
    Arabic="Arabic"
}
export default function TutorCreationComponent({onSubmit}:{onSubmit:(data: any) => void;}){
    const[courses,setcourses]=useState<Course[]>([]);
    const[courseselected,setcourseselecte]=useState<Course[]>([]);
    const[levelsselected,setlevelselected]=useState<Level[]>([]);
    const[langselected,setlangselected]=useState<Language[]>([]);
    const[bio,setbio]=useState<string>('');
    const [linkedin, setLinkedin] = useState<string>("");
    const [portfolLink, setportLink] = useState<string>("");
    const [image, setImage] = useState<File>();
    const toggleCourseSelection = (course: Course) => {
        setcourseselecte(prevSelected => {
          const isSelected = prevSelected.some(c => c.courseId === course.courseId);
          if (isSelected) {
            // Remove course if already selected
            return prevSelected.filter(c => c.courseId !== course.courseId);
          } else {
            // Add course if not selected
            return [...prevSelected, course];
          }
        });
      };
      const toggleLevelSelection = (level: Level) => {
        setlevelselected(prevSelected => {
          const isSelected = prevSelected.some(c => c === level);
          if (isSelected) {
            // Remove course if already selected
            return prevSelected.filter(c => c !== level);
          } else {
            // Add course if not selected
            return [...prevSelected, level];
          }
        });
      };
      const toggleLangSelection=(language:Language)=>{
           setlangselected(prev=>{
            const isselected=prev.some(c=>c==language);
            if(isselected){
                return prev.filter(c=>c!=language);
            }else{
                return [...prev,language];
            }
           })
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        const handleInitialization = async () => {
          const data = await FetchCourses();
          setcourses(data?.data.data);
        };
      
        handleInitialization();
      }, []);
      const handleSubmit = () => {
        onSubmit({
          courseselected,
          levelsselected,
          langselected,
          bio,
          linkedin,
          portfolLink,
          image,
        });
      };
    return(
     <div>
         <div className="floating-label fullwidth flex-col  gap margin" >
    <span style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start'}} className="smallfont  fitwidth">Subject To teach
    <i className="fi fi-ts-books"></i>
    </span>
    <div className="flex-row gap" style={{flexWrap:'wrap'}}>
    {courses?.map((course)=>(
     <div
     className="button-3 border-purple smallfont padding fitwidth blackcolor"
     key={course.courseId}
     onClick={() => toggleCourseSelection(course)}
     style={{
       backgroundColor: courseselected.some(c => c.courseId === course.courseId)
         ? undefined  // default background if selected (or set your selected color)
         : 'white'    // white background if NOT selected
     }}
   >
     {course.courseName} <i className="fi fi-ts-student"></i>
   </div>
   
    ))}
    </div>
   
        </div>

        <div className="floating-label fullwidth flex-col  gap margin" >
    <span style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start',flexWrap:'wrap'}} className="smallfont  fitwidth">
        <span>Level of teaching</span>
    <i className="fi fi-ts-books"></i>
    </span>
    <div className="flex-row gap">
    {Object.values(Level)?.map((level)=>(
     <div
     className="button-3 border-purple smallfont padding fitwidth blackcolor"
     key={level}
     onClick={() => toggleLevelSelection(level)}
     style={{
       backgroundColor: levelsselected.some(c => c === level)
         ? undefined  // default background if selected (or set your selected color)
         : 'white'    // white background if NOT selected
     }}
   >
     {level} <i className="fi fi-ts-student"></i>
   </div>
   
    ))}
    </div>
   
        </div>


        <div className="floating-label fullwidth flex-col  gap margin" >
    <span style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start',flexWrap:'wrap'}} className="smallfont  fitwidth">
        <span>Language Of Teaching</span>
    <i className="fi fi-ts-books"></i>
    </span>
    <div className="flex-row gap">
    {Object.values(Language)?.map((lang)=>(
     <div
     className="button-3 border-purple smallfont padding fitwidth blackcolor"
     key={lang}
     onClick={() => toggleLangSelection(lang)}
     style={{
       backgroundColor: langselected.some(c => c === lang)
         ? undefined  // default background if selected (or set your selected color)
         : 'white'    // white background if NOT selected
     }}
   >
     {lang}  <i className="fi fi-ts-languages-world"></i>
     <i className="fi fi-tr-languages-world"></i>
     <i className="fi fi-sr-foreign-language-audio"></i>
   </div>
   
    ))}
    </div>
   
        </div>


        <div className="floating-label fullwidth flex-col  gap margin" >
    <span style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start'}} className="smallfont  fitwidth">
        <span>Speak about your self....</span>
    <i className="fi fi-ts-books"></i>
    </span>
    <div className="flex-row gap fullwidth">
   
   <input type="text"  className="fullwidth" minLength={100} onChange={(e)=>setbio(e.target.value)}/>
    </div>
   
        </div>


        <div className="floating-label fullwidth flex-col  gap margin" >
    <span style={{ margin: 0 ,alignSelf:'center',justifySelf:'flex-start'}} className="smallfont  fitwidth">
        <span>Share Your Media....</span>
    <i className="fi fi-ts-books"></i>
    </span>
    
    <div className="flex-row gap fullwidth">
    <i className="fi fi-brands-linkedin graytext"  style={{fontSize:'25px'}}></i>
   <input type="text"  className="fullwidth" minLength={100} onChange={(e)=>setLinkedin(e.target.value)}/>
    </div>
    <div className="flex-row gap fullwidth">
    <i className="fi fi-rr-add-folder graytext " style={{fontSize:'25px'}} ></i>
   <input type="text"  className="fullwidth" minLength={100} onChange={(e)=>setportLink(e.target.value)}/>
    </div>
    <div className="flex-row gap fullwidth">
   
    <i className="fi fi-tr-add-image graytext" style={{fontSize:'25px'}} ></i>
   <input type="file"  className="graytext" onChange={(e)=>setImage(e.target.files[0])}  />
    </div>
     <div className="button-black" onClick={handleSubmit}>Confirm Tutoring Request</div>
        </div>
     </div>
    );
}