package com.example.EmployeeManagementSystem.Controller;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
//import org.springframework.security.core.userdetails.User;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.EmployeeManagementSystem.Entity.*;
//import com.example.EmployeeManagementSystem.Entity.User ;
import com.example.EmployeeManagementSystem.Repository.UserRepository;
import com.example.EmployeeManagementSystem.Service.UserService;
import com.example.EmployeeManagementSystem.Util.JwtUtil;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/auth")
public class AuthController {
	
	private final UserService userService;
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtUtil jwtUtil;
	
	@Autowired
	public AuthController(UserService userService, UserRepository userRepository, PasswordEncoder passwordEncoder,
			JwtUtil jwtUtil) {
		super();
		this.userService = userService;
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtUtil = jwtUtil;
	}
	@PostMapping("/register")
	public ResponseEntity<String> registerUser(@RequestBody Map<String,String>body){
		
		String username=body.get("username");
		String email=body.get("email");
		String password=body.get("password");
		
		if(userRepository.findByEmail(email).isPresent()) {
			return new ResponseEntity<>("Email already Exists",HttpStatus.CONFLICT);
		}
		User user=User.builder()
		.username(username)
		.email(email)
		.password(passwordEncoder.encode(password)) //to encode the password
		.build();
		userService.createUser(user);
		return new ResponseEntity<>("Successfully Register",HttpStatus.CREATED);
	}
	@PostMapping("/login")
	
	public ResponseEntity<?> loginUser(@RequestBody Map<String,String>body){
		String email=body.get("email");
		String password=body.get("password");
		
		Optional<User> userOptional=userRepository.findByEmail(email);
		
		if(userOptional.isEmpty()) {
			return new ResponseEntity<>("User Not Found",HttpStatus.NOT_FOUND);
		}
		
	 
	User user=userOptional.get(); 	
		if (!passwordEncoder.matches(password, user.getPassword())) {
		    return new ResponseEntity<>("Invalid Credentials", HttpStatus.UNAUTHORIZED);
		}
		
		String token=jwtUtil.generateTokens(email);
		return ResponseEntity.ok(Map.of
				("token",token,
				"username",user.getUsername()
				));
	}
	
	

}
