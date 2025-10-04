
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FetchDepartments, FetchAdvisors, DeleteAdvisor } from "../Services/AuthServices";
import type { Department } from "./DepartmentPage";
import type { Program, User } from "../data/interfaces";
import { BarChart } from '@mui/x-charts/BarChart';
import AdvisorForm from "./AdvisorForm";
import { PieChart } from "@mui/x-charts";
import { noop } from "antd/es/_util/warning";
import type { Language } from "./StudentDashboard/TutorCreationComponent";
//import BarChart from '@mui/material/Button';

export enum Level{
  Beginner=0,
  Midlevel=1,
  Advanced=2
}
export interface Tutor2{
  tutorId:string;
  userId:string;
  createdAt:string;
  isDeleted:string;
  user:User;
}
export interface Tutor {
  tutorId: string; // Guid
  createdAt: string; // ISO Date string
  isDeleted: boolean;
  userId: string; // Guid
  user: User; // You need to define User interface separately
  isApproved: boolean;
  biography: string;
  languages: Language[]; // Assuming Languages model
  linkedinLink?: string;
  portfolioLink?: string;
  profileImage?: string; // For frontend, you'll probably handle it as base64 string or URL
  levelsOfTeaching?: Level[]; // Assuming Level model
}
export interface Lesson {
  lessonId: string;        // Guid as string
  courseId: string;        // Guid as string
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  order: number;
  durationMinutes: number;
  isPublished: boolean;
  publishDate: string;     // ISO date string
  createdAt: string;       // ISO date string
  updatedAt: string;       // ISO date string
  isDeleted: boolean;
}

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
  description:string;
  tutor:Tutor;
  level:number;
  lessons:Lesson[];
}
export interface Advisor{
    advisorId:string;
    departmentId:string;
    department:Department;
    isDeleted:string;
    userId:string;
    user:User;
    createdAt:string;

}

const AdvisorTableHeaders = ["AdvisorId","Advisor Name","Department Name","Created At","Status"];

