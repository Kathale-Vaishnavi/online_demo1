import React, { useState } from "react";

const ManageTeachers = () => {
  const teacherData = {
    "Computer Science": [
      { id: 1, name: "Prof. A. Deshmukh", email: "deshmukh@cs.com", mobileno: "9876543210" },
      { id: 2, name: "Prof. B. Pawar", email: "pawar@cs.com", mobileno: "9123456789" },
      { id: 3, name: "Prof. C. Shinde", email: "shinde@cs.com", mobileno: "9988776655" },
      { id: 4, name: "Prof. D. Patil", email: "patil@cs.com", mobileno: "9876512345" },
      { id: 5, name: "Prof. E. Khot", email: "khot@cs.com", mobileno: "9512345678" },
    ],
    
  "Information Technology": [
    { id: 1, name: "Prof. F. Joshi", email: "joshi@it.com", mobileno: "9001122334" },
    { id: 2, name: "Prof. G. Kulkarni", email: "kulkarni@it.com", mobileno: "9011223344" },
    { id: 3, name: "Prof. H. Phadke", email: "phadke@it.com", mobileno: "9022334455" },
    { id: 4, name: "Prof. I. Wagh", email: "wagh@it.com", mobileno: "9033445566" },
    { id: 5, name: "Prof. J. More", email: "more@it.com", mobileno: "9044556677" },
  ],
  "Electronics": [
    { id: 1, name: "Prof. K. Rane", email: "rane@entc.com", mobileno: "9055667788" },
    { id: 2, name: "Prof. L. Jadhav", email: "jadhav@entc.com", mobileno: "9066778899" },
    { id: 3, name: "Prof. M. Kale", email: "kale@entc.com", mobileno: "9077889900" },
    { id: 4, name: "Prof. N. Shah", email: "shah@entc.com", mobileno: "9088990011" },
    { id: 5, name: "Prof. O. Bhosale", email: "bhosale@entc.com", mobileno: "9099001122" },
  ],
  "Mechanical": [
    { id: 1, name: "Prof. P. Patil", email: "ppatil@mech.com", mobileno: "9100112233" },
    { id: 2, name: "Prof. Q. Salunkhe", email: "salunkhe@mech.com", mobileno: "9111223344" },
    { id: 3, name: "Prof. R. Pawar", email: "rpawar@mech.com", mobileno: "9122334455" },
    { id: 4, name: "Prof. S. Tambe", email: "tambe@mech.com", mobileno: "9133445566" },
    { id: 5, name: "Prof. T. Sawant", email: "sawant@mech.com", mobileno: "9144556677" },
  ],
  "Civil": [
    { id: 1, name: "Prof. U. Gaikwad", email: "gaikwad@civil.com", mobileno: "9155667788" },
    { id: 2, name: "Prof. V. Kadam", email: "kadam@civil.com", mobileno: "9166778899" },
    { id: 3, name: "Prof. W. Pawar", email: "wpawar@civil.com", mobileno: "9177889900" },
    { id: 4, name: "Prof. X. Shinde", email: "xshinde@civil.com", mobileno: "9188990011" },
    { id: 5, name: "Prof. Y. More", email: "ymore@civil.com", mobileno: "9199001122" },
  ],
  "Electrical": [
    { id: 1, name: "Prof. Z. Koli", email: "koli@elec.com", mobileno: "9200112233" },
    { id: 2, name: "Prof. A1. Naik", email: "naik@elec.com", mobileno: "9211223344" },
    { id: 3, name: "Prof. B1. Shirsat", email: "shirsat@elec.com", mobileno: "9222334455" },
    { id: 4, name: "Prof. C1. Ghadge", email: "ghadge@elec.com", mobileno: "9233445566" },
    { id: 5, name: "Prof. D1. Lonkar", email: "lonkar@elec.com", mobileno: "9244556677" },
  ],
  "Artificial Intelligence": [
    { id: 1, name: "Prof. E1. Chavan", email: "chavan@ai.com", mobileno: "9255667788" },
    { id: 2, name: "Prof. F1. Ingle", email: "ingle@ai.com", mobileno: "9266778899" },
    { id: 3, name: "Prof. G1. Patil", email: "gpatil@ai.com", mobileno: "9277889900" },
    { id: 4, name: "Prof. H1. Sawant", email: "hsawant@ai.com", mobileno: "9288990011" },
    { id: 5, name: "Prof. I1. Jagtap", email: "jagtap@ai.com", mobileno: "9299001122" },
  ],
};

  

  const [selectedDept, setSelectedDept] = useState("Computer Science");
  const [showForm, setShowForm] = useState(false);

  const handleDeptClick = (dept) => {
    setSelectedDept(dept);
    setShowForm(false); // department select kelela tar form hide kara
  };

  const handleAddClick = () => {
    setShowForm(!showForm);
  };

  const teachers = teacherData[selectedDept];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Teachers</h1>
        <button
          onClick={handleAddClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
        >
          {showForm ? "Close" : "Add"}
        </button>
      </div>

      {/* Departments */}
      <div className="flex flex-wrap gap-3 mb-6">
        {Object.keys(teacherData).map((dept) => (
          <button
            key={dept}
            onClick={() => handleDeptClick(dept)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedDept === dept
                ? "bg-green-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Registration Form */}
      {showForm && (
        <div className="bg-white text-black p-6 rounded-xl shadow-lg mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Teacher</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name" className="p-2 border rounded" />
            <input type="email" placeholder="Email" className="p-2 border rounded" />
            <input type="text" placeholder="Mobile Number" className="p-2 border rounded" />
            <select className="p-2 border rounded">
              {Object.keys(teacherData).map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <input type="password" placeholder="Password" className="p-2 border rounded" />
            <input type="password" placeholder="Confirm Password" className="p-2 border rounded" />
            <div className="col-span-2 text-right">
              <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
                Register
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Teacher Table */}
      <div className="bg-white text-black rounded-xl overflow-hidden shadow-lg">
        <table className="min-w-full">
          <thead className="bg-gray-200 text-sm uppercase">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Mobile</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{teacher.name}</td>
                <td className="p-3">{teacher.email}</td>
                <td className="p-3">{teacher.mobileno}</td>
                <td className="p-3">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageTeachers;