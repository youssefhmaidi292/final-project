import React, { useState } from 'react';
import '../styles/About.css';
import Motion from  '../pages/Motion'

function About() {
  const [activeSection, setActiveSection] = useState('goals'); 

  return (
    <div className='about'>
      <div className='about2'>
        <div className='why'>
          <Motion>
          <h1>Who we are?</h1>
          <p>Your go-to eco-friendly shop for sustainable stationery and office essentials.</p>
          <button onClick={() => setActiveSection('goals')}>Our Goals</button>
          <button onClick={() => setActiveSection('services')}>Our Services</button>
          </Motion>
        </div>
        <div className='dynamic-content'>
          {activeSection === 'goals' && (
            <div className='goals'>
              <h2>Our <span>Goals</span></h2>
              <div className='goal'>
                <div className='goal1'>
                  <Motion>
                  <h3>🌱 Encourage Sustainable Choices</h3>
                  <p>We want to inspire students, workers, and businesses to switch to eco-friendly stationery and office supplies.</p>
                  </Motion>
                </div>
                <div className='goal1'>
                  <Motion>
                  <h3>♻️ Reduce Plastic Waste</h3>
                  <p>We want to inspire students, workers, and businesses to switch to eco-friendly stationery and office supplies.</p>
                  </Motion>
                </div>
                <div className='goal1'>
                  <Motion>
                  <h3>📦 Offer Plastic-Free Packaging</h3>
                  <p>We aim to pack every order with 100% recyclable or compostable materials—no plastic, no pollution.</p>
                  </Motion>
                </div>
                <div className='goal1'>
                  <Motion>
                  <h3>💼 Support Green Workspaces</h3>
                  <p>We help offices stay sustainable by offering affordable, planet-friendly alternatives to traditional supplies.</p>
                  </Motion>
                </div>
              </div>
            </div>
            
          )}

          {activeSection === 'services' && (
            <div className='ser'>
              <h2>Our <span>Services</span></h2>
              <div className='serv'>
                <div className='ser1'>
                  <Motion>
                  <h3>🚚 Green Delivery</h3>
                  <p>Fast delivery in recyclable packaging with low-carbon shipping options to reduce environmental impact.</p>
                  </Motion>
                </div>
                <div className='ser1'>
                  <Motion>
                  <h3>🛍️ Eco Bundles & Gifts</h3>
                  <p>We want to inspire students, workers, and businesses to switch to eco-friendly stationery and office supplies.</p>
                  </Motion>
                </div>
                <div className='ser1'>
                  <Motion>
                  <h3>📦 Offer Plastic-Free Packaging</h3>
                  <p>Get ready-made eco starter kits or gift sets—perfect for students, offices, or eco-lovers.</p>
                  </Motion>
                </div>
                <div className='ser1'>
                  <Motion>
                  <h3>♻️ Recycling & Rewards</h3>
                  <p>Return used products for recycling and earn discounts. Help the planet, get rewarded!</p>
                  </Motion>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default About;
