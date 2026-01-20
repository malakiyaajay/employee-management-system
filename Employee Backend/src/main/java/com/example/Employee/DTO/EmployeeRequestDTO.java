package com.example.Employee.DTO;

import com.example.Employee.Entity.Address;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

public class EmployeeRequestDTO {

    @NotBlank(message = "Name is required")
    @Size(min = 5, message = "Name must be at least 5 characters")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @Positive(message = "Salary must be greater than 0")
    private Double salary;

    @Valid
    @NotNull(message = "Address is required")
    private Address address;

    // getters and setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }

    public Address getAddress() { return address; }
    public void setAddress(@Valid Address address) { this.address = address; }
}
