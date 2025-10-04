import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { FetchSemesters, SaveCourseOffering } from "../Services/AuthServices";
import type { Course } from "./CoursePage";
import type { CourseOffering } from "./EnrollmentPage";
import type { Semester } from "./SemesterPage";
import ScheduleForm, { type ScheduleItem } from "./ScduleForm";
import { DatePicker } from "antd";

interface CourseOfferFormProps {
  show: boolean;
  onCancel: () => void;
  element?: CourseOffering | null;
  courseselected:Course|null
}

export default function CourseOfferForm({ show, onCancel, element,courseselected }: CourseOfferFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
 
  const[semesters,setsemesters]=useState<Semester[]>([]);
  const[schedule,setSchedule]=useState<ScheduleItem[]>([]);
  const[year,setyear]=useState<Date>();
  const HandleDataFetching=async ()=>{
    const[semestersref]=await Promise.all([
     
      FetchSemesters()
    ]
      
    );
   
    setsemesters(semestersref?.data.data);
  }
   useEffect(()=>{
    HandleDataFetching();
   },[])

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const payload = {
      ...(element && element.courseOfferingId ? { Id: element.courseOfferingId } : {}),
      
      CourseId: courseselected?.courseId,
      SemesterId: formData.get("semesterId") as string,
      AcademicYear: formData.get("academicYear") as string,
      Room:formData.get("room") as string,
      Schedule:schedule
     
    };

    try {
      const response = await SaveCourseOffering(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved course data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        throw new Error("Failed saving course data");
      }
    } catch {
      Swal.fire({
        title: "Failed",
        text: "Failed saving course data",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  
  if (!show) return null;

  return (
    
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Offering Information" : "Create New Course Offering"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          
          <select name="courseId"
         value={courseselected?.courseId}
          className="form-input"
          >
            <option value={courseselected?.courseId} disabled>{courseselected?.courseName}</option>
            
          
          </select>

          <select name="semesterId"
          defaultValue={element?.semesterId || ""}
           className="form-input"
           
           
          >
            <option value="" disabled>Select Semester</option>
            {semesters?.map((semester)=>(
              <option
              key={semester.semesterId} value={semester.semesterId}
              >{semester.semesterName}</option>
            ))
          }
          </select>

          
          <DatePicker
       defaultValue={element?.academicYear
        ? new Date(parseInt(element.academicYear), 0, 1)
        : null}
  onChange={(date) => setyear(date)}
  
   picker="year"
  className="form-input"
  name="academicYear"
/>
          <input
            type="text"
            name="room"
            required
            className="form-input"
            placeholder="Room"
            defaultValue={element?.room || ""}
          />
          <ScheduleForm value={element?.schedule||[]} onChange={setSchedule} ></ScheduleForm>
         


          

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
    
  );
}