import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FetchCourses, DeleteCourse, FetchDepartments, FetchPrograms } from "../Services/AuthServices";
import CourseForm from "./CourseForm";
import type { Department } from "./DepartmentPage";
import type { Program } from "../data/interfaces";
import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
//import BarChart from '@mui/material/Button';
import CourseOfferForm from "./CourseOfferform";
import { labelClasses } from "@mui/x-charts";
import { useColorScheme } from "@mui/material/styles";
//import { Link } from "@mui/material";
import {Link} from "react-router-dom";
export interface Course {
  courseId: string;
  courseName: string;
  courseCode: string;
  title: string;
  credits: string;
  departmentId: string;
  createdAt: string;
  programId: string;
  isDeleted: string;
  program: Program;
  department: Department;
}

const CourseTableHeaders = ["Course Code", "Course Name","Title", "Credits", "Department", "Program", "Created At","OfferCourse"];

export default function CoursePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const[showOfferCourseForm,setshowoffercourseform]=useState<boolean>(false);
 const RandomColorSelection=()=>{
    const colors = [
        "#4caf50", "#2196f3", "#ff9800", "#9c27b0", "#f44336",
        "#3f51b5", "#00bcd4", "#8bc34a", "#ffc107", "#e91e63",
        "#795548", "#607d8b", "#009688", "#cddc39", "#ff5722"
      ];
      const randomIndex = Math.floor(Math.random() * colors.length);
      return colors[randomIndex];
 }
  const loadData = async () => {
    try {
      const [coursesRes, deptRes, progRes] = await Promise.all([
        FetchCourses(),
        FetchDepartments(),
        FetchPrograms(),
      ]);

      setCourses(coursesRes?.data.data || []);
      setDepartments(deptRes?.data.data || []);
      setPrograms(progRes?.data.data || []);
    } catch (err) {
      console.error("Error loading data", err);
      Swal.fire("Error", "Failed to fetch course data", "error");
    }
  };

  const handleDelete = async (courseId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure to delete this course?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteCourse(courseId);
          if (response?.status === 200) {
            Swal.fire("Deleted!", "Course has been deleted.", "success");
            loadData();
          } else {
            Swal.fire("Failed", "Failed to delete course", "error");
          }
        } catch {
          Swal.fire("Error", "Something went wrong while deleting", "error");
        }
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <table>
        <thead>
          <tr>
            {CourseTableHeaders.map((header, idx) => (
              <th key={idx}>{header}</th>
            ))}
            <th>Actions</th>
            <th>
              <span
                onClick={() => {
                  setShowForm(true);
                  setSelectedCourse(null);
                }}
                style={{
                  cursor: "pointer",
                  color: "#007bff",
                  fontSize: "18px",
                  marginLeft: "10px",
                }}
                title="Add Course"
              >
                <i className="fa fa-plus" />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan={CourseTableHeaders.length + 2}>No course data found.</td>
            </tr>
          ) : (
            courses.map((course) => (
              <tr key={course.courseId}>
                <td>
                  <Link to="/Course" state={{ courseid: course.courseId }}>
                    {course.courseCode}
                  </Link>
                </td>
                <td>{course.courseName}</td>
                <td>{course.title}</td>
                <td>{course.credits}</td>
                <td>{course.department?.name || "N/A"}</td>
                <td>{course.program?.name || "N/A"}</td>
                <td>{new Date(course.createdAt).toLocaleString()}</td>
                <td>
                  <button
                    className="button"
                    onClick={() => {
                      setshowoffercourseform(true);
                      setSelectedCourse(course);
                    }}
                  >
                    Offer Course
                  </button>
                </td>
                <td>
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedCourse(course);
                      setShowForm(true);
                    }}
                    title="Edit Course"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(course.courseId)}
                    title="Delete Course"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <CourseForm
        show={showForm}
        onCancel={() => {
          setShowForm(false);
          loadData();
        }}
        element={selectedCourse}
        departments={departments}
        programs={programs}
      />
     
      <CourseOfferForm show={showOfferCourseForm} onCancel={()=>setshowoffercourseform(false)} courseselected={selectedCourse} >
        
      </CourseOfferForm>

      <div className="card-container" style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-icon">
            <i className="fi fi-tr-book"></i>
          </div>
          <div className="card-info">
            <h3>{courses.length}</h3>
            <p>Courses</p>
          </div>
        </div>
      </div>
      <div style={{  borderRadius: 8 }}>


</div>
    </div>
  );
}
