import { useState } from "react";
import AdvisorPage from "../AdvisorPage";
import CoursePage from "../CoursePage";
import DepartmentPage from "../DepartmentPage";
import EnrollmentPage from "../EnrollmentPage";
import FacultyPage from "../FacultyPage";
import ProgramPage from "../ProgramPage";
import SemesterPage from "../SemesterPage";
import Navbar2 from "../StudentDashboard/Navbar";
import TutorRequestTable from "../StudentDashboard/TutorRequestTable";
import StudentPage from "../StudentPage";

export default function Main() {
  const [activeTab, setActiveTab] = useState("Student");

  const renderContent = () => {
    switch (activeTab) {
      case "Student":
        return <StudentPage />;
      case "Advisor":
        return <AdvisorPage />;
      case "Department":
        return <DepartmentPage />;
      case "Faculty":
        return <FacultyPage />;
      case "Program":
        return <ProgramPage />;
      case "TutorRequests":
        return <TutorRequestTable />;
      case "Semester":
        return <SemesterPage />;
      case "Course":
        return <CoursePage />;
      case "Enrollment":
        return <EnrollmentPage />;
      default:
        return <StudentPage />;
    }
  };

  return (
    <div className="container1 flex-col">
      <Navbar2 />

      <div className="flex-row">
        {/* Sidebar */}
        <div id="nav-bar">
          <input id="nav-toggle" type="checkbox" />
          <div id="nav-header">
            <a id="nav-title" href="https://codepen.io" target="_blank">
              C<i className="fab fa-codepen"></i>DEPEN
            </a>
            <label htmlFor="nav-toggle">
              <span id="nav-toggle-burger"></span>
            </label>
            <hr />
          </div>
          <div id="nav-content">
            <div
              className={`nav-button ${activeTab === "Student" ? "active" : ""}`}
              onClick={() => setActiveTab("Student")}
            >
              <i className="fas fa-user"></i>
              <span>Student</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Advisor" ? "active" : ""}`}
              onClick={() => setActiveTab("Advisor")}
            >
              <i className="fas fa-chalkboard-teacher"></i>
              <span>Advisor</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Department" ? "active" : ""}`}
              onClick={() => setActiveTab("Department")}
            >
              <i className="fas fa-building"></i>
              <span>Department</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Faculty" ? "active" : ""}`}
              onClick={() => setActiveTab("Faculty")}
            >
              <i className="fas fa-school"></i>
              <span>Faculty</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Program" ? "active" : ""}`}
              onClick={() => setActiveTab("Program")}
            >
              <i className="fas fa-book"></i>
              <span>Program</span>
            </div>
            <div
              className={`nav-button ${activeTab === "TutorRequests" ? "active" : ""}`}
              onClick={() => setActiveTab("TutorRequests")}
            >
              <i className="fas fa-question-circle"></i>
              <span>Tutor Requests</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Semester" ? "active" : ""}`}
              onClick={() => setActiveTab("Semester")}
            >
              <i className="fas fa-calendar-alt"></i>
              <span>Semester</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Course" ? "active" : ""}`}
              onClick={() => setActiveTab("Course")}
            >
              <i className="fas fa-book-reader"></i>
              <span>Course</span>
            </div>
            <div
              className={`nav-button ${activeTab === "Enrollment" ? "active" : ""}`}
              onClick={() => setActiveTab("Enrollment")}
            >
              <i className="fas fa-clipboard-list"></i>
              <span>Enrollment</span>
            </div>
            <hr />
          </div>

          <input id="nav-footer-toggle" type="checkbox" />
          <div id="nav-footer">
            <div id="nav-footer-heading">
              <div id="nav-footer-avatar">
                <img src="https://gravatar.com/avatar/4474ca42d303761c2901fa819c4f2547" />
              </div>
              <div id="nav-footer-titlebox">
                <a
                  id="nav-footer-title"
                  href="https://codepen.io/uahnbu/pens/public"
                  target="_blank"
                >
                  uahnbu
                </a>
                <span id="nav-footer-subtitle">Admin</span>
              </div>
              <label htmlFor="nav-footer-toggle">
                <i className="fas fa-caret-up"></i>
              </label>
            </div>
            <div id="nav-footer-content"></div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ width: "80%", padding: "20px" }}>{renderContent()}</div>
      </div>
    </div>
  );
}
