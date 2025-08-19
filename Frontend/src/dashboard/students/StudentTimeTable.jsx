
import React, { useState } from "react";

const timetableData = {
  FY: {
    semester: "Semester: Even Term (2024-25)",
    timetable: [
      {
        day: "Monday",
        slots: [
          "ENG - Prof. Shinde P.J.",
          "Linux Practical - Prof. Rajwade V.V",
          "Recess",
          "Math - Prof. khatake R.D. ",
          "PHY - Prof. Jagatap R.G.",
        ],
      },
      {
        day: "Tuesday",
        slots: [
          "PHY - Prof. Jagatap R.G.",
          "PHY Practical - Prof. Jagatap R.G.",
          "Recess",
          "ENG - Prof. Shinde P.J.",
          "MATH - Prof. khatake R.D.",
        ],
      },
      {
        day: "Wednesday",
        slots: [
          "ENG - Prof. Shinde P.J",
          "CHEM Practical - Prof. Dhapate S.J.",
          "Recess",
          "PHY - Prof. Jagatap R.G.",
          "MATH - Prof. khatake R.D.",
        ],
      },
      {
        day: "Thursday",
        slots: [
          "MATH - Prof. khatake R.D.",
          "PHY Practical - Prof. Jagatap R.G.",
          "Recess",
          "ENG - Prof. Shinde P.J.",
          "PHY - Prof. Jagatap R.G.",
        ],
      },
      {
        day: "Friday",
        slots: [
          "PHY - Prof. Jagatap R.G.",
          "ENG Practical - Prof. Shinde P.J.",
          "Recess",
          "MATH - Prof. khatake R.D.",
          "ENG - Prof. Shinde P.J.",
        ],
      },
      {
        day: "Saturday",
        slots: [
          "Yoga &Meditation - Prof. Wagh S.T.",
        
          
        ],
      },
    ],
    facultyList: [
      { subject: "ENG", faculty: "Prof. Shinde P.J" },
      { subject: "MATH", faculty: "Prof. khatake R.D" },
      { subject: "PHY", faculty: "Prof. Jagatap R.G" },
      { subject: "Yoga & Meditation", faculty: "Prof. Wagh S.T." }
    ],
  },
  SY: {
    semester: "Semester: Even Term (2024-25)",
    timetable: [
      {
        day: "Monday",
        slots: [
          "DS - Prof. Pharande V.D.",
          "DS Practical - Prof. Pharande V.D.",
          "Recess",
          "DBMS - Prof. Bhosale S.S.",
          "OOP - Prof. Thorat J.B.",
        ],
      },
      {
        day: "Tuesday",
        slots: [
          "OOP - Prof.  Thorat J.B.",
          "OOP Practical - Prof.Thorat J.B. ",
          
          "Recess",
          "DBMS - Prof.  Bhosale S.S.",
          "DS - Prof. Pharande V.D.",
        ],
      },
      {
        day: "Wednesday",
        slots: [
          "DTE - Prof. Raut D.A",
          "DBMS Practical - Bhosale S.S.",
          "Recess",
          "OOP - Prof. Thorat J.B.",
          "DS - Prof. Pharande V.D.",
        ],
      },
      {
        day: "Thursday",
        slots: [
          "DS - Prof.  Pharande V.D.",
          "DS Practical - Prof.  Pharande V.D.",
          "Recess",
          "DBMS - Prof. Bhosale S.S.",
          "OOP - Prof. Thorat J.B.",
        ],
      },
      {
        day: "Friday",
        slots: [
          "OOP - Prof. Thorat J.B.",
          "DTE - Prof. Raut D.A",
          "Recess",
          "DBMS - Prof. Bhosale S.S",
          "DS - Prof.  Pharande V.D.",
        ],
      },
      {
        day: "Saturday",
        slots: [
          "CGR - Prof. Gawade S.P.",
          "DTE - Prof. Raut D.A.",
          "Recess",
          "DBMS - Prof. Bhosale S.S.",
          "DS - prof. Pharande V.D.",
        ],
      },
    ],
    facultyList: [
      { subject: "DS", faculty: "Prof.  Pharande V.D." },
      { subject: "DBMS", faculty: "Prof. Bhosale S.S." },
      { subject: "OOP", faculty: "Prof. Thorat J.B." },
      { subject: "DTE", faculty: "Prof. Raut D.A" },
      { subject: "CGR", faculty: "Prof. Gawade S.P" },

    ],
  },
  TY: {
    semester: "Semester: Even Term (2024-25)",
    timetable: [
      {
        day: "Monday",
        slots: [
          "OSY - Prof. Gawade S.P.",
          "OSY Practical - Prof. Gawade S.P.",
          "Recess",
          "STE - Prof. Kambale P.D.",
          "ACN - Prof. Kadam R.C.",
        ],
      },
      {
        day: "Tuesday",
        slots: [
          "OSY - Prof. Gawade S.P.",
          "EDS Practical - Prof. Wagh S.S.",
          "Recess",
          "STE - Prof. Kamble P.D.",
          "ACN - Prof.  Kadam R.C",
        ],
      },
      {
        day: "Wednesday",
        slots: [
         "STE - Prof. Kamble P.D.",
          "ACN - Prof.  Kadam R.C",
          "Recess",
         "OSY - Prof. Gawade S.P.",
          "EDS Practical - Prof. Wagh S.S.",
        ],
      },
      {
        day: "Thursday",
        slots: [
          "OSY - Prof. Gawade S.P.",
          "ACN Practical - Prof.  Kadam R.C.",
          "Recess",
          "EDS - Prof. Wagh S.S.",
          "OSY Practical- Prof. Gawade S,P.",
        ],
      },
      {
        day: "Friday",
        slots: [
         "OSY - Prof. Gawade S.P.",
          "OSY Practical - Prof. Gawade S.P.",
          "Recess",
          "STE - Prof. Kambale P.D.",
          "ACN - Prof. Kadam R.C.",
        ],
      },
      {
        day: "Saturday",
        slots: [
          
          "Project Work",
          
        ],
      },
    ],
    facultyList: [
      { subject: "OSY", faculty: "Prof. Gawade S.P." },
      { subject: "STE", faculty: "Prof. Kambale P.D." },
      { subject: "ACN", faculty: "Prof. Kadam R.C" },
      { subject: "EDS", faculty: "Prof. Wagh S.S" },
      { subject: "Project Work" }
    
    ],
  },
};



