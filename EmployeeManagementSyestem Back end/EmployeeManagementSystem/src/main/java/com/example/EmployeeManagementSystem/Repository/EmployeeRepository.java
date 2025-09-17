package com.example.EmployeeManagementSystem.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.EmployeeManagementSystem.Entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Integer>{

}
