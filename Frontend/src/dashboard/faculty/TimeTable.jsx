import React from "react";

const timetableData = [
  {
    day: "Monday",
    periods: ["Math", "Science", "English", "Break", "History", "PE"],
  },
  {
    day: "Tuesday",
    periods: ["English", "Computer", "Math", "Break", "Art", "Science"],
  },
  {
    day: "Wednesday",
    periods: ["Science", "Math", "History", "Break", "Computer", "Library"],
  },
  {
    day: "Thursday",
    periods: ["Math", "Art", "English", "Break", "Science", "PE"],
  },
  {
    day: "Friday",
    periods: ["Computer", "Science", "English", "Break", "Math", "Activity"],
  },
];

const periodColors = {
  Math: "bg-purple-500",
  Science: "bg-green-500",
  English: "bg-blue-500",
  History: "bg-red-500",
  PE: "bg-yellow-500 text-black",
  Art: "bg-pink-500",
  Computer: "bg-indigo-500",
  Library: "bg-teal-500",
  Activity: "bg-orange-500",
  Break: "bg-gray-400 text-black font-bold",
};

const TimeTable = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 p-6 text-white">
      <h2 className="text-3xl font-bold text-center mb-8 text-indigo-300">
        Weekly Timetable
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center rounded-lg shadow-lg overflow-hidden">
          <thead>
            <tr className="bg-indigo-700 text-white">
              <th className="py-3 px-4 border">Day</th>
              {[1, 2, 3, 4, 5, 6].map((p) => (
                <th key={p} className="py-3 px-4 border">
                  Period {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetableData.map((row) => (
              <tr key={row.day} className="hover:bg-[#2e2e50] transition">
                <td className="py-3 px-4 border font-semibold text-indigo-200">
                  {row.day}
                </td>
                {row.periods.map((subject, index) => (
                  <td
                    key={index}
                    className={`py-3 px-4 border ${
                      periodColors[subject] || "bg-gray-700"
                    } rounded`}
                  >
                    {subject}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-300 mt-6 text-center italic">
        * Hover over rows for better focus. In future, subjects can be clickable to show lesson details or resources.
      </p>
    </div>
  );
};

export default TimeTable;