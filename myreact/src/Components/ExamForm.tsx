import { useEffect, useRef, useState, type FormEventHandler } from "react";
import Swal from "sweetalert2";
import type {  CourseOffering, Enrollment } from "./EnrollmentPage"; // Adjust if needed
import { FetchCoursesOffering, SaveEnrollment, SaveExam } from "../Services/AuthServices"; // Make sure this service exists
import type { Student } from "./StudentPage";
import { ExamType, type Exam } from "./ExamPage";

export default function ExamForm({
  show,
  onCancel,
  element,
  
  coursesoffering,
}: {
  show: boolean;
  onCancel: () => void;
  element?: Exam;
  
  coursesoffering:CourseOffering[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [courseOfferings, setCourseOfferings] = useState<CourseOffering[]>([]);
   const examTypes = Object.values(ExamType);
  const handleSubmit: FormEventHandler = async (e) => {
    e.preventDefault();

    if (formRef.current) {
      const formData = new FormData(formRef.current);
       
      const payload = element?.examId
        ? {
            Id:element.examId,
           
            courseOfferingId: formData.get("courseOfferingId"),
            examType: formData.get("examType"),
            DurationMinutes:formData.get("durationMinutes"),
            examDate:formData.get("examDate"),
            
           
           
          }
        : {
            courseOfferingId: formData.get("courseOfferingId"),
            examType: formData.get("examType"),
            DurationMinutes:formData.get("durationMinutes"),
            examDate:formData.get("examDate"),
            
            
          };

      const response = await SaveExam(payload);

      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved Exam data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        Swal.fire({
          title: "Failed",
          text: "Failed saving Exam data",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await FetchCoursesOffering(); // This already returns { data: { result: [...] } }
        console.log("result of courseOfferings", response?.data.data.result);
  
        const resultArray = Array.isArray(response?.data.data.result)
          ? response?.data.data.result
          : response?.data.data.result
          ? [response?.data.data.result]
          : [];
  
        setCourseOfferings(resultArray);
      } catch (error) {
        console.error("Failed to fetch course offerings:", error);
        setCourseOfferings([]); // fallback to empty array
      }
    };
  
    fetchData();
  }, []);
  

  return show ? (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">
          {element ? "Edit Exam Info" : "Create New Exam"}
        </span>
        <span onClick={onCancel} className="close-button">
          ✕
        </span>
        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
         

<select
            name="examType"
            required
            className="form-input"
           
            defaultValue={element?.examType}
          >
            <option value="" disabled>Select Exam Type</option>
            {examTypes.map((examType) => (
              <option key={examType} value={examType}>
                {examType}
              </option>
            ))}
          </select> 

          <select
            name="courseOfferingId"
            required
            className="form-input"
           
            defaultValue={element?.courseOfferingID}
          >
            <option value="" disabled>Select CourseOffering</option>
           
            {courseOfferings.map((courseoffer) => (
              <option key={courseoffer.courseOfferingId} value={courseoffer.courseOfferingId}>
                {courseoffer.course.courseName}
              </option>
            ))}
          </select>  
          <input
            type="number"
            name="durationMinutes"
            required
            className="form-input"
            placeholder="Exam Duration"
            defaultValue={element?.durationMinutes|| ""}
          >
          </input>
          <input
           type="date"
           name="examDate"
           required
           className="form-input"
           placeholder="Exam Date"
           //defaultValue={element?.ExamDate|| ""}
           disabled={false} // optional: for clarity
          >
          </input>


          
          
          
          <button type="submit" className="form-button">
            Save
          </button>
        </form>
      </div>
    </div>
  ) : null;
}
