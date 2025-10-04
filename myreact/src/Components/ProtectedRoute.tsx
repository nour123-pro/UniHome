// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";

import type { JSX } from "react";
import { useAuth } from "./StudentDashboard/AuthContext";
import { Role } from "../data/interfaces";
import Swal from "sweetalert2";

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth();
  
  const role = user?.role;
  console.log("here in ProtectedRoute ",role);

  // Not logged in → redirect
  if (!role) {{
     console.log("redirect bec no role");
    return <Navigate to="/SignUpPage" replace />;
  }}

  // Role not allowed → redirect
  if (allowedRoles && !allowedRoles.includes(role)) {
    Swal.fire({
        title:'no matching role',
        icon:'error'
        
    })
    return <Navigate to="/" replace />;
  }

  return children;
}
