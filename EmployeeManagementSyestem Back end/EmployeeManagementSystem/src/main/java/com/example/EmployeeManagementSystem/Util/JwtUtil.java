package com.example.EmployeeManagementSystem.Util;

//import java.awt.RenderingHints.Key;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

	private final String SECRET="abcdefghijklmnopqrstuvwxyzABCDEFJHIJKLMNOPQ";
	private final long EXPIRATION=1000*60*60;
	
	private final Key secretKey=(Key) Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));
	
	//GenerateTokens
	public String generateTokens(String email) {
		return Jwts.builder()
				.setSubject(email)
				.setIssuedAt(new Date(System.currentTimeMillis()))
				.setExpiration(new Date(System.currentTimeMillis()+EXPIRATION))
				.signWith(secretKey, SignatureAlgorithm.HS256)
				.compact();
	}
	//extractEmail claims
	public String extractEmail(String token) {
		return Jwts.parserBuilder()
				.setSigningKey(secretKey)
				.build()
				.parseClaimsJws(token)
				.getBody()
				.getSubject();
	}
	public boolean validateJwtToken(String token) {
		try {
		extractEmail(token);
		return true;
		
		}
		catch (JwtException exception) {
			return false;
		}
	}
}
