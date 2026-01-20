package com.example.Employee.Service.Impliment;

import java.util.List;
import org.springframework.stereotype.Service;

import com.example.Employee.DTO.EmployeeRequestDTO;
import com.example.Employee.Entity.Employee;
import com.example.Employee.Exception.EmployeeNotFoundException;
import com.example.Employee.Repository.EmployeeRepository;
import com.example.Employee.Service.EmployeeService;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeServiceImpl(EmployeeRepository repo) {
        this.repo = repo;
    }

    @Override
    public Employee create(EmployeeRequestDTO dto) {
        Employee e = new Employee();
        e.setName(dto.getName());
        e.setEmail(dto.getEmail());
        e.setSalary(dto.getSalary());
        e.setAddress(dto.getAddress());
        return repo.save(e);
    }

    @Override
    public List<Employee> getAll() {
        return repo.findAll();
    }

    @Override
    public Employee getById(Long id) {
        return repo.findById(id)
            .orElseThrow(() -> new EmployeeNotFoundException("Employee not found"));
    }

    @Override
    public Employee update(Long id, EmployeeRequestDTO dto) {
        Employee e = getById(id);
        e.setName(dto.getName());
        e.setEmail(dto.getEmail());
        e.setSalary(dto.getSalary());
        e.setAddress(dto.getAddress());
        return repo.save(e);
    }

    @Override
    public void delete(Long id) {
        repo.deleteById(id);
    }
}
