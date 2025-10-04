import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "sweetalert2/dist/sweetalert2.min.css";
import StudentDashboard from "./Components/StudentDashboard/StudentDashboard";
import SignUpPage from "./Components/StudentDashboard/SignUpPage";
import TutorShowPage from "./Components/StudentDashboard/TutorShowPage";
import { NotificationsProvider } from "@toolpad/core/useNotifications";
import ChatApp from "./Components/StudentDashboard/ChatBoard";
import CourseView from "./Components/StudentDashboard/CourseView";
import AdminDashBoard from "./Components/AdminDashboard/AdminDashBoard";
import ProtectedRoute from "./Components/ProtectedRoute";
import { AuthProvider } from "./Components/StudentDashboard/AuthContext";


function App() {
  return (
   <NotificationsProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
          
            {/* Public Routes */}
            <Route path="/SignUpPage" element={<SignUpPage />} />

            {/* Student Routes */}
            <Route
              path="/StudentDashboard"
              element={
               
                  <StudentDashboard />
               
              }
            />
            <Route
              path="/TeacherPage"
              element={
                
                  <TutorShowPage />
               
              }
            />
            <Route
              path="/ChatPage"
              element={
               
                  <ChatApp />
               
              }
            />
            <Route
              path="/Course"
              element={
               
                  <CourseView />
               
              }
            />

            {/* Admin Route */}
            <Route
              path="/AdminDashboard"
              element={
               
                  <AdminDashBoard />
              
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </NotificationsProvider>
  );
}

export default App;
