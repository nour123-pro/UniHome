import { useEffect, useState, useRef } from "react";
import type { Course } from "../AdvisorPage";
import { FetchCourses } from "../../Services/AuthServices";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";

export default function PopularCourseMainCard() {
  const [courses, setcourses] = useState<Course[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const fetchdata = async () => {
    const data = await FetchCourses();
    setcourses(data?.data.data);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = 300;
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div
      className="card "
      style={{  boxSizing: "border-box",width:'100%' }}
    >
      <div
        className="flex-row space-between"
        style={{ marginBottom: "10px", alignItems: "center" }}
      >
        <p className="whitetext" style={{ fontWeight: "600", fontSize: "18px" }}>
          Popular Course
        </p>
        <div className="flex-row gap">
          <button
            onClick={() => scroll("left")}
            className="icon-border"
            style={{ cursor: "pointer", background: "none", border: "none" }}
            aria-label="Scroll Left"
          >
            <i className="fi fi-ts-arrow-small-left"></i>
          </button>
          <button
            onClick={() => scroll("right")}
            className="icon-border"
            style={{ cursor: "pointer", background: "none", border: "none" }}
            aria-label="Scroll Right"
          >
            <i className="fi fi-ts-arrow-small-right"></i>
          </button>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex-row gap"
        style={{
          display: "flex",
          overflowX: "auto",
          scrollBehavior: "smooth",
          paddingBottom: "10px",
          scrollbarWidth: "thin",
          msOverflowStyle: "auto",
          flexWrap: "nowrap", // no wrap to enforce horizontal scrolling
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {courses?.map((course) => (
           <Link to="/Course" state={{ courseid: course.courseId }}>
          
         
          <div
            key={course.courseName}
            style={{
              flex: "0 0 auto",
              minWidth: "250px", // fixed width per card to prevent shrinking
            }}
          >
            
            <CourseCard course={course} />
          </div>
          </Link>
        ))}
         {courses?.map((course) => (
          <div
            key={course.courseName}
            style={{
              flex: "0 0 auto",
              minWidth: "250px", // fixed width per card to prevent shrinking
            }}
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
    </div>
  );
}
