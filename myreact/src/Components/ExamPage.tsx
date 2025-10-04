import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { DeleteDepartments, DeleteExam, FetchCoursesOffering, FetchDepartments, FetchExams, FetchFuclities } from "../Services/AuthServices";
import type { Faculty } from "./FacultyPage";
import DepartmentForm from "./DepartmentForm";
import type { CourseOffering } from "./EnrollmentPage";
import ExamForm from "./ExamForm";

const ExamTableHeader = ["ExamId", "CourseCode", "ExamType", "ExamDate","CreatedAt"];

export interface Department {
  departmentId: string;
  name: string;
  facultyId: string;
  faculty: Faculty;
  building: string;
  createdAt: string;
}
export interface Exam{
    examId:string;
    courseOfferingID:string;
    courseOffering:CourseOffering;
    examType:ExamType;
    durationMinutes:string;
    totalMarks?:string[];
    createdAt:string;
    isDeleted:string;
    examDate:string;
}
export enum ExamType{
    Final,
    Midterm,
    Quiz
}
export default function ExamPage() {
  const [data, setData] = useState<Exam[]>([]);
  const [selectedElement, setSelectedElement] = useState<Exam | undefined>(undefined);
  const [showForm, setShowForm] = useState<boolean>(false);
  const[coursesoffering,setcoursesoffering]=useState<CourseOffering[]>([]);
  // Fetch department data
  const handleData = async () => {
    try {
      const coursesoffering=await FetchCoursesOffering();
      setcoursesoffering(coursesoffering?.data);
     const fetcheddata=await FetchExams();
     setData(fetcheddata?.data)
    } catch (error) {
      console.error("Failed fetching departments", error);
      Swal.fire("Error", "Failed to fetch courses offering", "error");
    }
  };

  // Delete department by ID
  const handleDelete = async (examId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure to delete this Exam?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
      cancelButtonColor:'yellow',
      confirmButtonColor:'red'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteExam(
             examId
              );
          if (response?.status === 200) {
            Swal.fire("Successful", "Successfully deleted ", "success");
            handleData();
          } else {
            Swal.fire("Failed", "Failed deleting department", "error");
          }
        } catch {
          Swal.fire("Error", "Error deleting department", "error");
        }
      }
    });
  };

  useEffect(() => {
    handleData();
  }, []);

  return (
    <div>
      <table>
        <thead>
          <tr>
            {ExamTableHeader.map((header, idx) => (
              <th key={idx}>
              {header=="Building"?(
                <i className="fi fi-ts-building"></i>
              ):(
<></>
              )}
              
                {header}
              
              </th>
            ))}
            <th>Actions</th>
            <th>
              <span
                onClick={() => {
                  setShowForm(true);
                  setSelectedElement(undefined);
                }}
                style={{
                  cursor: "pointer",
                  color: "#007bff",
                  fontSize: "18px",
                  marginLeft: "10px",
                }}
                title="Add Department"
              >
                <i className="fa fa-plus" aria-hidden="true"></i>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={ExamTableHeader.length + 2}>No department data found.</td>
            </tr>
          ) : (
            data.data.map((exam) => (
              <tr key={exam.examId}>
                <td>{exam.examId || "N/A"}</td>
                <td className="colorwrapped">{ExamType[exam.examType]}</td>
                <td>{exam.courseOffering.course.courseName}</td>
                <td>
                {new Date(exam.examDate).toLocaleString()}
                </td>
                <td>{new Date(exam.createdAt).toLocaleString()}</td>
                <td className="flex-row">
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedElement(exam);
                      setShowForm(true);
                    }}
                    title="Edit Department"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(exam.examId)}
                    title="Delete Department"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

     

      
      <ExamForm show={showForm} onCancel={()=>{setShowForm(false);handleData()}} coursesoffering={coursesoffering}  element={selectedElement}>
        
      </ExamForm>

      

      <div className="card-container" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-icon">
            <i className="fi fi-tr-government-flag"></i>
          </div>
          <div className="card-info">
            <h3>{data?.data?.length}</h3>
            <p>Exams</p>
          </div>
        </div>
      </div>
    </div>
  );
}
