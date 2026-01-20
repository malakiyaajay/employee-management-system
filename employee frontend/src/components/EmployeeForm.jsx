import { useEffect, useState } from "react";
import { addEmployee, updateEmployee } from "../api/employeeApi";
import { Paper, TextField, Button, Typography, Grid } from "@mui/material";
import { toast } from "react-toastify";

const emptyEmployee = {
  name: "",
  email: "",
  salary: "",
  address: {
    area: "",
    city: "",
    district: "",
    pincode: ""
  }
};

const EmployeeForm = ({ selected, refresh, clearSelection }) => {
  const [employee, setEmployee] = useState(emptyEmployee);

  useEffect(() => {
    if (selected) setEmployee(selected);
  }, [selected]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setEmployee({
        ...employee,
        address: { ...employee.address, [key]: value }
      });
    } else {
      setEmployee({ ...employee, [name]: value });
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (employee.id) {
        await updateEmployee(employee.id, employee);
        toast.success("Employee updated successfully");
      } else {
        await addEmployee(employee);
        toast.success("Employee added successfully");
      }
      refresh();
      clearSelection();
      setEmployee(emptyEmployee);
    } catch (err) {
      toast.error("Backend error – data not saved");
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6">
        {employee.id ? "Update Employee" : "Add Employee"}
      </Typography>

      <form onSubmit={submit}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField label="Name" name="name" fullWidth
              value={employee.name} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="Email" name="email" fullWidth
              value={employee.email} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="Salary" name="salary" type="number" fullWidth
              value={employee.salary} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="Area" name="address.area" fullWidth
              value={employee.address.area} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="City" name="address.city" fullWidth
              value={employee.address.city} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="District" name="address.district" fullWidth
              value={employee.address.district} onChange={handleChange} required />
          </Grid>

          <Grid item xs={6}>
            <TextField label="Pincode" name="address.pincode" fullWidth
              value={employee.address.pincode} onChange={handleChange} required />
          </Grid>
        </Grid>

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          {employee.id ? "Update" : "Save"}
        </Button>
      </form>
    </Paper>
  );
};

export default EmployeeForm;
