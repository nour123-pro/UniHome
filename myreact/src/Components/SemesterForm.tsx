import { useRef } from "react";
import Swal from "sweetalert2";
import type { Semester } from "./SemesterPage";
import { SaveSemester } from "../Services/AuthServices"; // Assume this is the correct save service

interface SemesterFormProps {
  show: boolean;
  onCancel: () => void;
  element?: Semester | null;
}

export enum SemesterType {
  Fall = "Fall",
  Spring = "Spring",
  Summer = "Summer",
}

export default function SemesterForm({ show, onCancel, element }: SemesterFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    const payload = element?.semesterId
    ? {
        semesterId: element.semesterId,
        SemesterName: formData.get("semesterName") as string,
        SemesterType: formData.get("semesterType") as string,
        StartingDate: formData.get("startingDate") as string,
        EndingDate: formData.get("endingDate") as string,
      }
    : {
        SemesterName: formData.get("semesterName") as string,
        SemesterType: formData.get("semesterType") as string,
        StartingDate: formData.get("startingDate") as string,
        EndingDate: formData.get("endingDate") as string,
      };
  
    try {
      const response = await SaveSemester(payload);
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
            name="semesterName"
            required
            className="form-input"
            placeholder="Semester Name"
            defaultValue={element?.semesterName || ""}
          />

          <select
            name="semesterType"
            required
            className="form-input"
            defaultValue={element?.semesterType || ""}
          >
            <option value="" disabled>Select Semester Type</option>
            {Object.values(SemesterType).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <label htmlFor="startingDate"></label>
          <input
            name="startingDate"
            type="date"
            required
            className="form-input"
            defaultValue={
                element?.createdAt
                  ? new Date(element.createdAt).toISOString().split("T")[0]
                  : ""
              }
              
          />
          <label htmlFor="endingDate"></label>
          <input
          
            name="endingDate"
            type="date"
            required
            className="form-input"
            defaultValue={
                element?.createdAt
                  ? new Date(element.endingDate).toISOString().split("T")[0]
                  : ""
              }
          />
          

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
  );
}
