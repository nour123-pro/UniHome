import { useEffect, useState } from "react"

import { DeleteFaculty, FetchDepartments, FetchFuclities } from "../Services/AuthServices";
import { faSadCry } from "@fortawesome/free-regular-svg-icons";
import FacultyForm from "./FacultyForm";
import Swal from "sweetalert2";
import type { Department } from "./DepartmentPage";
import { PieChart } from "@mui/x-charts";


const FacultyTableHeader= ["FacultyName", "Title", "Email", "PhoneNumber", "CreatedAt"]
export interface Faculty {
    facultyId: string
    facultyName: string
    title: string
    email: string
    phoneNumber: string
    createdAt: string
    departments: []
}


export default function FacultyPage(){
    const[data,setdata]=useState<Faculty[]>([])
    const[selectedelement,setselectedelement]=useState<Faculty|undefined>();
    // Define the shape of a faculty object
    const[showform,setshowform]=useState<boolean>(false);
    const[departments,setDepartments]=useState<Department[]>([]);
    const handlePieNumbers=()=>{
        const counts: { [key: string]: number } = {};

        data.forEach((faculty) => {
          counts[faculty.facultyId] = 0;
        });
      
        departments?.forEach((dept) => {
            if (counts[dept.facultyId] !== undefined) {
                counts[dept.facultyId]++;
              }
              
        });
      
        return data.map((faculty) => ({
          id: faculty.facultyId,
          value: counts[faculty.facultyId],
          label: faculty.facultyName
        }));
      }
    const HandleData=async ()=>{
        const [fetched,departmentref]=await  Promise.all([
            FetchFuclities(),
            FetchDepartments(),
        ]
             
    )
       
      
       setdata(fetched);
       setDepartments(departmentref?.data.data)

    };
    const handleDeLete=async (facultyid:string)=>{
        Swal.fire({
            title: 'Confirm Delete',
text: 'Are You Sure to delete faculty data',
icon: 'question',
confirmButtonText: 'Confirm',
cancelButtonText:'Cancel',
showCancelButton:true

         }).then(async (result)=>{
            if(result.dismiss){
                return;
            }
           
        const payload={
            Id:facultyid
        }
        const response=await DeleteFaculty(payload);
      
             if(response?.status==200){
                        Swal.fire({
                                       title: 'Successful',
                         text: 'successfully Deleted Faculty Data',
                         icon: 'success',
                         confirmButtonText: 'OK'
                         
                                    }).then(()=>{
                                       HandleData()
                                    })
                   }else{
                       Swal.fire({
                           title: 'Failed',
             text: 'Failed Deleting Faculty Data',
             icon: 'error',
             confirmButtonText: 'OK'
                        })
                   }
        

    }
    
)}

    useEffect(()=>{
      HandleData();
      console.log("here");
    },[])
    return(
        <div className="fullwidth flex-row centered dashed-container " >
                <div className="flex-row1 margin"  >
            <PieChart
  series={[
    {
      data: handlePieNumbers(), // returns: [{ id, value, label }]
      innerRadius: 30,
      outerRadius: 100,
      paddingAngle: 5,
      cornerRadius: 5,
      startAngle: -45,
      endAngle: 225,
      cx: 150,
      cy: 150,

      
      labelMarkType: 'square', // square color markers
      highlightScope: { fade: 'global', highlight: 'item' },

      
    },
  ]}
  width={300}
  height={300}
  title="Departments Number/Faculty"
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
            <div className="card">
                    <div className="card-icon">
                    <i className="fi fi-tr-government-flag"></i>
                    </div>
                    <div className="card-info">
                        <h3>{data.length}</h3>
                        <p>Faculty</p>
                    </div>
                </div>
           



 

               </div>
         <table >
                <thead>
                    <tr>
                        {FacultyTableHeader.map((header, idx) => (
                            <th key={idx}>{header}</th>
                           
                        ))}
                         <th>Actions</th>

<span 
  onClick={() => {setshowform(true);setselectedelement(undefined)}} 
  style={{
    cursor: "pointer",
    color: "#007bff", // Bootstrap blue
    fontSize: "18px",
    marginLeft: "10px",
  }}
  title="Add Faculty"
>
  <i className="fa fa-plus" aria-hidden="true"></i>
</span>

                    </tr>
                 
                </thead>
                <tbody>
               
                {data.length === 0 ? (
                        <tr>
                            <td colSpan={FacultyTableHeader.length}>No faculty data found.</td>
                        </tr>
                    ) : (
                      
                        data.map((faculty) => (
                          
                            <tr key={faculty.facultyId}>
                                 
                                <td className="colorwrapped">
                               
                                <i className="fi fi-tr-government-flag"></i>
                                  <span>
                                
                                     {faculty.facultyName}</span>
                                   </td>
                                <td>{faculty.title}</td>
                                <td>{faculty.email}</td>
                                <td>{faculty.phoneNumber}</td>
                                <td>{new Date(faculty.createdAt).toLocaleString()}</td>
                                <td className="flex-row">
                                   
                                    <i className="fi fi-tr-pen-field faicon" onClick={()=>{setselectedelement(faculty);setshowform(true)}} ></i>
                                    <i className="fi fi-tr-minus-circle faicon" onClick={()=>handleDeLete(faculty.facultyId)}></i>
                                </td>
                                
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            <FacultyForm show={showform} onCancel={()=>{setshowform(false) ;HandleData()}} element={selectedelement}></FacultyForm>
      
 
   

            </div>
            
    )
}