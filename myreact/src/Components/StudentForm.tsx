import { useRef } from "react";
import Swal from "sweetalert2";

import { SaveStudent } from "../Services/AuthServices"; // You must implement this
import type { Advisor, Program } from "../data/interfaces";
import type { Student } from "./StudentPage";
import type { Department } from "./DepartmentPage";

interface StudentFormProps {
  show: boolean;
  onCancel: () => void;
  element?: Student | null;
  programs: Program[];
  departments:Department[];
  advisors:Advisor[];
}

export default function StudentForm({ show, onCancel, element, programs,departments,advisors }: StudentFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    console.log("here" + element?.user);
    const payload = element?.studentId
      ? {
          Id: element.studentId,
          UserId:element.userId as string,
          FirstName: formData.get("FirstName") as string,
          LastName: formData.get("LastName") as string,
          DateOfBirth: formData.get("DateOfBirth") as string,
          Gender: formData.get("Gender") as string,
          PhoneNumber: formData.get("PhoneNumber") as string,
          ProgramId: formData.get("ProgramId") as string,
         
        }
      : {
          FirstName: formData.get("FirstName") as string,
          LastName: formData.get("LastName") as string,
          DateOfBirth: formData.get("DateOfBirth") as string,
          Gender: formData.get("Gender") as string,
          PhoneNumber: formData.get("PhoneNumber") as string,
          ProgramId: formData.get("ProgramId") as string,
        };

    try {
      const response = await SaveStudent(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Success",
          text: "Student data saved successfully!",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => {
          onCancel();
        });
      } else {
        throw new Error("Failed to save student");
      }
    } catch {
      Swal.fire({
        title: "Failed",
        text: "Something went wrong while saving student data.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Student Info" : "Create New Student"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          <input
            type="text"
            name="FirstName"
            required
            className="form-input"
            placeholder="First Name"
            defaultValue={element?.user.firstName || ""}
          />
          <input
            type="text"
            name="LastName"
            required
            className="form-input"
            placeholder="Last Name"
            defaultValue={element?.user.lastName || ""}
          />
          <input
            type="date"
            name="DateOfBirth"
            required
            className="form-input"
            defaultValue={element?.user.dateOfBirth || ""}
          />
          <select
            name="Gender"
            required
            className="form-input"
            defaultValue={element?.user.gender || ""}
          >
            <option value="" disabled>Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            type="text"
            name="PhoneNumber"
            required
            className="form-input"
            placeholder="Phone Number"
            defaultValue={element?.user.phoneNumber || ""}
          />
          <select
            name="ProgramId"
            required
            className="form-input"
            defaultValue={element?.programId || ""}
          >
            <option value="" disabled>Select Program</option>
            {programs.map((p) => (
              <option key={p.programId} value={p.programId}>
                {p.name} ({p.degreeType})
              </option>
            ))}
          </select>

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
  );
}
