import { useEffect, useState } from "react"
import type { CourseOffering } from "./EnrollmentPage"
import { FetchCoursesOffering } from "../Services/AuthServices";
import CourseScheduleCalendar from "./CourseScheduleCalendar";

export default function CourseOfferingPage(){
    const[data,setdata]=useState<CourseOffering[]>([]);
    const FetchData=async ()=>{
        const datafetched=await FetchCoursesOffering();
        setdata(datafetched?.data.data.result);
    }
    useEffect(()=>{
      FetchData();
    },[])
    return(
        <div className="flex-col">
        {data.map((co)=>(
            <div>
            
            <CourseScheduleCalendar courseofferingid={co.courseOfferingId} ></CourseScheduleCalendar>
            </div>
        ))}
        </div>
    )
}