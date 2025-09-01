// src/UserTable.jsx
import React from 'react';

function UserTable() {
  const users = [
    { id: 1, name: 'Surya', age: 24 },
    { id: 2, name: 'Priya', age: 28 },
    { id: 3, name: 'Karthik', age: 31 },
    { id: 4, name: 'Meena', age: 22 },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">User Table</h1>
      <table className="table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Age</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <React.Fragment key={user.id}>
              <tr>
                <td className="border border-gray-300 px-4 py-2">{user.name}</td>
                <td className="border border-gray-300 px-4 py-2">{user.age}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
