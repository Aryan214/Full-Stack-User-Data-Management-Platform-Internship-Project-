import React from 'react'
import { useState } from "react"
import { Navigate } from 'react-router-dom'
import Heading1 from "../components/Heading1"
// import Dashboard from './Dashboard'


const USER_DUMMY1 = {
  id: 1,
  username: "John",
  password: "1234",
  permissions: ["about", "contact"],
  roles: ["admin"],
 }


function Login() {

  let [username, setUsername] = useState('');
  let [password, setPassword] = useState('');
  // const navigate = useNavigate();

  function checkForm(event){
   if(username === USER_DUMMY1.username && password === USER_DUMMY1.password){
     localStorage.setItem('auth',true);
     localStorage.setItem('name',USER_DUMMY1.username);
     <Navigate to="Dashboard" />
    // navigate("/Dashboard");
    event.preventDefault();
   }
   else{
    alert("Invalid Credentials");
    localStorage.setItem('auth',false);
   }
  }

  return (
    <div>
    <Heading1/>
      <form className='content3'>
        <div className="container6">
            <div className='container7'>
                Login<br/>
            </div>
                Name:
                <input className="input1"
                value={username} type="text"
                placeholder='Enter Your Name'
                onChange={(e)=>{
                  setUsername(e.target.value)
                }}
                />

                Password:
                <input className="input1"  
                value={password}
                type="password"
                placeholder='Enter Your Password'
                onChange={(e)=>{
                  setPassword(e.target.value)
                }}
                />

                <button className='button1' onClick={checkForm}>Submit</button>
        </div>
    </form>
  </div>
  )
}

export default Login