export default function AdvisorPage() {
  const[data,setdata]=useState<Advisor[]>([])
  const [departments, setDepartments] = useState<Department[]>([]);

  const [showForm, setShowForm] = useState(false);
 const[selectedentity,setselectedentity]=useState<Advisor|undefined>(undefined)
 const RandomColorSelection=()=>{
    const colors = [
        "#4caf50", "#2196f3", "#ff9800", "#9c27b0", "#f44336",
        "#3f51b5", "#00bcd4", "#8bc34a", "#ffc107", "#e91e63",
        "#795548", "#607d8b", "#009688", "#cddc39", "#ff5722"
      ];
      const randomIndex = Math.floor(Math.random() * colors.length);
      return colors[randomIndex];
 }
  const loadData = async () => {
    try {
      const [ deptRes,advisorRef] = await Promise.all([
        
        FetchDepartments(),
        FetchAdvisors()
        
      ]);

     
      setDepartments(deptRes?.data.data || []);
      setdata(advisorRef?.data.data||[]);
      
    } catch (err) {
      console.error("Error loading data", err);
      Swal.fire("Error", "Failed to fetch Advisors data", "error");
    }
  };

  const handleDelete = async (advisorId: string) => {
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
          const response = await DeleteAdvisor(advisorId);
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

  const handleAdvisorNumbers = () => {
    const counts: { [key: string]: number } = {};
  
    data.forEach((advisor) => {
      const deptId = advisor.departmentId;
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
    <div className="fullwidth flex-col gap centered dashed-container">

<div className="flex-row centered space-around " style={{width:'100%',flexWrap:'wrap'}}>
  <div className="flex-row " style={{   width:'50%',flexWrap: 'wrap',gap:'10px' }}>
    
    {/* Advisors Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#8e44ad' }}>
      <div className="card-icon">
        <i className="fi fi-tr-book"></i>
      </div>
      <div className="card-info">
        <h3>{data.length}</h3>
        <p>Advisors</p>
      </div>
    </div>

    {/* Clients Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#3498db' }}>
      <div className="card-icon">
      <i className="fi fi-tr-rocket"></i>
      </div>
      <div className="card-info">
        <h3>{98}</h3>
        <p>Clients</p>
      </div>
    </div>

    {/* Meetings Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#e67e22' }}>
      <div className="card-icon">
        <i className="fi fi-tr-calendar"></i>
      </div>
      <div className="card-info">
        <h3>{43}</h3>
        <p>Meetings</p>
      </div>
    </div>

    {/* Revenue Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#2ecc71' }}>
      <div className="card-icon">
        <i className="fi fi-tr-wallet"></i>
      </div>
      <div className="card-info">
        <h3>${1000}</h3>
        <p>Revenue</p>
      </div>
    </div>

    {/* Tasks Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#f39c12' }}>
      <div className="card-icon">
      <i className="fi fi-tr-rocket"></i>
      </div>
      <div className="card-info">
        <h3>{27}</h3>
        <p>Tasks</p>
      </div>
    </div>

    {/* Performance Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#1abc9c' }}>
      <div className="card-icon">
      <i className="fi fi-tr-rocket"></i>
      </div>
      <div className="card-info">
        <h3>{87}%</h3>
        <p>Performance</p>
      </div>
    </div>

    {/* Feedback Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#d35400' }}>
      <div className="card-icon">
      <i className="fi fi-tr-rocket"></i>
      </div>
      <div className="card-info">
        <h3>{14}</h3>
        <p>Feedback</p>
      </div>
    </div>

    {/* New Leads Card */}
    <div className="card whitetext w220px" style={{ alignSelf: 'center', backgroundColor: '#9b59b6' }}>
      <div className="card-icon">
        <i className="fi fi-tr-rocket"></i>
      </div>
      <div className="card-info">
        <h3>{12}</h3>
        <p>New Leads</p>
      </div>
    </div>

  
  </div>
   <div className="flex-row " style={{width:'50%',flexWrap:'wrap'}}>
    {/* PieChart */}
    <PieChart
      series={[
        {
          data: handleAdvisorNumbers(),
          innerRadius: 30,
          outerRadius: 100,
          paddingAngle: 5,
          cornerRadius: 5,
          startAngle: -45,
          endAngle: 225,
          cx: 200,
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
        '& .MuiChartsLegend-series text': { fill: 'purple' },
        '& .MuiChartsLegend-root .MuiTypography-root': { fill: 'white !important' },
        '& .MuiChartsPieArc-label': { fill: 'white', fontSize: 14 },
        '& .MuiChartsLegend-label': { color: 'var(--purple-lightest)' },
      }}
    />


<BarChart
  xAxis={[{ data: ['group A', 'group B', 'group C'] }]}
  series={[
    { data: [4, 3, 5], color: '#1B2631' }, // dark navy
    { data: [1, 6, 3], color: '#922B21' }, // dark red
    { data: [2, 5, 6], color: '#145A32' }, // dark green
    { data: [3, 2, 4], color: '#7D6608' }, // dark mustard
    { data: [5, 4, 2], color: '#4A235A' }, // dark purple
    { data: [2, 3, 5], color: '#154360' }, // dark teal
  ]}
  width={400}
  height={300}
  barLabel="value"
  yAxis={[{ width: 30 }]}
/>


</div>
</div>



      <table style={{height:'fit-content'}}>
        <thead>
          <tr>
            {AdvisorTableHeaders.map((header, idx) => (
              <th key={idx}>{header}</th>
            ))}
            <th>Actions</th>
            <th>
              <span
                onClick={() => {
                  setShowForm(true);
                  setselectedentity(undefined);
                }}
                style={{
                  cursor: "pointer",
                  color: "#007bff",
                 // fontSize: "18px",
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
          {data?.length === 0 ? (
            <tr>
              <td colSpan={AdvisorTableHeaders.length + 2}>No course data found.</td>
            </tr>
          ) : (
            data?.map((advisor) => (
              <tr key={advisor.advisorId}>
                <td>{advisor.advisorId}</td>
                <td>{advisor.user?.firstName+advisor.user?.lastName}</td>
                <td>{advisor.department.name}</td>
                <td>{new Date(advisor.createdAt).toISOString()}</td>
                <td >

                <div className={`${advisor.isDeleted ? 'status-deleted' : ''} button blackcolor status`}
  >{advisor.isDeleted ? 'Deleted' : 'Active'}</div>
                </td>
                
                <td>
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setselectedentity(advisor);
                      setShowForm(true);
                    }}
                    title="Edit Course"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(advisor.advisorId)}
                    title="Delete Course"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      
     
      <AdvisorForm show={showForm} onCancel={()=>{setShowForm(false); loadData()}} entityselected={selectedentity}  departments={departments} >
        
      </AdvisorForm>
   


    </div>
  );
}
