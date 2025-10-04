import { useEffect, useState } from "react"
import type { Course } from "../AdvisorPage";
import type { Student } from "../StudentPage";
import { FetchCourseReviews } from "../../Services/AuthServices";
import { Box, Rating } from "@mui/material";

import StarIcon from '@mui/icons-material/Star';
export enum Rating2 {
    Bad = 0,
    Good = 1,
    Excellent = 2,
  }
export interface Review {
    reviewId: string;
    studentId: string;
    student:Student;
    courseId: string;
    course:Course;
    isDeleted: boolean;
    createdAt: string; // ISO date string
    reviewComment: string;
    rating: Rating2;
  }
export default function ReviewsView({course}:{course:Course}){
    const[reviews,setreviews]=useState<Review[]>([]);
    const getReviewsForCourse=async ()=>{
        const data=await FetchCourseReviews(course.courseId);
        if(data?.status==200){
            setreviews(data.data.data);
        }
        
    }

    useEffect(()=>{
      getReviewsForCourse();
    },[])
    return(
       <div className="fullwidth">

        {reviews.map((review)=>(
             <div
             key={review.reviewId}
             className=" bg-[#1c1c1c] rounded-lg p-4 shadow-md"
           >
             <div className="flex justify-between items-start mb-2 normalfont">
               <div className="flex gap-3 items-center">
                 <div className="circle flex-row centered uppercase">{review.student.user.firstName.charAt(0)}</div>
                 <div className="flex flex-col text-sm">
                   <span className="blackcolor uppercase">{review.student.user.firstName} {review.student.user.lastName}</span>
                   <span className="text-gray-400">Student</span>
                 </div>
               </div>
               <Rating
                 name={`rating-${review.reviewId}`}
                
                 precision={0.5}
                 value={review.rating+1}
                 emptyIcon={
                   <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
                 }
               />
             </div>
             <p className="text-sm text-gray-400 normalfont">
              {review.reviewComment}
             </p>
           </div>
        ))}
       </div>
    )
}