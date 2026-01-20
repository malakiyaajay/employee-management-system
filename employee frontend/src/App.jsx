import React, { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import EmployeeSearch from "./components/EmployeeSearch";
import { getAllEmployees } from "./api/employeeApi";

function App() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    const res = await getAllEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management System</h2>

      <EmployeeForm
        selected={selected}
        refresh={load}
        clearSelection={() => setSelected(null)}
      />

      <EmployeeSearch />

      <EmployeeList
        employees={employees}
        selectEmployee={setSelected}
        refresh={load}
      />
    </div>
  );
}

export default App;
