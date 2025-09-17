package com.example.EmployeeManagementSystem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.EmployeeManagementSystem.Entity.Employee;
import com.example.EmployeeManagementSystem.Entity.User;
import com.example.EmployeeManagementSystem.Service.EmployeeService;

@RestController
@CrossOrigin(origins ="http://localhost:5173")
@RequestMapping("/employee")
public class EmployeeController {
	
	@Autowired
	private EmployeeService employeeService;

	@PostMapping("/addemployee")
	public Employee addEmployee(@RequestBody Employee employee) {
		return employeeService.addEmployee(employee);
	}
	@PutMapping("/update/{id}")
	public Employee updateEmployee(@PathVariable int id,@RequestBody Employee employee) {
		return employeeService.updateEmployee(id,employee);
	}
	@GetMapping("/getAll")
	public List<Employee> fetchAll(){
		return employeeService.fetchAll();
	}
	@DeleteMapping("/delete/{id}")
	public String deleteEmployee(@PathVariable int id) {
		employeeService.delete(id);
		return "Employee Data Deleted";
	}
}
