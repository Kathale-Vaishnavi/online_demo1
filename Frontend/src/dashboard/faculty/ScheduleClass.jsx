import React, { useState } from "react";
import { CalendarDays, Clock, BookOpen, Users, Info } from "lucide-react";

const ScheduleClass = () => {
  const [formData, setFormData] = useState({
    subject: "",
    date: "",
    time: "",
    class: "",
    type: "Offline",
    room: "",
    description: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSchedule = (e) => {
    e.preventDefault();
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setFormData({
        subject: "",
        date: "",
        time: "",
        class: "",
        type: "Offline",
        room: "",
        description: "",
      });
    }, 3000);
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 text-white flex justify-center">
      <div className="w-full max-w-2xl bg-[#1e293b] rounded-xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-purple-400 mb-6 text-center">
          <BookOpen className="inline mr-2 mb-1" />
          Schedule a Class
        </h2>

        {success && (
          <div className="bg-green-600 text-white text-center py-2 rounded mb-4 font-semibold shadow">
            ✅ Class scheduled successfully!
          </div>
        )}

        <form onSubmit={handleSchedule} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="e.g., Physics"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block mb-1 font-medium">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
              />
            </div>

            <div className="flex-1">
              <label className="block mb-1 font-medium">Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 font-medium">Class</label>
            <input
              type="text"
              name="class"
              value={formData.class}
              onChange={handleChange}
              required
              placeholder="e.g., 9-B"
              className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block mb-1 font-medium">Class Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
              >
                <option value="Offline">Offline</option>
                <option value="Online">Online</option>
              </select>
            </div>

            {formData.type === "Offline" && (
              <div className="flex-1">
                <label className="block mb-1 font-medium">Room No.</label>
                <input
                  type="text"
                  name="room"
                  value={formData.room}
                  onChange={handleChange}
                  placeholder="e.g., 102"
                  className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter class details..."
              rows={3}
              className="w-full px-4 py-2 rounded bg-gray-800 text-white border border-purple-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded text-white font-bold shadow-md transition-all"
          >
            Schedule Class
          </button>
        </form>
      </div>
    </div>
  );
};

export default ScheduleClass;


