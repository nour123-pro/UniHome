import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FetchCourses, DeleteCourse, FetchDepartments, FetchPrograms, FetchStudents, FetchSemesters, DeleteEnrollment, FetchEnrollments, FetchCoursesOffering } from "../Services/AuthServices";
import CourseForm from "./CourseForm";
import type { Department } from "./DepartmentPage";
import type { Program } from "../data/interfaces";
import type { Student } from "./StudentPage";
import type { Semester } from "./SemesterPage";
import type { Faculty } from "./FacultyPage";
import EnrollmentForm from "./EnrollmentForm";
import { faSadCry } from "@fortawesome/free-regular-svg-icons";
import type { ScheduleItem } from "./ScduleForm";
import { PieChart } from "@mui/x-charts/PieChart";

export interface Course {
  courseId: string;
  courseName: string;
  courseCode: string;
  title: string;
  credits: string;
  departmentId: string;
  createdAt: string;
  programId: string;
  isDeleted: string;
  program: Program;
  department: Department;
}
export interface CourseOffering{
    courseOfferingId:string;
      courseId:string;
      course:Course;
      semesterId:string;
      semester:Semester;
      facultyId:string;
      faculty:Faculty;
      schedule:ScheduleItem[];
      createdAt:string;
    academicYear:string;
    room:string;
}
export interface Enrollment{
    enrollmentId:string;
    studentId:string;
    student:Student;
    courseOfferingId:string;
    courseOffering:CourseOffering;
    enrollDate:string;
    grade?:string;
    createdAt:string;


}

const EnrollmentTableHeaders = [ "studentName", "courseName", "enrollDate", " grade", "Semester"];

export default function EnrollmentPage() {
  const [courses, setCourses] = useState<Course[]>([]);
 const[students,setstudents]=useState<Student[]>([]);
 const[coursesoffering,setcoursesoffering]=useState<CourseOffering[]>([]);
  const [showForm, setShowForm] = useState(false);
  const[data,setData]=useState<Enrollment[]>([]);
  const [selectedElement, setSelectedElement] = useState<Enrollment | undefined>(undefined);
  const handlePieNumbers = () => {
    const counts: { [key: string]: number } = {};
  
    // Initialize counts for each course offering
    coursesoffering.forEach((offering) => {
      counts[offering.courseOfferingId] = 0;
    });
  
    // Count enrollments per course offering
    data.forEach((enrollment) => {
      const key = enrollment.courseOfferingId;
      if (Object.prototype.hasOwnProperty.call(counts, key)) {
        counts[key]++;
      }
    });
  
    // Return formatted data for pie chart
    return coursesoffering.map((offering) => ({
      id: offering.courseOfferingId,
      value: counts[offering.courseOfferingId],
      label: offering.course.courseName, // or any other property like offering.title
    }));
  };
  
  const loadData = async () => {
    try {
      const [coursesRes, studentref,courseofferingref,enrollmentref] = await Promise.all([
        FetchCourses(),
       
        FetchStudents(),
        FetchCoursesOffering(),
        FetchEnrollments(),


      ]);

      setCourses(coursesRes?.data.data || []);
      setcoursesoffering(courseofferingref?.data.data||[]);
      setstudents(studentref?.data.data||[]);
      setData(enrollmentref?.data.data||[]);
    } catch (err) {
      console.error("Error loading data", err);
      Swal.fire("Error", "Failed to fetch course data", "error");
    }
  };

  const handleDelete = async (enrollemntId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure to delete this course?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteEnrollment(enrollemntId);
          if (response?.status === 200) {
            Swal.fire("Deleted!", "Course has been deleted.", "success");
            loadData();
          } else {
            Swal.fire("Failed", "Failed to delete course", "error");
          }
        } catch {
          Swal.fire("Error", "Something went wrong while deleting", "error");
        }
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex-row centered gap
      dashed-container" >
      <table>
        <thead>
          <tr>
            {EnrollmentTableHeaders.map((header, idx) => (
              <th key={idx}>{header}</th>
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
                title="Add Course"
              >
                <i className="fa fa-plus" />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan={EnrollmentTableHeaders.length + 2}>No course data found.</td>
            </tr>
          ) : (
            data.map((enrollment) => (
              <tr key={enrollment.courseOfferingId}>
                <td>{enrollment.student.user.firstName}+{enrollment.student.user.lastName}</td>
                <td>{enrollment.courseOffering.course.courseName}</td>
               
                <td>{new Date(enrollment.enrollDate).toLocaleString()}</td>
                <td>{enrollment.grade||0}</td>
                <td>{enrollment.courseOffering.semester.semesterName}</td>
                
                <td>
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedElement(enrollment);
                      setShowForm(true);
                    }}
                    title="Edit Course"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(enrollment.enrollmentId)}
                    title="Delete Course"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      
      <EnrollmentForm show={showForm} onCancel={()=>{setShowForm(false);loadData();} } element={selectedElement}  students={students} coursesoffering={coursesoffering}>

      </EnrollmentForm>
      

      <div className="card-container" >
        <div className="card">
          <div className="card-icon">
            <i className="fi fi-tr-book"></i>
          </div>
          <div className="card-info">
            <h3>{data.length}</h3>
            <p>Enrollments</p>
          </div>
        </div>
      </div>


      <PieChart
  series={[
    {
      data: handlePieNumbers(),
      innerRadius: 30,
      outerRadius: 100,
      paddingAngle: 5,
      cornerRadius: 5,
      startAngle: -45,
      endAngle: 225,
      cx: 150,
      cy: 150,
     labelMarkType:'square',
     highlightScope: { fade: 'global', highlight: 'item' },
     
     faded:{color:'red'}
    }
    
  ]}
  width={300}
  height={300}
  
  className="pie"

  sx={{
    
    '& .MuiChartsLegend-series text': {
      fill: 'purple',
    },
    '& .MuiChartsLegend-root .MuiTypography-root': {
      fill: 'white !important', // This changes the legend label color
      
      
    },

    '& .MuiChartsPieArc-label': {
      fill: 'white',
      fontSize: 14,
      
    },
    '& .MuiChartsLegend-label': {
      color: 'var(--purple-lightest)',
      
      
    },
  }}
/>
    </div>
  );
}
