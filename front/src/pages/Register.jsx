import React from 'react'
import '../styles/Register.css'
import axios from 'axios';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


function register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: ''
  });
      
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/user/register', form);
      console.log(res.data); 
      toast.success("Account created successfully!");
      setTimeout(() => {navigate('/');}, 1500);
    } catch (err) {
      console.log(err.response?.data?.message );
      toast.error(err.response?.data?.message || 'Something went wrong',{
      className: 'my-toast'
    });
    }};
  return (
        <div className='reg'>
            <div className='filter'></div>
        <form action="" className='form1' onSubmit={handleSubmit}>
            <h1>Welcome !</h1>
            <div>
                <label className='la' htmlFor="">Name</label>
                <input type="text" placeholder='name' name='name' onChange={handleChange}/>
            </div>
            <div>
                <label className='la' htmlFor="">Email</label>
                <input type="text"  name='email' placeholder='email'onChange={handleChange}/>
            </div>
            <div>
                <label className='la1' htmlFor="">Phone Number</label>
                <input type="text" name='phone' placeholder='Phone Number'onChange={handleChange}/>
            </div>
            <div>
                <label className='la3' htmlFor="">Password</label>
                <input type="password" name='password' placeholder='Password'onChange={handleChange}/>
            </div>
            <div>
                <label className='la2' htmlFor="">Confirm Password</label>
                <input type="password" name='confirm_password' placeholder='Confirm Password'onChange={handleChange}/>
            </div>
            <button>Create Account</button>
            <h5>Have an account? <a href="/">Log in here</a></h5>
        </form>
    </div>
  )
}

export default register