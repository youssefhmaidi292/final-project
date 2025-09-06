import React, { useState } from 'react';
import '../styles/Login.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


function Login() {
  const navigate = useNavigate();
  const [Log, setLog] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setLog({ ...Log, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/user/', Log);
      console.log(res.data);
      toast.success("Login successful!");
      localStorage.setItem("token", res.data.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.data.user));

      setTimeout(() => {navigate('/home');}, 1500);
    } catch (err) {
      console.log(err.response?.data?.message);
      toast.error(err.response?.data?.message || 'Something went wrong', {
        className: 'my-toast',
      });
    }
  };

  return (
    <div className='log1'>
      <div className='filter'></div>
      <form className='log' onSubmit={handleSubmit}>
        <h1>Welcome back!</h1>
        <div className='lol'>
          <label className='lo'>Email</label>
          <input type="text" name='email' placeholder='Email' onChange={handleChange} />
        </div>
        <div className='lol'>
          <label className='lo1'>Password</label>
          <input type="password" name='password' placeholder='Password' onChange={handleChange} />
        </div>
        <button>Login</button>
        <h5>Forgot your password? <a href="/reset-password">Reset it</a></h5>
      </form>
    </div>
  );
}

export default Login;
