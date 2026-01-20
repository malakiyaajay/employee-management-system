package com.example.Employee.Service;

import java.util.List;
import com.example.Employee.DTO.EmployeeRequestDTO;
import com.example.Employee.Entity.Employee;

public interface EmployeeService {

    Employee create(EmployeeRequestDTO dto);
    List<Employee> getAll();
    Employee getById(Long id);
    Employee update(Long id, EmployeeRequestDTO dto);
    void delete(Long id);
}
