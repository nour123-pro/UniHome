import { useEffect, useRef, useState, type FormEventHandler } from "react";
import Swal from "sweetalert2";
import type {  CourseOffering, Enrollment } from "./EnrollmentPage"; // Adjust if needed
import { FetchCoursesOffering, SaveEnrollment } from "../Services/AuthServices"; // Make sure this service exists
import type { Student } from "./StudentPage";

export default function EnrollmentForm({
  show,
  onCancel,
  element,
  students,
  coursesoffering,
}: {
  show: boolean;
  onCancel: () => void;
  element?: Enrollment;
  students:Student[];
  coursesoffering:CourseOffering[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
 
  const handleSubmit: FormEventHandler = async (e) => {
    e.preventDefault();

    if (formRef.current) {
      const formData = new FormData(formRef.current);

      const payload = element?.enrollmentId
        ? {
            Id:element.enrollmentId,
            studentId: element.studentId,
            courseOfferingId: formData.get("courseOfferingId"),
            
           
           
          }
        : {
            studentId: formData.get("studentId"),
            courseOfferingId: formData.get("courseOfferingId"),
            
            
          };

      const response = await SaveEnrollment(payload);

      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved enrollment data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        Swal.fire({
          title: "Failed",
          text: "Failed saving enrollment data",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };
 
  

  return show ? (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">
          {element ? "Edit Enrollment Info" : "Create New Enrollment"}
        </span>
        <span onClick={onCancel} className="close-button">
          ✕
        </span>
        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
         

<select
            name="studentId"
            required
            className="form-input"
           
            defaultValue={element?.studentId}
          >
            <option value="" disabled>Select Student</option>
            {students.map((student) => (
              <option key={student.studentId} value={student.studentId}>
                {student.user.firstName}
              </option>
            ))}
          </select> 

          <select
            name="courseOfferingId"
            required
            className="form-input"
           
            defaultValue={element?.courseOfferingId}
          >
            <option value="" disabled>Select CourseOffering</option>
           
            {coursesoffering.map((courseoffer) => (
              <option key={courseoffer.courseOfferingId} value={courseoffer.courseOfferingId}>
                {courseoffer.course.courseName},credits:{courseoffer.course.credits}
              </option>
            ))}
          </select>  
          
          
          
          
          <button type="submit" className="form-button">
            Save
          </button>
        </form>
      </div>
    </div>
  ) : null;
}
