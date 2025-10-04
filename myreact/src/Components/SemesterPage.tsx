import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { DeleteSemester,  FetchSemesters } from "../Services/AuthServices";

import SemesterForm, { SemesterType } from "./SemesterForm";

const SemesterTableHeader = ["Semester Type", "Semester Name","Starting Date","Ending Date","CreatedAt"];

export interface Semester {
  semesterId: string;
  semesterType:string;
  createdAt:string;
  semesterName:string;
  startingDate:string;
  endingDate:string;
}

export default function SemesterPage() {
  const [data, setData] = useState<Semester[]>([]);
  const [selectedElement, setSelectedElement] = useState<Semester | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  
  // Fetch department data
  const handleData = async () => {
    try {
      const fetched = await FetchSemesters(); // Ensure this fetches Departments, not Faculties
      setData(fetched?.data.data);

       
    } catch (error) {
      console.error("Failed fetching departments", error);
      Swal.fire("Error", "Failed to fetch department data", "error");
    }
  };

  // Delete department by ID
  const handleDelete = async (semesterId: string) => {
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
          const response = await DeleteSemester(
             semesterId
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
    <div className="fullwidth flex-row gap dashed-container" 
    
    >
      <table>
        <thead>
          <tr>
            {SemesterTableHeader.map((header, idx) => (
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
              <td colSpan={SemesterTableHeader.length + 2}>No department data found.</td>
            </tr>
          ) : (
            data.map((semester) => (
              <tr key={semester.semesterId}>
               
               <td >
                <div className="colorwrapped">
  { semester.semesterType?? "N/A"}</div>
</td>

                <td>
               
                    {semester.semesterName}</td>
                <td>{new Date(semester.startingDate).toLocaleString()}</td>
                <td>{new Date(semester.endingDate).toLocaleString()}</td>
                <td >{semester.createdAt}</td>
                <td className="flex-row">
                  <div className="fullwidth flex-row centered" >

                  
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedElement(semester);
                      setShowForm(true);
                    }}
                    title="Edit Department"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(semester.semesterId)}
                    title="Delete Department"
                  ></i>

</div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

     

      
      <SemesterForm  show={showForm}
        onCancel={() => {
          setShowForm(false);
          handleData();
        }}
        element={selectedElement}></SemesterForm>

      

      <div className="card-container" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-icon">
            <i className="fi fi-tr-government-flag"></i>
          </div>
          <div className="card-info">
            <h3>{data.length}</h3>
            <p>Semesters</p>
          </div>
        </div>
      </div>
    </div>
  );
}
