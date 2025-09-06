import React from 'react'
import '../styles/Contact.css'
import Wrapper from '../pages/Wrapper'
import Motion from '../pages/Motion'
import { useState } from 'react'
import { toast } from 'react-toastify';
import axios from 'axios'

function Contact() {
     const [contact, setcontact] = useState({
        name: '',
        email: '',
        ask: ''
      });
      const handleChange = (e) => {
    setcontact({ ...contact, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/contact', contact);
      console.log(res.data);
      toast.success("Submitted successfully");
    } catch (err) {
      console.log(err.response?.data?.message);
      toast.error(err.response?.data?.message || 'Something went wrong', {
        className: 'my-toast',
      });
    }
}
  return (
    <div className='contact'>
        <Wrapper>
        <h1>Get in Toutch</h1>
        </Wrapper>
        <Motion>
        <div className='contain'>
            <div className='contain1'>
                <i class="fa-solid fa-phone"></i>
                <p>+216 25 455 667</p>
                <i class="fa-solid fa-envelope"></i>
                <p>hdgugdug@gmail.com</p>
            </div>
            <form className='contain2'onSubmit={handleSubmit}>
                <div className='name'>
                    <input type="text" placeholder='name'  name="name" onChange={handleChange} />
                </div>
                <div className='email'>
                    <input type="text" placeholder='email'  name="email" onChange={handleChange} />
                </div>
                <div className='text'>
                    <input type="text" placeholder='What would you like to ask?' name="ask" onChange={handleChange} />
                </div>
                <button>Submit</button>
            </form>
        </div>
        </Motion>
    </div>
  )
}

export default Contact