import React, { useState } from "react";
import { getEmployeeById } from "../api/employeeApi";

function EmployeeSearch() {
  const [id, setId] = useState("");
  const [emp, setEmp] = useState(null);

  const search = async () => {
    try {
      const res = await getEmployeeById(id);
      setEmp(res.data);
    } catch {
      setEmp(null);
      alert("Employee not found");
    }
  };

  return (
    <div>
      <h3>Search Employee By ID</h3>

      <input placeholder="Enter ID" value={id} onChange={(e) => setId(e.target.value)} />
      <button onClick={search}>Search</button>

      {emp && (
        <table border="1" cellPadding="6" style={{ marginTop: "10px" }}>
          <tbody>
            <tr><th>Name</th><td>{emp.name}</td></tr>
            <tr><th>Email</th><td>{emp.email}</td></tr>
            <tr><th>Salary</th><td>{emp.salary}</td></tr>
            <tr><th>Area</th><td>{emp.address?.area}</td></tr>
            <tr><th>City</th><td>{emp.address?.city}</td></tr>
            <tr><th>District</th><td>{emp.address?.district}</td></tr>
            <tr><th>Pincode</th><td>{emp.address?.pincode}</td></tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeSearch;
