import React from "react";
import { deleteEmployee } from "../api/employeeApi";

function EmployeeList({ employees, selectEmployee, refresh }) {

  const remove = async (id) => {
    await deleteEmployee(id);
    refresh();
  };

  return (
    <div>
      <h2>Employee List</h2>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Salary</th>
            <th>Area</th>
            <th>City</th>
            <th>District</th>
            <th>Pincode</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.salary}</td>
              <td>{emp.address?.area}</td>
              <td>{emp.address?.city}</td>
              <td>{emp.address?.district}</td>
              <td>{emp.address?.pincode}</td>
              <td>
                <button onClick={() => selectEmployee(emp)}>Edit</button>
                <button onClick={() => remove(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
