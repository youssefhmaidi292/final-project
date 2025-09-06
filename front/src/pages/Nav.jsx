import React, { useEffect, useState } from 'react';
import {useLocation } from 'react-router-dom'
import '../styles/Nav.css';
import logo1 from '../assets/logo1.png';
import Wrapper from '../pages/Wrapper'
import { Link } from 'react-router-dom';

function Nav() {
const location = useLocation();
const isabsolute = [ '/', '/register'].includes(location.pathname);
const [show, setShow] = useState(false);
const [showStationery, setShowStationery] = useState(false);
const [showOffice, setShowOffice] = useState(false);
const [showProfile, setshowProfilee] = useState(false);
const [showMenu, setShowMenu] = useState(false);

const [cartCount, setCartCount] = useState(0);

useEffect(() => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  setCartCount(cart.length);   
}, [location]);

let handlechange;
if (show) {
  handlechange = 'visible';
} else {
  handlechange = 'hidden';
}

  return (
   <div className={isabsolute ? 'nav nav-home' : 'nav'}>
      <div className='logo'>
        <img src={logo1} alt="Logo1" />
      </div>
      <div className='con'>
      <Wrapper>
        <div className={`nav-links ${showMenu ? 'show' : ''}`}>
          <p><a href="/home">Home</a></p>
          <p><a href="/About">About Us</a></p>
          <div className='dropc'>
            <p ><a href="/products">Product <i onClick={(e) => { e.preventDefault(); setshowProfilee(false); setShow(!show); }} className="fa-solid fa-angle-down"></i> </a></p>
            <div className={`dropdown ${handlechange}`}>
              <div className='d1'>
                <p onClick={(e) => { e.preventDefault();  setShowOffice(false); setShowStationery(!showStationery); }}><a href=""> Eco-Friendly Stationery <i className="fa-solid fa-angle-right"></i></a></p>
                <div className= {`drop ${showStationery ? 'visible' : 'hidden'}`}>
                  <p><a href="">Writing Tools</a></p>
                  <p><a href="">Paper Products</a></p>
                  <p><a href="">Folders & Organizers</a></p>
                  <p><a href="">Other Stationery</a></p>
                </div>
              </div>
              <div className='d1'>
                <p onClick={(e) => { e.preventDefault();setShowStationery(false); setShowOffice(!showOffice); }}><a href="">Eco Office Supplies <i className="fa-solid fa-angle-right"></i></a></p>
                <div className={`drop ${showOffice ? 'visible' : 'hidden'}`}>
                  <p><a href="">Desk Accessories</a></p>
                  <p><a href="">Lighting</a></p>
                  <p><a href="">Seating & Cushions</a></p>
                  <p><a href="">Storage</a></p>
                  <p><a href="">Calendars & Planners</a></p>
                </div>
              </div>
              <p><a href="">Eco Tech Accessories</a></p>
            </div>
          </div>

          {!isabsolute && <p><a href="/contact">Contact Us</a></p>}
        </div>
        </Wrapper>
      </div>
      
      {isabsolute && (
  <div className='ac'>
    <Wrapper>
      <a href="/register"><button>Register</button></a>
      <a href="/"><button>Login</button></a>
    </Wrapper>
  </div>
)}
      <div className='personal'>
        <div className='account'>
          <Wrapper>
          {!isabsolute &&<p onClick={(e) => { e.preventDefault();setShow(false); setshowProfilee(!showProfile); }}><i class="fa-solid fa-user"></i></p>}
          </Wrapper>
          <div className={`pac ${showProfile ? 'visible' : 'hidden'}`}>
            <p><a href="/profile">My Information</a></p>
            <p><a href="/favorites">Favouites</a></p>
            <p><a href="/">Log Out</a></p>
          </div>
        </div>
{!isabsolute && (
  <>
    <Link to="/order"><i className="fa-solid fa-cart-shopping" /></Link>
    {cartCount > 0 && (
      <p className="sho">{cartCount > 5 ? '+5' : cartCount}</p>
    )}
  </>
)}
      </div>
      <div className='icon'>
  <Wrapper>
    {!showMenu ? (
      <i className="fa-solid fa-bars" onClick={() => setShowMenu(true)}></i>
    ) : (
      <i className="fa-solid fa-xmark" onClick={() => setShowMenu(false)}></i>
    )}
  </Wrapper>
</div>
    </div>
  );
}

export default Nav;
