import { useEffect, useRef, useState, useCallback } from "react";
import Swal from "sweetalert2";
import type { Program } from "../data/interfaces";
import type { Department } from "./DepartmentPage";
import { GetProgramsForDepartment, SaveCourse } from "../Services/AuthServices";
import type { Course } from "./CoursePage";

interface CourseFormProps {
  show: boolean;
  onCancel: () => void;
  element?: Course | null;
  departments: Department[];
}

export default function CourseForm({ show, onCancel, element, departments }: CourseFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [programsdata, setPrograms] = useState<Program[]>([]);
  const [selectedProgramId, setSelectedProgramId] = useState<string>(element?.programId ?? "");
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>("");
  // Fetch programs when editing an existing course
  useEffect(() => {
    if (element?.departmentId) {
      const fetchPrograms = async () => {
        try {
          const result = await GetProgramsForDepartment(element.departmentId);
          setPrograms(result?.data.data || []);
          setPrograms(
            Array.isArray(result?.data.data)
              ? result.data.data
              : result?.data.data
              ? [result.data.data] 
              : [] 
          );
          console.error("Failed to fetch programs:", result?.data.data);
          setSelectedProgramId(element.programId || "");
          setSelectedDepartmentId(element.departmentId||"");
        } catch (err) {
          console.error("Failed to fetch programs:", err);
        }
      };
      fetchPrograms();
    }
  }, [element?.departmentId, element?.programId]);

  useEffect(() => {
    console.log("Updated programs:", programsdata);
  }, [programsdata]);

  const handleDepartmentSelection = useCallback(async (departmentId: string) => {
    try {
       setSelectedDepartmentId(departmentId);
      const programsData = await GetProgramsForDepartment(departmentId);
      console.log("programs"+programsData);
      setPrograms(
        Array.isArray(programsData?.data.data)
          ? programsData.data.data
          : programsData?.data.data
          ? [programsData.data.data] 
          : [] 
      );
      
      setSelectedProgramId(""); 
    } catch (error) {
      console.error("Failed to fetch programs:", error);
      setPrograms([]);
      setSelectedProgramId("");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const payload = {
      ...(element && element.courseId ? { Id: element.courseId } : {}),
      Name: formData.get("CourseName") as string,
      Code: formData.get("CourseCode") as string,
      Title: formData.get("Title") as string,
      CreditNumber: formData.get("Credits") as string,
      DepartmentId: selectedDepartmentId,
      ProgramId: selectedProgramId,
    };

    try {
      const response = await SaveCourse(payload);
      if (response?.status === 200) {
        Swal.fire({
          title: "Successful",
          text: "Successfully saved course data",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        throw new Error("Failed saving course data");
      }
    } catch {
      Swal.fire({
        title: "Failed",
        text: "Failed saving course data",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  
  if (!show) return null;

  return (
    
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Course Info" : "Create New Course"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          <input
            type="text"
            name="CourseName"
            required
            className="form-input"
            placeholder="Course Name"
            defaultValue={element?.courseName || ""}
          />
          <input
            type="text"
            name="CourseCode"
            required
            className="form-input"
            placeholder="Course Code"
            defaultValue={element?.courseCode || ""}
          />
          <input
            type="text"
            name="Title"
            required
            className="form-input"
            placeholder="Course Title"
            defaultValue={element?.title || ""}
          />
          <input
            type="text"
            name="Credits"
            required
            className="form-input"
            placeholder="Credits"
            defaultValue={element?.credits || ""}
          />

<select
            name="DepartmentId"
            required
            className="form-input"
            value={selectedDepartmentId}
            onChange={(e) => handleDepartmentSelection(e.target.value)}
          >
            <option value="" disabled>Select Department</option>
            {departments.map((dept) => (
              <option key={dept.departmentId} value={dept.departmentId}>
                {dept.name}
              </option>
            ))}
          </select>

          <select
            name="ProgramId"
            required
            className="form-input"
            value={selectedProgramId}
            onChange={(e) => setSelectedProgramId(e.target.value)}
            disabled={!selectedDepartmentId}
          >
            <option value="" disabled>Select Program</option>
            {programsdata.map((prog) => (
              <option key={prog.programId} value={prog.programId}>
                {prog.name}
              </option>
            ))}
          </select>

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
    
  );
}