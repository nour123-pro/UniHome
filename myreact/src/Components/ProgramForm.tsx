import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import type { Semester } from "./SemesterPage";
import { FetchDepartments, SaveProgram, SaveSemester } from "../Services/AuthServices"; // Assume this is the correct save service
import type { Program } from "../data/interfaces";
import DepartmentForm from "./DepartmentForm";
import type { Department } from "./DepartmentPage";

interface SemesterFormProps {
  show: boolean;
  onCancel: () => void;
  element?: Program | null;
}

export enum DegreeType {
    MSC="MSC",
        BSC="BSC",
        PHD="PHD"
}

export default function ProgramForm({ show, onCancel, element }: SemesterFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const[departments,setDepartments]=useState<Department[]>([]);
  const HandlingLoadingData=async ()=>{
    const data=await FetchDepartments();
    setDepartments(data?.data.data);
    
  };
  const degreeTypes = Object.values(DegreeType);
  useEffect(()=>{
        HandlingLoadingData();
  },[])
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    const payload = element?.programId
    ? {
        Id: element.programId,
        Name: formData.get("name") as string,
        DegreeType: formData.get("degreeType") as string,
        DurationYears: formData.get("durationYears") as string,
       DepartmentId:formData.get("departmentId") as string
      }
    : {
        
        Name: formData.get("name") as string,
        DegreeType: formData.get("degreeType") as string,
        DurationYears: formData.get("durationYears") as string,
       DepartmentId:formData.get("departmentId") as string
      };
  
    try {
      const response = await SaveProgram(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved semester data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        throw new Error("Save failed");
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Failed",
        text: "Could not save semester data",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Semester Info" : "Create New Semester"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          <input
            type="text"
            name="name"
            required
            className="form-input"
            placeholder="Program Name"
            defaultValue={element?.name || ""}
          />

<input
            type="number"
            name="durationYears"
            required
            className="form-input"
            placeholder="Program DurationYears"
            defaultValue={element?.durationYears || ""}
          />
          
          <select
            name="degreeType"
            required
            className="form-input"
            defaultValue={element?.degreeType || ""}
          >
            <option value="" disabled>Select Semester Type</option>
            {degreeTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select name="departmentId" required className="form-input" defaultValue={element?.departmentId}>
          <option value="" disabled>Select Department</option>
            {departments.map((dep)=>(
                <option key={dep.departmentId} value={dep.departmentId}> 
                    {dep.name}
                </option>
            ))}
          </select>
          
          
          

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
  );
}
