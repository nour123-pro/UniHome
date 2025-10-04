
import axios from 'axios';
import Swal from 'sweetalert2';
type SignUpPayload = {
    FirstName?: string;
    LastName?: string;
    Username?: string;
    Password?: string;
    DateOfBirth?: string;
    Email?: string;
    PhoneNumber?: string;
    Role?:string;
  };

export default async function SignUpService(payload:SignUpPayload,username:string){
    const apiUrl = 'http://localhost:5000/api/account/Registerme';
    

    try {
        const response = await axios.post(apiUrl, payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
        });
        
        if (response.status===200) {
            localStorage.setItem('username', username);
            return {success:true,message:response.data.message,user:response.data.user}
            
        }


        if (response.data.tokon) {
            localStorage.setItem('token', response.data.tokon);
            localStorage.setItem('username', username);
          
        }
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            if (serverResponse?.errors) {
                ////console.log(serverResponse.errors.join('\n'));
            } 
            else if (serverResponse?.message) {
                ////console.log(serverResponse.message);
            }
            else {
                ////console.log(error.response?.statusText || 'Signup failed');
            }
        } else {
            ////console.log('An unexpected error occurred');
        }
    }
}
export async function LoginInService(payload: any) {
    const apiUrl = 'http://localhost:5000/api/account/Loginme3';
  
    try {
      const response = await axios.post(apiUrl, payload, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });
  
      const { success, message,user,token } = response.data;
      ////console.log(success); // should print false
     // //console.log(message); // should print "Invalid login"
  
      return { success, message ,user,token};
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const serverResponse = error.response?.data;
        if (serverResponse?.errors) {
         // //console.log(serverResponse.errors.join('\n'));
          return { success: false, message: serverResponse.errors.join('\n') };
        } else if (serverResponse?.message) {
          ////console.log(serverResponse.message);
          return { success: false, message: serverResponse.message };
        } else {
         // //console.log(error.response?.statusText || 'Login failed');
          return { success: false, message: error.response?.statusText || 'Login failed' };
        }
      } else {
       // //console.log('An unexpected error occurred');
        return { success: false, message: 'An unexpected error occurred' };
      }
    }
  }
  


