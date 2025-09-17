import React, { useState } from 'react'
import API_URL from './Data/API';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassWord] = useState('');
  const navigate=useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!email||!password){
      toast.error("Email ANd PassWord is Required");
      return;
    }
    
    try {
      const response = await API_URL.post("/auth/login", { email, password })
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);
      setEmail('');
      setPassWord('');
      toast.success("LogIn Successfully")
      navigate('/post')
    }
    catch (err) {
      console.log(err)
      toast.error('Login Failed');
    }
  }
  return (

    <form onSubmit={handleSubmit}>

      <label htmlFor="email">Enter Your Email</label>
      <input type="text" name="email"  placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="password">Enter Your Password</label>
      <input type="password" name="password" placeholder='Enter Your Password' value={password} onChange={(e) => setPassWord(e.target.value)} />
      <div className="checkbox-container">
        <input type="checkbox" id="terms" required />
        <label htmlFor="terms">I Agree Terms & Conditions</label>
      </div>

      <button type='submit'>LogIn</button>

    </form>
  )
}

export default Login