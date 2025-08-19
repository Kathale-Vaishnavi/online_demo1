// import React from "react";

// const StudentNotices = () => {
//   return (
//     <div className="text-white p-4">
//       <h2 className="text-2xl font-bold mb-4">Notices</h2>
//       {/* List of important notices */}
//     </div>
//   );
// };

// export default StudentNotices;

import React from "react";

const StudentNotices = () => {
  const notices = [
    {
      title: "Unit Test 2 Schedule Released",
      date: "2025-07-20",
      description:
        "Unit Test 2 will start from 1st August. Please check your timetable section for more details.",
    },
    {
      title: "Assignment Submission Deadline",
      date: "2025-07-18",
      description:
        "All subject assignments must be submitted before 30th July. Late submissions will not be accepted.",
    },
    {
      title: "Guest Lecture on Startups",
      date: "2025-07-15",
      description:
        "A special guest lecture on 'Startup Culture in India' will be held on 28th July at 11 AM in Seminar Hall.",
    },
    {
      title: "Project Abstract Approval",
      date: "2025-07-12",
      description:
        "Submit your final project abstract for approval before 25th July. This is mandatory for all TY students.",
    },
    {
      title: "Independence Day Celebration",
      date: "2025-07-10",
      description:
        "Join us for the flag hoisting ceremony and cultural events on 15th August at 7:30 AM sharp.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-blue-100 to-teal-200 flex justify-center items-center py-10 px-4">
      <div className="backdrop-blur-lg bg-white/30 border border-white/40 shadow-xl rounded-2xl max-w-4xl w-full px-8 py-10 text-gray-900">
        <h1 className="text-4xl font-bold mb-10 text-center text-teal-700 tracking-wide">
          📢 Student Notices
        </h1>

        <div className="space-y-6">
          {notices.map((notice, index) => (
            <div
              key={index}
              className="bg-white/50 backdrop-blur-md border border-white/40 rounded-xl p-6 shadow hover:shadow-xl transition"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold text-purple-800">
                  {notice.title}
                </h2>
                <span className="text-sm text-gray-700 font-medium">
                  🗓 {notice.date}
                </span>
              </div>
              <p className="mt-2 text-gray-800">{notice.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} | Student Notice Board
        </p>
      </div>
    </div>
  );
};

export default StudentNotices;