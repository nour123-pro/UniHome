import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { DeleteProgram, DeleteSemester,  FetchPrograms,  FetchSemesters } from "../Services/AuthServices";

import SemesterForm, { SemesterType } from "./SemesterForm";
import type { Program } from "../data/interfaces";
import ProgramForm, { DegreeType } from "./ProgramForm";
import { PieChart } from "@mui/x-charts";

const ProgramTableHeader = ["Program Name", "DurationYears","DegreeType","Department Name","CreatedAt"];

export interface Semester {
  semesterId: string;
  semesterType:string;
  createdAt:string;
  semesterName:string;
  startingDate:string;
  endingDate:string;
}


export default function ProgramPage() {
  const [data, setData] = useState<Program[]>([]);
  const [selectedElement, setSelectedElement] = useState<Program | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  
  // Fetch department data
  const handleData = async () => {
    try {
      const fetched = await FetchPrograms(); // Ensure this fetches Departments, not Faculties
      setData(fetched?.data.data);

       
    } catch (error) {
      console.error("Failed fetching departments", error);
      Swal.fire("Error", "Failed to fetch department data", "error");
    }
  };
  const handlePieNumbers=()=>{
    const counts:{[key:number]:number}={
        0:0,
        1:0,
        2:0,
    };
    data.forEach((program) => {
        const degreeKey = Number(program.degreeType);
        if (Object.prototype.hasOwnProperty.call(counts, degreeKey)) {
          counts[degreeKey]++;
        }
      });
      
    return[
        {id:0,value:counts[0],label:'MSC'},
        {id:1,value:counts[1],label:'BSC'},
        {id:3,value:counts[2],label:'PHD'},
    ]
  }
  // Delete department by ID
  const handleDelete = async (programId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure to delete this department?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteProgram(
             programId
              );
          if (response?.status === 200) {
            Swal.fire("Successful", "Successfully deleted department", "success");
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
    <div className="layout flex-row centered gap dashed-container">
      <table className="width60vw">
        <thead>
          <tr>
            {ProgramTableHeader.map((header, idx) => (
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
                  setSelectedElement(null);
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
              <td colSpan={ProgramTableHeader.length + 2}>No department data found.</td>
            </tr>
          ) : (
            data.map((program) => (
              <tr key={program.programId}>
               
               <td className="colorwrapped">
  { program.name|| "N/A"}
</td>
<td>{program.durationYears}</td>
<td>{Object.values(DegreeType)[Number.parseInt(program.degreeType)]}</td>

                    <td>{program.department?.name}</td>
               
                <td >{new Date(program.createdAt).toISOString()}</td>
                <td className="flex-row">
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedElement(program);
                      setShowForm(true);
                    }}
                    title="Edit Department"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(program.programId)}
                    title="Delete Department"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

     

      
     
       <ProgramForm
        show={showForm}
        onCancel={() => {
          setShowForm(false);
          handleData();
        }}
        element={selectedElement}
       
       >

       </ProgramForm>
      
    <div className="width20vw flex-row centered"  >
      
        <div className="card" >
          <div className="card-icon">
            <i className="fi fi-tr-stars"></i>
          </div>
          <div className="card-info">
            <h3>{data.length}</h3>
            <p>Programs</p>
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
    </div>
  );
}
