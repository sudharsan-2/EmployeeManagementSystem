package com.example.EmployeeManagementSystem.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.EmployeeManagementSystem.Entity.Employee;
import com.example.EmployeeManagementSystem.Entity.User;
import com.example.EmployeeManagementSystem.Repository.EmployeeRepository;
import com.example.EmployeeManagementSystem.Repository.UserRepository;

@Service
public class EmployeeService {

	@Autowired
	private EmployeeRepository employeeRepository;
	@Autowired
	private UserRepository userRepository;

	//Add Employee
	public Employee addEmployee(Employee employee) {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		 User user=userRepository.findByEmail(email).orElse(null);
	//we can set inside employee in the User
		 employee.setUser(user);
		 //user get Employee and add the Employee
		 user.getEmployees().add(employee);
		return employeeRepository.save(employee);
	}

	//update
	public Employee updateEmployee(int id, Employee newemployee) {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user=userRepository.findByEmail(email).orElse(null);
		Employee employee=employeeRepository.findById(id).orElse(null);
		employee.setEmail(newemployee.getEmail());
		employee.setFirstName(newemployee.getFirstName());
		employee.setLastName(newemployee.getLastName());
		return employeeRepository.save(employee);
	}

	//fetchAll
	public List<Employee> fetchAll() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user=userRepository.findByEmail(email).orElse(null);
		return user.getEmployees();
	}

	public void delete(int id) {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		User user=userRepository.findByEmail(email).orElse(null);
		Employee employee=employeeRepository.findById(id).orElse(null);
		user.getEmployees().remove(employee);
		employee.setUser(null);
		employeeRepository.delete(employee);
		
	}
	
}
