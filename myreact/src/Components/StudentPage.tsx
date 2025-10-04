import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { 
  FetchStudents, 
  DeleteStudent, 
  FetchDepartments, 
  FetchPrograms, 
  FetchAdvisors 
} from "../Services/AuthServices";

import type { Program, Advisor, User } from "../data/interfaces";
import type { Department } from "./DepartmentPage";
import StudentForm from "./StudentForm";
import { PieChart } from "@mui/x-charts/PieChart";
import { BarChart } from '@mui/x-charts/BarChart';

const StudentTableHeader = [
  "Student ID", 
  "StudentName",
  "Enrollment Day", 
  "Program", 
  "Department", 
  "Advisor", 
  "Created At",
  "Status"
];

export interface Student {
    studentId: string;
    enrollmentDay: string;  // or Date
    programId: string;
    program: Program;
    departmentId: string;
    department: Department;
    advisorId: string;
    advisor: Advisor;
    createdAt: string;
    isDeleted: boolean;
    user:User;
    userId:string;
  }



export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [advisors, setAdvisors] = useState<Advisor[]>([]);

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);

  // Fetch all required data
  const fetchData = async () => {
    try {
      const resStudents = await FetchStudents();
      const resDepartments = await FetchDepartments();
      const resPrograms = await FetchPrograms();
      const resAdvisors = await FetchAdvisors();

      setStudents(resStudents?.data.data || []);
      setDepartments(resDepartments?.data.data || []);
      setPrograms(resPrograms?.data.data || []);
      setAdvisors(resAdvisors?.data.data || []);
    } catch (error) {
      console.error("Failed fetching student data", error);
      Swal.fire("Error", "Failed to fetch student data", "error");
    }
  };

  // Delete student by ID
  const handleDelete = async (studentId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure you want to delete this student?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteStudent(studentId);
          if (response?.status === 200) {
            Swal.fire("Deleted!", "Student was deleted successfully.", "success");
            fetchData();
          } else {
            Swal.fire("Failed", "Failed to delete student.", "error");
          }
        } catch {
          Swal.fire("Error", "Error deleting student.", "error");
        }
      }
    });
  };

  useEffect(() => {
    fetchData();
  }, []);
  const handleStudentsrNumbers = () => {
    const counts: { [key: string]: number } = {};
  
    students.forEach((student) => {
      const deptId = student.departmentId;
      if (deptId) {
        counts[deptId] = (counts[deptId] || 0) + 1;
      }
    });
  
    const result = departments.map((dept) => ({
      id: dept.departmentId,
      value: counts[dept.departmentId] || 0,
      label: dept.name,
    }));
  
    return result;
  };
  return (
    <div className=" fullwidth  flex-col centered marginTop dashed-container" >



         {/* Summary card */}
         <div className="flex-row1 fullwidth  " style={{flexWrap:'wrap'}} >
       




         <div className="flex-row1 flex-row  " style={{   display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',      // spacing between cards
    justifyContent: 'flex-start', }}>
  {/* Total Students */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #9b59b6, #8e44ad)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-user"></i>
      <i className="fi fi-tr-student"></i>
    </div>
    <div className="card-info centered">
      <h3>{students.length}</h3>
      <p className="centered">Total Students</p>
    </div>
  </div>

  {/* Male Students */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #3498db, #2980b9)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-mars"></i>
    </div>
    <div className="card-info centered flex-row gap">
      <h3>{students.filter(s => s.user.gender === "Male").length}</h3>
      <p className="centered">Male Students</p>
    </div>
  </div>

  {/* Female Students */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #ff6b81, #ff4d6d)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-venus"></i>
    </div>
    <div className="card-info centered flex-row gap">
      <h3>{students.filter(s => s.user.gender === "Female").length}</h3>
      <p className="centered">Female Students</p>
    </div>
  </div>

  {/* Students by Age */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #f39c12, #e67e22)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-calendar"></i>
    </div>
    <div className="card-info centered flex-col"> 
    <h3>
  {students.filter(s => {
    const dob = new Date(s.user.dateOfBirth);
    const age = new Date().getFullYear() - dob.getFullYear();
    const monthDiff = new Date().getMonth() - dob.getMonth();
    const dayDiff = new Date().getDate() - dob.getDate();
    // Adjust if birthday hasn't happened yet this year
    return age - (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? 1 : 0) < 18;
  }).length}
</h3>

      <p className="centered">Under 18</p>
    </div>
  </div>

  {/* Students by Grade */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #1abc9c, #16a085)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-book"></i>
    </div>
    <div className="card-info centered flex-col">
      <h3>{students.filter(s => s.program?.name === "A").length}</h3>
      <p className="centered">Grade A Students</p>
    </div>
  </div>

  {/* New Students This Month */}
  <div className="card w220px" style={{ background: "linear-gradient(135deg, #e74c3c, #c0392b)", color: "white", boxShadow: "0 4px 15px rgba(0,0,0,0.2)" }}>
    <div className="card-icon">
      <i className="fi fi-tr-clock"></i>
    </div>
    <div className="card-info centered flex-col">
      <h3>{students.filter(s => new Date(s.createdAt).getMonth() === new Date().getMonth()).length}</h3>
      <p className="centered">New This Month</p>
    </div>
  </div>
</div>


        <PieChart
  series={[
    {
      data: handleStudentsrNumbers (),
      innerRadius: 30,
      outerRadius: 100,
      paddingAngle: 5,
      cornerRadius: 5,
      startAngle: -45,
      endAngle: 225,
      cx: 150,
      cy: 150,
      
      labelMarkType: 'square',
      arcLabel: (item) => `${item.label}: ${item.value}`, 
      arcLabelMinAngle: 10, 
      highlightScope: { fade: 'global', highlight: 'item' },
      faded: { color: 'red' },
      
    },
  ]}
  width={300}
  height={300}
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

<BarChart
  xAxis={[{ data: ['group A', 'group B', 'group C'] }]}
  series={[
    { data: [4, 3, 5], color: '#9b59b6' }, // bright purple
    { data: [1, 6, 3], color: '#8e44ad' }, // medium purple
    { data: [2, 5, 6], color: '#7d3c98' }, // darker purple
    { data: [3, 2, 4], color: '#6c3483' }, // deep purple
    { data: [5, 4, 2], color: '#5b2c6f' }, // muted purple
    { data: [2, 3, 5], color: '#4a235a' }, // very dark purple
  ]}
  height={300}
  barLabel="value"
  margin={{ left: 0 }}
  yAxis={[{ width: 30 }]}
/>









      </div>
      <table className="fullwidth centered">
        <thead>
          <tr>
            {StudentTableHeader.map((header, idx) => (
              <th key={idx}>{header}</th>
            ))}
            <th>Actions</th>
            <th>
              <span
                onClick={() => {
                  setSelectedStudent(null);
                  setShowForm(true);
                }}
                style={{ cursor: "pointer", color: "#007bff", fontSize: 18, marginLeft: 10 }}
                title="Add Student"
              >
                <i className="fa fa-plus" aria-hidden="true"></i>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={StudentTableHeader.length + 2}>No student data found.</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.studentId}>
                <td>{student.studentId}</td>
                <td>{student.user.firstName+" "+student.user.lastName}</td>
                <td>{student.enrollmentDay}</td>
                <td>{student.program?.name || "N/A"}</td>
                <td>{student.department?.name || "N/A"}</td>
                <td>{student.advisor?.firstName || "N/A"}</td>
                <td>{new Date(student.createdAt).toLocaleString()}</td>
                <td >
                
                <div className={`${student.isDeleted ? 'status-deleted' : ''} button blackcolor status`}
  >{student.isDeleted ? 'Deleted' : 'Active'}</div>
                </td>




                <td >
                  <div className="centered" >
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedStudent(student);
                      setShowForm(true);
                    }}
                    title="Edit Student"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(student.studentId)}
                    title="Delete Student"
                  ></i>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Student Form modal */}
      <StudentForm
        show={showForm}
        onCancel={() => {
          setShowForm(false);
          fetchData();
        }}
        element={selectedStudent}
        departments={departments||[]}
        programs={programs}
        advisors={advisors}
      />


    </div>
  );
}
