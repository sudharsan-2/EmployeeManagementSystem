import React, { useEffect, useState } from 'react'
import API_URL from './Data/API';
import { useNavigate } from 'react-router-dom';
import './Employee.css'

const Update = () => {

  const [id, setId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setId(localStorage.getItem('id'));
    setFirstName(localStorage.getItem('firstName'));
    setLastName(localStorage.getItem('lastName'));
    setEmail(localStorage.getItem('email'));
  }, [])


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      alert("All fields are required!");
      return;
    }
    try {
      const response = await API_URL.put(`/employee/update/${id}`, { firstName, lastName, email });
      console.log(response.data)
      navigate('/post')
    }
    catch (err) { console.log(err) }
  } 

  return (
    <div className='page-container'>
    <form className='employee-form' onSubmit={handleSubmit} >

      <label htmlFor='firstName'>Update Your FirstName</label>
      <input type="text" name='firstName' placeholder='Enter Your FirstName' value={firstName} onChange={(e) => setFirstName(e.target.value)} />

      <label htmlFor='lastName'>Update Your LastName</label>
      <input type="text" name='lastName' placeholder='Enter Your LastName' value={lastName} onChange={(e) => setLastName(e.target.value)} />
      <label htmlFor='email'>Update Your Email</label>
      <input type="email" name='email' placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type='submit'>Update</button>

    </form>
    </div>
  )
}

export default Update