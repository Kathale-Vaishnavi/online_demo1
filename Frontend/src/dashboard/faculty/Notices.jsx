// src/dashboard/faculty/Notices.jsx
import React, { useState } from "react";
import { Bell, PlusCircle, Search, XCircle } from "lucide-react";

const initialNotices = [
  {
    id: 1,
    title: "Exam Postponed",
    date: "2025-07-20",
    description: "CS101 exam is postponed to next week.",
  },
  {
    id: 2,
    title: "Assignment Reminder",
    date: "2025-07-22",
    description: "Submit Data Structures assignment by Friday.",
  },
  {
    id: 3,
    title: "Guest Lecture",
    date: "2025-07-25",
    description: "Guest lecture by Prof. Sharma at 11 AM in Hall 2.",
  },
];

const Notices = () => {
  const [notices, setNotices] = useState(initialNotices);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newNotice, setNewNotice] = useState({
    title: "",
    date: "",
    description: "",
  });

  const filteredNotices = notices.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddNotice = () => {
    if (!newNotice.title || !newNotice.date || !newNotice.description) {
      alert("Please fill in all fields.");
      return;
    }

    const newEntry = {
      id: Date.now(),
      ...newNotice,
    };

    setNotices([newEntry, ...notices]);
    setNewNotice({ title: "", date: "", description: "" });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 p-6 text-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <Bell className="text-yellow-400" size={28} />
          <h2 className="text-3xl font-bold text-purple-200">Faculty Notices</h2>
        </div>

        {/* Search Bar */}
        <div className="mb-6 flex items-center bg-[#2a2f4a] rounded-md overflow-hidden shadow-lg">
          <span className="px-3 text-purple-400">
            <Search size={20} />
          </span>
          <input
            type="text"
            placeholder="Search by title or description..."
            className="w-full p-2 bg-transparent text-white focus:outline-none placeholder-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Notices List */}
        <div className="space-y-5">
          {filteredNotices.length > 0 ? (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="bg-[#1f2937] rounded-lg p-5 shadow-xl transition-all hover:scale-[1.01] hover:shadow-2xl"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xl font-semibold text-purple-300">
                    {notice.title}
                  </h3>
                  <span className="text-sm text-gray-400">{notice.date}</span>
                </div>
                <p className="text-gray-300">{notice.description}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center">No matching notices found.</p>
          )}
        </div>

        {/* Add Notice Button */}
        <div className="mt-10">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-purple-700 hover:bg-purple-800 rounded-xl shadow-md transition-all"
            onClick={() => setShowModal(true)}
          >
            <PlusCircle size={18} />
            Add New Notice
          </button>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-[#1e293b] rounded-lg p-6 w-full max-w-lg shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-purple-200">Add New Notice</h3>
                <button onClick={() => setShowModal(false)}>
                  <XCircle className="text-gray-400 hover:text-red-500" size={24} />
                </button>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  className="w-full p-2 rounded bg-[#334155] text-white focus:outline-none"
                  value={newNotice.title}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, title: e.target.value })
                  }
                />
                <input
                  type="date"
                  className="w-full p-2 rounded bg-[#334155] text-white focus:outline-none"
                  value={newNotice.date}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, date: e.target.value })
                  }
                />
                <textarea
                  placeholder="Description"
                  className="w-full p-2 rounded bg-[#334155] text-white focus:outline-none"
                  rows={4}
                  value={newNotice.description}
                  onChange={(e) =>
                    setNewNotice({ ...newNotice, description: e.target.value })
                  }
                />
                <button
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-all font-semibold"
                  onClick={handleAddNotice}
                >
                  Submit Notice
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notices;