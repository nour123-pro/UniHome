// src/context/AuthContext.tsx
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Role } from "../../data/interfaces";

interface User {
  ui: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    
    const storedUI = localStorage.getItem("ui");
    const storedRole = localStorage.getItem("role");
    
    if (storedUI && storedRole) {
       
      setUser({
        ui: storedUI,
        role: Role[Number.parseInt(storedRole)]
      });
    }
  }, []);


  

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
