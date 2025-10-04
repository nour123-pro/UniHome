import type { Department } from "../Components/DepartmentPage";

export interface Advisor {
  advisorId: string;
  userId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  createdAt: string;
  isDeleted: boolean;
}
export enum Role{
  Student=0,
  Tutor=1,
  Admin=2,
  Advisor=3
}
export const RoleLabels: Record<Role, string> = {
  [Role.Student]: "👨‍🎓 Student",
  [Role.Tutor]: "👨‍🏫 Tutor",
  [Role.Admin]: "🛡️ Admin",
  [Role.Advisor]: "🧑‍💼 Advisor",
};
export interface Program {
    programId: string;
    name: string;
    degreeType: DegreeType;
    durationYears: number;
    departmentId: string;
    department: Department;
    createdAt: string;
    isDeleted: boolean;
  }

  export type Gender="Female"| "Male";
  
  
  export interface User {
    id: string;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: Gender;
    phoneNumber: string;
    createdAt: string;
    isDeleted: boolean;
  }
  export type DegreeType = "MSC" | "BSC" | "PHD";