export  async function FetchFuclities(){
    const apiUrl = 'http://localhost:5000/api/faculty/AllFaculties';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
               
            },
        });
        ////console.log("data fetched",response);

       return response.data.data;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            if (serverResponse?.errors) {
                //console.log(serverResponse.errors.join('\n'));
            } 
            else if (serverResponse?.message) {
                //console.log(serverResponse.message);
            }
            else {
                //console.log(error.response?.statusText || 'Signup failed');
            }
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function SaveFaculty(payload:any) {
    const apiUrl = 'http://localhost:5000/api/faculty/SaveFaculty';
    

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function DeleteFaculty(payload:any) {
    const apiUrl = 'http://localhost:5000/api/faculty/DeleteFaculty';
    

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function FetchDepartments(){
    const apiUrl = 'http://localhost:5000/api/Department/AllDepartments';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function SaveDepartment(payload:any){
    const apiUrl = 'http://localhost:5000/api/Department/SaveDepartment';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function DeleteDepartments(departmentid:string){
    const apiUrl = 'http://localhost:5000/api/Department/DeleteDepartment';
    const payload={
        Id:departmentid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchStudents(){
    const apiUrl = 'http://localhost:5000/api/student/GetAllStudents';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched students",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchPrograms(){
    const apiUrl = 'http://localhost:5000/api/Program/AllPrograms';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchAdvisors(){
    const apiUrl = 'http://localhost:5000/api/Advisor/AllAdvisors';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function SaveStudent(payload:any){
    const apiUrl = 'http://localhost:5000/api/student/SaveStudent';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function DeleteStudent(studentid:string){
    const apiUrl = 'http://localhost:5000/api/student/DeleteStudent';
    const payload={
        Id:studentid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function FetchCourses(){
    const apiUrl = 'http://localhost:5000/api/Course/AllCourses';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function FetchSemesters(){
    const apiUrl = 'http://localhost:5000/api/Semester/AllSemesters';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function DeleteCourse(courseid:string){
    const apiUrl = 'http://localhost:5000/api/Course/DeleteCourse';
    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }
    const payload={
        Id:courseid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                 'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchReviews(tutorid:string){
    const apiUrl = 'http://localhost:5000/api/Review/AllReviews';
    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }
    const payload={
        Id:tutorid
    }

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                 'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function SaveCourse(payload:any){
    const apiUrl = 'http://localhost:5000/api/Course/SaveCourse';
    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function SaveSemester(payload:any){
    const apiUrl = 'http://localhost:5000/api/Semester/SaveSemester';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function DeleteSemester(semesterid:string){
    const apiUrl = 'http://localhost:5000/api/Semester/DeleteSemester';
    const payload={
        Id:semesterid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function GetProgramsForDepartment(departmentid:string){
    const apiUrl = 'http://localhost:5000/api/Department/GetProgramsForDepartment';
    const payload={
        Id:departmentid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function DeleteEnrollment(enrollmentid:string){
    const apiUrl = 'http://localhost:5000/api/Enrollment/DeleteEnrollment';
    const payload={
        Id:enrollmentid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function SaveEnrollment(payload:any){
    const apiUrl = 'http://localhost:5000/api/Enrollment/SaveEnrollment';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function FetchEnrollments(){
    const apiUrl = 'http://localhost:5000/api/Enrollment/GetAllEnrollments';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchCoursesOffering(){
    const apiUrl = 'http://localhost:5000/api/CourseOffering/GetAllCourseOffering';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function SaveProgram(payload:any){
    const apiUrl = 'http://localhost:5000/api/Program/SaveProgram';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function DeleteProgram(programid:string){
    const apiUrl = 'http://localhost:5000/api/Program/DeleteProgram';
    const payload={
        Id:programid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}





export async function SaveCourseOffering(payload:any){
    const apiUrl = 'http://localhost:5000/api/CourseOffering/SaveCourseOffering';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function DeleteCourseOffering(courseofferingid:string){
    const apiUrl = 'http://localhost:5000/api/CourseOffering/DeleteCourseOffering';
    const payload={
        Id:courseofferingid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function FetchScheduleByCourseOfferingId(courseofferingid:string){
    const apiUrl = 'http://localhost:5000/api/CourseOffering/GetSchduleCourse';
    const payload={
        Id:courseofferingid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchExams(){
    const apiUrl = 'http://localhost:5000/api/Exam/AllExams';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function SaveExam(payload:any){
    const apiUrl = 'http://localhost:5000/api/Exam/SaveExam';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function DeleteExam(examid:string){
    const apiUrl = 'http://localhost:5000/api/Exam/DeleteExam';
    const payload={
        Id:examid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchCourseByCourseId(courseid:string){
    const apiUrl = 'http://localhost:5000/api/Course/GetCourseById';
    const payload={
        Id:courseid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function SaveAdvisor(payload:any){
    const apiUrl = 'http://localhost:5000/api/Advisor/SaveAdvisor';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




// Removed fetchStudentInfo function. It has been moved to StudentServices.ts.


export async function FetchStudentInfo(userid:string){
    const apiUrl = 'http://localhost:5000/api/student/GetStudentById';
    //const token=localStorage.getItem("token");
    const payload={
        Id:userid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchCourseReviews(courseid:string){
    const apiUrl = 'http://localhost:5000/api/Review/ReviewsForCourse';
    const token=localStorage.getItem("token");
    const payload={
        Id:courseid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchCourseForStudent(studentid:string){
    const apiUrl = 'http://localhost:5000/api/Enrollment/EnrollmentsForStudent';
    const payload={
        Id:studentid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function DeleteAdvisor(advisorid:string){
    const apiUrl = 'http://localhost:5000/api/Advisor/DeleteAdvisor';
    const payload={
        Id:advisorid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function DeleteTutor(tutorid:string){
    const apiUrl = 'http://localhost:5000/api/Tutor/DeleteTutor';
    const payload={
        Id:tutorid
    }

    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function DeleteReview(reviewid:string){
    const apiUrl = 'http://localhost:5000/api/Review/DeleteReviewForCourse';
    const payload={
        Id:reviewid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchUsers(){
    const apiUrl = 'http://localhost:5000/api/User/AllUsers';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchTutors(){
    const apiUrl = 'http://localhost:5000/api/Tutor/GetAllTutors';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function FetchLessons(){
    const apiUrl = 'http://localhost:5000/api/Lesson/AllLessons';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function FetchEvents(){
    const apiUrl = 'http://localhost:5000/api/Event/AllEvents';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchUsersCommunities(){
    const apiUrl = 'http://localhost:5000/api/UserC';
    const token=localStorage.getItem("token");

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function FetchUserCommunitiesForUser(userid:string){
    const apiUrl = 'http://localhost:5000/api/UserCommunity/GetUserCommunities';
    const token=localStorage.getItem("token");
    const payload={
        Id:userid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}


export async function FetchEventsForUser(userid:string){
    const apiUrl = 'http://localhost:5000/api/Event/GetEventsForUser';
    const payload={
        Id:userid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchLessonsForCourse(courseid:string){
    const apiUrl = 'http://localhost:5000/api/Lesson/LessonsForCourse';
    const payload={
        Id:courseid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function SaveEvent(payload:any){
    const apiUrl = 'http://localhost:5000/api/Event/SaveEvent';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function SaveReview(payload:any){
    const apiUrl = 'http://localhost:5000/api/Review/SaveNewReview';
    const token=localStorage.getItem("token");


    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function DeleteCommunitySubsciption(payload:any){
    const apiUrl = 'http://localhost:5000/api/UserCommunity/CancelCommunitySubscription';
    const token=localStorage.getItem("token");


    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function SaveCommunityEnrollment(payload:any){
    const apiUrl = 'http://localhost:5000/api/Community/EnrollInCommunity';
    const token=localStorage.getItem("token");
    
    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched in thr save tutor",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}
export async function SaveTutor(payload:any){
    const apiUrl = 'http://localhost:5000/api/Tutor/SaveTutor';
   

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched in thr save tutor",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function HandleApproveForTutor(tutorid:string){
    const apiUrl = 'http://localhost:5000/api/Tutor/ApproveTutor';
    const payload={
        Id:tutorid
    }
    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }
    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function HandleTerminateForTutor(tutorid:string){
    const apiUrl = 'http://localhost:5000/api/Tutor/TerminateTutor';
    const payload={
        Id:tutorid
    }

    const token=localStorage.getItem("token");
    console.log("token",token);
    if(token==null){
        Swal.fire({
          title:'No token',
          icon:"error"
            
        })
    }else{
        Swal.fire({
            title:'token',
            icon:"success"
              
          })
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization':`Bearer ${token}`
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}



export async function FetchTutorData(tutorid:string){
    const apiUrl = 'http://localhost:5000/api/Tutor/GetTutor';
    const payload={
        Id:tutorid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}




export async function FetchTutorsForStudent(userid:string){
    const apiUrl = 'http://localhost:5000/api/Tutor/TutorsForStudent';
    const payload={
        Id:userid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchNotificationsForUser(userid:string){
    const apiUrl = 'http://localhost:5000/api/Notification/NotificationForUser';
    const payload={
        Id:userid
    }

    try {
        const response = await axios.post(apiUrl,payload, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}

export async function FetchCommunities(){
    const apiUrl = 'http://localhost:5000/api/Community/ALLCommunities';
    

    try {
        const response = await axios.get(apiUrl, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
               
            },
        });
        //console.log("data fetched",response);

       return response;

        
      }catch(error) {
        if (axios.isAxiosError(error)) {
            const serverResponse = error.response?.data;
            //console.log(serverResponse);
        } else {
            //console.log('An unexpected error occurred');
        }
    }
}