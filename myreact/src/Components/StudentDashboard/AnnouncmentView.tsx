import type { Course } from "../AdvisorPage";

export default function AnnouncmentView({ course }: { course: Course }) {
  const defaultAnnouncements = [
    {
      id: 1,
      title: "📢 Platform Maintenance Scheduled",
      message:
        "Our platform will undergo maintenance on Saturday from 1 AM to 5 AM UTC. Please save your work in advance.",
      date: "2025-07-27",
      author: "Admin Team",
      priority: "High",
    },
    {
      id: 2,
      title: "🎉 New Courses Released!",
      message:
        "We’ve added 5 new programming courses, including Python for Data Science and React 101. Check them out now!",
      date: "2025-07-25",
      author: "Course Team",
      priority: "Medium",
    },
    {
      id: 3,
      title: "📆 Upcoming Webinar",
      message:
        "Join us for a live webinar on 'Mastering SQL' this Friday at 4 PM GMT. Free registration is open!",
      date: "2025-07-23",
      author: "Events Coordinator",
      priority: "Low",
    },
    {
      id: 4,
      title: "✅ Bug Fixes & Improvements",
      message:
        "We’ve resolved several reported bugs and improved dashboard performance. Thank you for your feedback!",
      date: "2025-07-22",
      author: "DevOps Team",
      priority: "Low",
    },
    {
      id: 5,
      title: "💡 Tip of the Week",
      message:
        "Use the Bookmark feature to save lessons and return to them anytime from your profile.",
      date: "2025-07-20",
      author: "Support",
      priority: "Low",
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto  p-4 normalfont">
      <h2 className="text-xl font-bold mb-4 graytext">
      <i className="fi fi-tr-megaphone gap "></i>
         Announcements</h2>
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {defaultAnnouncements.map((a) => (
          <div
            key={a.id}
            className=" dark:bg-[#1c1c1c] rounded-xl shadow p-4 hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-base darker">{a.title}</h3>
              <span
                style={{
                  backgroundColor:
                    a.priority === "High"
                      ? "var(--purple-lighter)"
                      : a.priority === "Medium"
                      ? "var( --green-200)"
                      : "var(--dark-red)",
                }}
                className="text-xs font-medium px-2 py-0.5 rounded-full whitetext"
              >
                {a.priority}
              </span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">{a.message}</p>
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex justify-between">
              <span > <i className="fi fi-rr-clock margin"></i>{a.date}</span>
              <span><i className="fi fi-ts-user-writer margin"></i> {a.author}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