const periods = [
  "10:15 - 11:15",
  "11:15 - 1:15 (Practical)",
  "Recess",
  "1:45 - 2:45",
  "2:45 - 3:45",
];

const StudentTimeTable = () => {
  const [selectedYear, setSelectedYear] = useState("FY");
  const { semester, timetable, facultyList } = timetableData[selectedYear];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-blue-100 to-teal-200 text-gray-900 py-10 px-4">
      <div className="max-w-7xl mx-auto bg-white/40 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/30">
        <div className="flex flex-col md:flex-row md:justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold">📅 Student Timetable</h1>
          <div className="flex gap-4">
            {Object.keys(timetableData).map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-full font-semibold transition shadow-md ${
                  selectedYear === year
                    ? "bg-white/90 text-gray-900"
                    : "bg-white/60 hover:bg-white/80 text-gray-700"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm mb-6">{semester}</p>

        <div className="overflow-x-auto">
          <table className="w-full border border-white/30 rounded-lg overflow-hidden shadow-sm">
            <thead className="bg-white/60 text-gray-900">
              <tr>
                <th className="px-4 py-3 border border-white/30 text-left">Day</th>
                {periods.map((period, idx) => (
                  <th key={idx} className="px-4 py-3 border border-white/30 text-center">
                    {period}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timetable.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/30 transition">
                  <td className="px-4 py-2 border border-white/30 font-medium">{row.day}</td>
                  {row.slots.map((slot, index) => (
                    <td
                      key={index}
                      className={`px-3 py-2 border border-white/30 text-sm text-center ${
                        slot === "Recess"
                          ? "bg-yellow-200 text-black font-bold"
                          : "text-gray-800"
                      }`}
                    >
                      {slot}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">📘 Subject-wise Faculty List</h2>
          <table className="w-full border border-white/30 text-sm">
            <thead className="bg-white/60 text-gray-900">
              <tr>
                <th className="px-4 py-2 border border-white/30 text-left">Subject</th>
                <th className="px-4 py-2 border border-white/30 text-left">Faculty Name</th>
              </tr>
            </thead>
            <tbody>
              {facultyList.map((entry, index) => (
                <tr key={index} className="hover:bg-white/30 transition">
                  <td className="px-4 py-2 border border-white/30">{entry.subject}</td>
                  <td className="px-4 py-2 border border-white/30">{entry.faculty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentTimeTable;



