import { useRef } from "react";
import Swal from "sweetalert2";
import type { Faculty } from "./FacultyPage";
import type { Department } from "./DepartmentPage"; // Adjust path if needed
import { SaveDepartment } from "../Services/AuthServices";


interface DepartmentFormProps {
  show: boolean;
  onCancel: () => void;
  element?: Department | null;
  faculties: Faculty[]; // for faculty dropdown select
}

export default function DepartmentForm({ show, onCancel, element, faculties }: DepartmentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
  
    const formData = new FormData(formRef.current);
  
    // Create payload matching DepartmentSaveRequest
    const payload = element && element.departmentId
      ? {
          Id: element.departmentId,
          Name: formData.get("Name") as string,
          FacultyId: formData.get("facultyId") as string,
          Building: formData.get("Building") as string,
        }
      : {
          Name: formData.get("Name") as string,
          FacultyId: formData.get("facultyId") as string,
          Building: formData.get("Building") as string,
        };
  
    try {
      const response = await SaveDepartment(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved department data",
          icon: "success",
          confirmButtonText: "OK",
          customClass: {
            confirmButton: 'swal2-confirm',
          },
        }).then(() => {
          onCancel();
        });
      } else {
        throw new Error("Failed saving department data");
      }
    } catch {
      Swal.fire({
        title: "Failed",
        text: "Failed saving department data",
        icon: "error",
        confirmButtonText: "OK",
        customClass: {
            confirmButton: 'swal2-confirm',
            cancelButton:'my-cancelButton'
          },
      });
    }
  };
  

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Department Info" : "Create New Department"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          <input
            type="text"
            name="Name"
            required
            className="form-input"
            placeholder="Department Name"
            defaultValue={element?.name || ""}
          />

          <select
            name="facultyId"
            required
            className="form-input"
            defaultValue={element?.facultyId || ""}
          >
            <option value="" disabled>
              Select Faculty
            </option>
            {faculties.map((faculty) => (
              <option key={faculty.facultyId} value={faculty.facultyId}>
                {faculty.facultyName}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="Building"
            required
            className="form-input"
            placeholder="Building"
            defaultValue={element?.building || ""}
          />

          <button type="submit" className="form-button">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
