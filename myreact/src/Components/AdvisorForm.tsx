import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import type { User } from "../data/interfaces";
import type { Department } from "./DepartmentPage";
import { FetchUsers, SaveAdvisor } from "../Services/AuthServices";
import type { Advisor } from "./AdvisorPage";

interface AdvisorFormProps {
  show: boolean;
  onCancel: () => void;
  entityselected?: Advisor | undefined;
  departments: Department[];
}

export default function AdvisorForm({ show, onCancel, entityselected, departments }: AdvisorFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  
  const[users,setusers]=useState<User[]>([]);
  
  
 


   const fetchingData=async ()=>{
      const data=await FetchUsers();
      setusers(data?.data.data);
      
   };
   useEffect(()=>{
       fetchingData();
   },[])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const payload = {
      ...(entityselected&& entityselected.advisorId ? { Id: entityselected.advisorId } : {}),
      
     
      UId: formData.get("userId") as string,
      DId: formData.get("departmentId") as string,
      
    };

    try {
      const response = await SaveAdvisor(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved advisor data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        throw new Error("Failed saving advisor data");
      }
    } catch {
      Swal.fire({
        title: "Failed",
        text: "Failed saving advisor data",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  
  if (!show) return null;

  return (
    
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{entityselected ? "Edit Advisor Info" : "Create New Advisor"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          
          <select name="userId"  required
            className="form-input"
            defaultValue={entityselected?.userId} >
            {users?.map((user)=>(
                <option value={user.id} key={user.id}>
                    {user.firstName+" "+user.lastName}
                </option>
            ))};
          </select>
          
          
          

<select
            name="departmentId"
            required
            className="form-input"
            defaultValue={entityselected?.departmentId}
            
          >
            <option value="" disabled>Select Department</option>
            {departments.map((dept) => (
              <option key={dept.departmentId} value={dept.departmentId}>
                {dept.name}
              </option>
            ))}
          </select>

          
           

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
    
  );
}