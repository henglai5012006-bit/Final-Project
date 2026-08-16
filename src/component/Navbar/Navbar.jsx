import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Search, Bell, User, ChevronDown } from 'lucide-react'
import { logout } from '../../firebase'
import { useNavigate } from 'react-router-dom'
const Navbar = () => {

const navRef = useRef();
const navigate = useNavigate()

useEffect(()=>{
  window.addEventListener('scroll', ()=>{
    if(window.scrollY >= 80){
      navRef.current.classList.add('nav-dark')
    }else{
       navRef.current.classList.remove('nav-dark')
    }
  })
},[])

  return (
    <div ref ={navRef} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className='image'/>

        <ul>
          <li>Home</li>
           <li>TV Shows</li>
            <li>Movies</li>
             <li>New & Popular</li>
              <li>My List</li>
               <li>Browse by Languages</li>

        </ul>
      </div>

      <div className="navbar-right">
    <Search size={20} className="icons" />

    <p>Children</p>

    <Bell size={20} className="icons" />

    <div className="navbar-profile">
       <User
  size={20}
  className="profile"
  onClick={() => navigate('/profile')}
/>
         <ChevronDown className="dropdown-icon" size={20} />

        <div className="dropdown">
          <p onClick={()=>{logout()}}>Sign Out of Netflix</p>
        </div>
    </div>
</div>
    </div>
  )
}

export default Navbar