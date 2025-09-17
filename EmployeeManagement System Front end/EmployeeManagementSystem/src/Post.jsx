import React, { useState } from 'react'
import API_URL from './Data/API';
import Read from './Read';
import './Employee.css'
import { useNavigate } from 'react-router-dom';
const Post = () => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  // const [message, setMessage] = useState('');
  const [refresh, setRefresh] = useState(false);
  const navigate =useNavigate();

  //logout
  function handleLogOut(){
    localStorage.clear();
    navigate('/')
  }



  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      console.log("All fields are required!");
      return;
    }
    try {
      const response = await API_URL.post('/employee/addemployee', { firstName, lastName, email })
      setRefresh(prev => !prev);
      setFirstName('');
      setLastName('');
      setEmail('');
      console.log("Employee added successfully!")
      console.log(response.data);
    }
    catch (err) {
      console.log("Failed to add employee. Please try again.");

      console.log(err)
    }
  }

  return (

    <>
      <div className='page-container'>
        <div className='top-bar'>
          <button className="logout-btn" onClick={handleLogOut}>Logout</button>
        </div>

        <form className="employee-form" onSubmit={handleSubmit}>
          <label htmlFor='firstName'>Enter Your FirstName</label>
          <input type="text" name='firstName' placeholder='Enter Your FirstName' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          <label htmlFor='lastName'>Enter Your LastName</label>
          <input type="text" name='lastName' placeholder='Enter Your LastName' value={lastName} onChange={(e) => setLastName(e.target.value)} />
          <label htmlFor='email'>Enter Your Email</label>
          <input type="email" name='email' placeholder='Enter Your Email' value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type='submit'>ADD</button>
          {/* {message && <p>{message}</p>} */}
        </form>

        <div className='table-container'>
          <Read refresh={refresh} />
        </div>
      </div>
    </>
  )
}

export default Post