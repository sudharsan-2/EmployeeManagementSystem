import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './Auth'
import Post from './Post'
import Read from './Read'
import Update from './Update'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      
    <Route path='/' element={<Auth/>}/>
    <Route path='/post' element={<Post/>}/>
    <Route path='/read' element={<Read/>}/>
    <Route path='/update' element={<Update/>}/>

    </Routes>
    <ToastContainer position='top-right' autoClose={3000} />
    </BrowserRouter>
    
    </>
  )
}

export default App
