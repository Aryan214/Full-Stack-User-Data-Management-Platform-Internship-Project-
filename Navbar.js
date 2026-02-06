import React from 'react'
import { Link } from "react-router-dom";
import '../App.css';
import Heading from './Heading';
import { useNavigate } from 'react-router-dom'


function Navbar() {

    const navigate = useNavigate()

    function logout_action(event){
        event.preventDefault();
        localStorage.setItem('auth',false)
        localStorage.setItem('name','')
        navigate('/')
    }

    return (
        <>
            <Heading />

            <span className="navbar">
                <span className='container2'>

                    <span className="container3">
                        <Link to="/Dashboard" className="Link">Home</Link>
                        {/* Home */}
                    </span>

                    <span className="container3">
                        <Link to="/About" className="Link">About Us</Link>
                        {/* About Us */}
                    </span>

                    <span className="container3">
                        <Link to="/Contact" className="Link">Contact Us</Link>
                        {/* Contact Us */}
                    </span>
                </span>

                <span className='container4'>

                    <span className="container5">
                        <div className="Link" onClick={logout_action}>Logout</div>
                    </span>

                </span>
            </span>
        </>

    )
}

export default Navbar
