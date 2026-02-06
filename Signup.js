import React, { useRef } from 'react';
import '../App.css';
import Singleinput from '../components/Single_Input';
import Heading1 from '../components/Heading1';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup(props) {
    const fullNameRef = useRef(null);
    const passwordRef = useRef(null);
    const emailRef = useRef(null);
    const ageRef = useRef(null);

    const navigate = useNavigate();

    async function submitForm(e) {
        e.preventDefault();
        const formData = {
            fullName: fullNameRef.current.value,
            password: passwordRef.current.value,
            email: emailRef.current.value,
            age: ageRef.current.value,
        };

        try {
            const response = await axios.post('http://localhost:5000/api/signup', formData);
            console.log('Server Response:', response.data);
            alert('Signup successful');
            navigate('/login');
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Signup failed');
        }
    }

    return (
        <div>
            <Heading1 />
            <div className='content1' style={{ height: '100%' }}>
                <form>
                    <div className='container12'>
                        <h1>Signup</h1><br />
                    </div>
                    <div className='content6'>
                        <Singleinput
                            heading="Enter Full Name"
                            type="text"
                            placeholder="Full Name"
                            regex1="^[a-zA-Z\s]{0,}$"
                            msg1="Accepts only Characters"
                            ref={fullNameRef}
                        />
                        <Singleinput
                            heading="Enter Password"
                            type="password"
                            placeholder="Password"
                            regex1="^[a-zA-Z0-9_]{0,}$"
                            msg1="Accepts only Characters, Numbers and Underscore"
                            ref={passwordRef}
                        />
                        <Singleinput
                            heading="Enter Email"
                            type="text"
                            placeholder="abc@gmail.com"
                            regex1="^[a-zA-Z0-9_.@]{0,}$"
                            msg1="Accepts only Characters, Numbers and underscore"
                            ref={emailRef}
                        />
                        <Singleinput
                            heading="Enter Age"
                            type="number"
                            placeholder="Age"
                            regex1="^[0-9]{0,}$"
                            msg1="Accepts only Numbers"
                            ref={ageRef}
                        />
                        <br />
                        <button
                            type="submit"
                            onClick={(e) => submitForm(e)}
                            className='form-control'
                            style={{ width: '100%', backgroundColor: 'cornflowerblue', padding: '1%' }}
                        >
                            Submit
                        </button>
                        <h6 style={{ opacity: '0.5' }}>
                            <Link to="/login">Already Registered? Click here to Login</Link>
                        </h6>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Signup;
