import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { DeleteDepartments, FetchDepartments, FetchFuclities } from "../Services/AuthServices";
import type { Faculty } from "./FacultyPage";
import DepartmentForm from "./DepartmentForm";

const DepartmentTableHeader = ["Department Name", "Faculty", "Building", "Created At","Status"];

export interface Department {
  departmentId: string;
  name: string;
  facultyId: string;
  faculty: Faculty;
  building: string;
  createdAt: string;
  isDeleted:boolean;
}

export default function DepartmentPage() {
  const [data, setData] = useState<Department[]>([]);
  const [selectedElement, setSelectedElement] = useState<Department | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const[faculties,setfaciltites]=useState<Faculty[]>([]);
  // Fetch department data
  const handleData = async () => {
    try {
      const fetched = await FetchDepartments(); // Ensure this fetches Departments, not Faculties
      setData(fetched?.data.data);

       const faculties=await FetchFuclities();
             
             setfaciltites(faculties);
    } catch (error) {
      console.error("Failed fetching departments", error);
      Swal.fire("Error", "Failed to fetch department data", "error");
    }
  };

  // Delete department by ID
  const handleDelete = async (departmentId: string) => {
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
          const response = await DeleteDepartments(
             departmentId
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
    <div className="flex-row  fullwidth centered gap dashed-container ">
      <table>
        <thead>
          <tr>
            {DepartmentTableHeader.map((header, idx) => (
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
              <td colSpan={DepartmentTableHeader.length + 2}>No department data found.</td>
            </tr>
          ) : (
            data.map((dept) => (
              <tr key={dept.departmentId}>
                <td className="flex-row centered fullwidth" > <div className="colorwrapped status-purple">{dept.name}</div></td>
                <td>{dept.faculty?.facultyName || "N/A"}</td>
                <td>
               
                    {dept.building}</td>
                   
                <td >{new Date(dept.createdAt).toLocaleString()}</td>
                <td  >
                
                <div className={`${dept.isDeleted ? 'status-deleted' : ''} button blackcolor status`}
  >{dept.isDeleted ? 'Deleted' : 'Active'}</div>
                      
                </td>
                <td className="flex-row">
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedElement(dept);
                      setShowForm(true);
                    }}
                    title="Edit Department"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(dept.departmentId)}
                    title="Delete Department"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

     

      <DepartmentForm
        show={showForm}
        onCancel={() => {
          setShowForm(false);
          handleData();
        }}
        element={selectedElement}
        faculties={faculties}
      />

      

      <div className="card-container" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-icon">
            <i className="fi fi-tr-government-flag"></i>
          </div>
          <div className="card-info">
            <h3>{data.length}</h3>
            <p>Departments</p>
          </div>
        </div>
      </div>
    </div>
  );
}
