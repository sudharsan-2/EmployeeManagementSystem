import React, { useState } from 'react'
import API_URL from './Data/API';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
  const [username, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassWord] = useState('');
  const navigate =useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    //validation
    if (!username || !email || !password) {
      toast.error('All fields are required.');
      return;
    }

    //email check validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    try {
      const response = await API_URL.post('/auth/register', { username, password, email })
      setEmail('');
      setPassWord('');
      setUserName('')
      toast.success('Registration successful!');
      console.log(response.data)
      navigate('/')
    }
    catch (err) {
      toast.error('Registration failed. Please try again.');
      console.log(err)
    }


  }

  return (

    <form onSubmit={handleSubmit}>
      <label htmlFor="username">Enter Your Name</label>
      <input type="text" name="username" placeholder='Enter Your Name' value={username} onChange={(e) => setUserName(e.target.value)} />
      <label htmlFor="email">Enter Your Email</label>
      <input type="text" name="email" placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="password">Enter Your Password</label>
      <input type="password" name="password" placeholder='Enter Your Password' value={password} onChange={(e) => setPassWord(e.target.value)} />
      <div className="checkbox-container">
        <input type="checkbox" id="terms" required />
        <label htmlFor="terms">I Agree Terms & Conditions</label>
      </div>

      <button type='submit'>SignUp</button>


    </form>

  )
}

export default Register