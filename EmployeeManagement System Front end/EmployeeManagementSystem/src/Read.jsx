import React, { useEffect, useState } from 'react'
import API_URL from './Data/API';
import { useNavigate } from 'react-router-dom';
import './Employee.css'

const Read = ({ refresh }) => {

  const [fetchData, setFetchData] = useState([]);
  const navigate=useNavigate();
  //update
  const handleUpdate=async(item)=>{
    localStorage.setItem('id',item.id);
    localStorage.setItem('firstName',item.firstName);
    localStorage.setItem('lastName',item.lastName);
    localStorage.setItem('email',item.email);

    navigate('/update')
  }

  //Delete
  const handleDelete=async(id)=>{
    try{
    const response=await API_URL.delete(`/employee/delete/${id}`)
    setFetchData(prev=>prev.filter((item)=>item.id!==id));
    console.log(response.data)
  }
  catch(err){console.log(err)}
  }

  //FetchAllData
  const FetchAllData = async () => {
    try {
      const response = await API_URL.get('/employee/getAll')
      setFetchData(response.data);
    }
    catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    FetchAllData();
  }, [refresh])


  return (
 
   <div className='employee-table-container'>
    <table className="employee-table">
      <thead >
        <tr>
          <th>Employee FirstName</th>
          <th>Employee LastName</th>
          <th>Employee Email</th>
          <th>Update</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {fetchData.map((item) => (
          <tr key={item.id}>
            <td>{item.firstName}</td>
            <td>{item.lastName}</td>
            <td>{item.email}</td>
            <td><button className="btn-update" onClick={() => handleUpdate(item)}>Update</button></td>
            <td><button className="btn-delete" onClick={() => handleDelete(item.id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  )
}

export default Read