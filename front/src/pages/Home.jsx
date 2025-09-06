import React, { useState } from 'react'
import slider1 from '../assets/slider1.jpg'
import slider2 from '../assets/slider2.png'
import img1 from '../assets/img1.jpg'
import '../styles/Home.css'
import Wrapper from '../pages/Wrapper'
import About from './About'
import Contact from './Contact'
import Products from './Products'
import { useLocation } from "react-router-dom";

function Home() {
  const[count,setcount]=useState(0)
  const location = useLocation();
  const sliders=[
    slider1,slider2,img1
  ]
  function handlenext() {
    if (count==sliders.length-1) {
      setcount(0)
    }
    else{
      setcount(count+1)
    }
  }
    function handleprev() {
    if (count==0) {
      setcount(sliders.length-1)
    }
    else{
      setcount(count-1)
    }
  }

  return (
<div className='home'>
    <div className='container'>
      <Wrapper>
      <div className='slider' style={{ transform: `translateX(${-count * 33}%)` }}>
        {sliders.map((image, index) => (
          <img src={image} key={index} />
        ))}
      </div>
        </Wrapper>
        <div className='arrow'>
    <p onClick={handlenext} className='right'>
      <i className="fa-solid fa-arrow-left"></i>
    </p>
    <p onClick={handleprev} className='left'>
      <i className="fa-solid fa-arrow-right"></i>
    </p>
  </div>
    </div>

  <About />
  <Products/>  
  <Contact/>
</div>

  )
}

export default Home





