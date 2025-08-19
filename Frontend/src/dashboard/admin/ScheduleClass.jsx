import React, { useState } from 'react';
import { motion } from 'framer-motion';

const departments = ['Computer', 'Electrical', 'Civil', 'Mechanical', 'IT', 'Automobile', 'E&TC'];
const years = ['FY', 'SY', 'TY'];

const sampleTimetables = {
  Computer: {
    FY: {
      Monday: {
        '9:00–10:00': 'Applied Maths',
        '10:00–11:00': 'Basic Electronics',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Computer Fundamentals',
        '1:00–3:00': 'Electronics (Practical)',
      },
      Tuesday: {
        '9:00–10:00': 'English',
        '10:00–11:00': 'Workshop Practice',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Maths',
        '1:00–3:00': 'Workshop (Practical)',
      },
      // Add rest of the week
    },
    SY: {
      Monday: {
        '9:00–10:00': 'DSA',
        '10:00–11:00': 'Java',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'DBMS',
        '1:00–3:00': 'Java (Practical)',
      },
      Tuesday: {
        '9:00–10:00': 'Web Tech',
        '10:00–11:00': 'OS',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'DBMS',
        '1:00–3:00': 'Web Tech (Practical)',
      },
    },
    TY: {
      Monday: {
        '9:00–10:00': 'IoT',
        '10:00–11:00': 'Python',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'AI',
        '1:00–3:00': 'Python (Practical)',
      },
      Tuesday: {
        '9:00–10:00': 'Project',
        '10:00–11:00': 'Machine Learning',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Cyber Security',
        '1:00–3:00': 'ML (Practical)',
      },
    },
  },

  Electrical: {
    FY: {
      Monday: {
        '9:00–10:00': 'Maths',
        '10:00–11:00': 'Electrical Basics',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Workshop',
        '1:00–3:00': 'Wiring Practice',
      },
    },
    SY: {
      Monday: {
        '9:00–10:00': 'Electrical Machines',
        '10:00–11:00': 'Measurements',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Digital Electronics',
        '1:00–3:00': 'Machines (Practical)',
      },
    },
    TY: {
      Monday: {
        '9:00–10:00': 'Power Systems',
        '10:00–11:00': 'Utilization',
        '11:00–12:00': 'Break',
        '12:00–1:00': 'Control Systems',
        '1:00–3:00': 'Control (Practical)',
      },
    },
  },

  // Repeat similar structure for Civil, Mechanical, IT, Automobile, E&TC...

};

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const timeSlots = ['9:00–10:00', '10:00–11:00', '11:00–12:00', '12:00–1:00', '1:00–3:00'];

export default function ScheduleClass() {
  const [selectedDept, setSelectedDept] = useState('Computer');
  const [selectedYear, setSelectedYear] = useState('FY');

  const timetable = sampleTimetables[selectedDept]?.[selectedYear] || {};

  return (
    <motion.div
      className="p-6 md:p-10 max-w-7xl mx-auto text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-3xl font-bold mb-6 text-blue-400 flex items-center">📅 Diploma Timetable</h1>

      {/* Select Department & Year */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="p-3 bg-slate-700 border border-gray-500 rounded-lg focus:ring focus:ring-blue-400"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="p-3 bg-slate-700 border border-gray-500 rounded-lg focus:ring focus:ring-blue-400"
        >
          {years.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {/* Timetable */}
      <div className="overflow-auto rounded-2xl shadow-lg border border-gray-600 bg-slate-800">
        <table className="min-w-full text-sm text-white border-collapse">
          <thead>
            <tr className="bg-slate-700 text-blue-300">
              <th className="px-4 py-3 text-left">Time / Day</th>
              {days.map((day) => (
                <th key={day} className="px-4 py-3 text-left">{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((slot) => (
              <tr key={slot} className="border-t border-slate-700">
                <td className="px-4 py-3 font-semibold text-blue-300">{slot}</td>
                {days.map((day) => (
                  <td key={day + slot} className="px-4 py-3">
                    {timetable[day]?.[slot] || '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Future Edit Button */}
      <div className="mt-6">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow transition">
          ✏ Edit Timetable (Coming Soon)
        </button>
      </div>
    </motion.div>
  );
}