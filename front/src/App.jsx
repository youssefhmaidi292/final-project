// App.jsx
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Register from './pages/Register';
import Login from './pages/Login';
import Nav from './pages/Nav';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import Productbox from './pages/Productbox';
import Products from './pages/Products';
import Singleproduct from './pages/Singleproduct';
import Order from './pages/Order';
import Favorites from './pages/Favorites';
import Comments from './pages/Comments';
import User from './pages/User';
import Payment from './pages/Payment';
import Creatprod from './pages/Creatprod';
import Ondelconf from './pages/Ondelconf';
import GeneratePDF from './pages/GeneratePDF';

function App() {
  const location = useLocation();
  const hideNav = location.pathname === '/receipts';   // <-- add this

  return (
    <>
      {!hideNav && <Nav />}            {/* conditionally render Nav */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Singleproduct />} />
          <Route path="/order" element={<Order />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/comment" element={<Comments />} />
          <Route path="/profile" element={<User />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/Create_Prod" element={<Creatprod />} />
          <Route path="/order_confirmation" element={<Ondelconf />} />
          <Route path="/receipts" element={<GeneratePDF />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;