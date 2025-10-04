import type { Course } from "../AdvisorPage";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div
      style={{
        fontSize: "12px",
        fontFamily: "Inter, sans-serif",
        backgroundColor: "var(--black)",
        borderRadius: "25px",
        padding: "15px",
        width: "350px",
        color: "var(--white)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
      className="card"
    >
      <img
        src="/src/Components/StudentDashboard/E412AB3A-4094-4408-9017-78584FF8CDF7_1_105_c.jpeg"
        alt={course.courseName}
        style={{
          borderRadius: "25px",
          width: "100%",
          height: "180px",
          objectFit: "cover",
          boxShadow: "0 4px 10px rgba(111, 52, 254, 0.5)",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <p
          style={{
            color: "var(--purplecolor)",
            fontWeight: "700",
            fontSize: "16px",
            //margin: "22px",
            flex: 1,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
          className="purple-text"
        >
          {course.courseName}
        </p>

        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <p
            style={{
              color: "var(--graycolor)",
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
            className="graytext"
          >
            <i className="fi fi-rr-star" style={{color:"var(--gold)"}}></i>
            {course.credits}
          </p>

          <p
            style={{
              color: "var(--graycolor)",
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: "5px",
            }}
            className="graytext"
          >
            <i className="fi fi-tr-users-class"></i>
            {course.program.name}
          </p>
        </div>
      </div>

      <p
        style={{
          color: "var(--white)",
          fontSize: "13px",
          lineHeight: "1.4",
          marginBottom: "10px",
          minHeight: "48px",
          overflow: "hidden",
          textOverflow: "ellipsis",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
        }}
        className="whitetext"
      >
        {course?.description
          ? course.description
          : "Three months of studying python basics"}
      </p>

      <div className="flex-row">
        <span className="status-purple  whitetext widthfit smallfont button border-purple " >Python</span>
        <span className="status-purple status-blue  whitetext widthfit smallfont button border-purple " >Web Development</span>
        <span className="status-purple status-gold-light whitetext widthfit smallfont button border-purple " >c+</span>
        <span className="status-purple  whitetext widthfit smallfont button border-purple " >Dotnet</span>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          alignItems: "center",
          gap: "20px",
        }}
        className="flex-row centered"
      >
        <div
          className="avatar "
          style={{
            width: "70px",
            height: "70px",
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, var(--purple-darkest), #9B7BFF)",
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
            border: "1px solid var(--gray-lighter)",
          }}
        ></div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "var(--graycolor)",
            fontSize: "12px",
          }}
        >
          <p style={{ margin: "0 0 4px 0" }}>{course.department.name}</p>
          <p style={{ margin: 0, fontSize: "10px" }}>
            {new Date(course.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "var(--graycolor)",
            fontSize: "12px",
          }}
        >
          <p style={{ margin: "0 0 4px 0" }}>{course.department.name}</p>
          <p style={{ margin: 0, fontSize: "10px" }}>
            {new Date(course.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
