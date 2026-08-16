import React, {  useEffect } from "react"
import Home from './page/Home/Home'
import { Routes, Route, useNavigate } from "react-router-dom"
import Login from './page/Login/Login'
import Player from "./page/Player/Player"
import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./firebase";
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Profile from "./page/profile"
import Account from "./page/Account"


const App = () => {

  const navigate = useNavigate();

useEffect(() =>{
  onAuthStateChanged(auth,async(user)=>{
    if(user){
      console.log("Logged In");
      navigate('/')
    }else{
      console.log("Logged Out");
      navigate ('/login')
    }
  })
},[])

  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/login' element={<Login/>}/>
         <Route path='/player/:id' element={<Player/>}/>
         <Route path="/profile" element={<Profile />} />
         <Route path="/account" element={<Account />} />
      </Routes>
      
    </div>
  )
}

export default App