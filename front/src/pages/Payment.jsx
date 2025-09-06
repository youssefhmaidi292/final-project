import React, { useEffect, useState } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import Ondelconf from "./Ondelconf"; 
import '../styles/Payment.css';
import GeneratePDF from './GeneratePDF';
import { toast } from "react-toastify";
import StripeForm from './StripeForm';
import { loadStripe } from '@stripe/stripe-js';      
import { Elements } from '@stripe/react-stripe-js';

function Payment() {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  const [showPdf, setShowPdf] = useState(false);
const stripePromise = loadStripe("pk_test_51S2R9vGWoxQgqeOJhpNjBN8un30EttKq6loYwO8SoWmf37NyGyntbMoTSHnMWV6QrBSfrDH3rmt3tcRkl3rpNsLh00bmE9Ejl9");
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const calculateTotalPrice = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.qty, 0).toFixed(2);
  };

const handleConfirm = (data) => {
  setUserData({ ...data, paymentMethod: "On Delivery" });
  setIsModalOpen(false);
  setShowPdf(true);
  toast.success("Order placed successfully!")                              
};

  return (
    <div className='cart1'>
      <h2>Payment Page</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="cart11">
            <p>Product</p>
            <p>Unit Price</p>
            <p>Quantity</p>
            <p>Total</p>
          </div>

          {cart.map((item) => (
            <div className='item11' key={item.product._id}>
              <p>{item.product.title}</p>
              <p>${item.product.price.toFixed(2)}</p>
              <span>{item.qty}</span>
              <p>${(item.product.price * item.qty).toFixed(2)}</p>
            </div>
          ))}

          <p className="total">Order Total: ${calculateTotalPrice()}</p>

          <div>
            <h3>Select Payment Method:</h3>
            <button onClick={() => setIsModalOpen(true)} className="cod-btn">
              Payment on Delivery
            </button>

            <PayPalScriptProvider>
  <PayPalButtons
    onApprove={(data, actions) =>
      actions.order.capture().then(() => {
        setUserData({ name: "PayPal User", address: "", phone: "", paymentMethod: "PayPal" });
        setShowPdf(true); 
        toast.success("Order placed successfully!")                                 
      })
    }
  />
</PayPalScriptProvider>
          </div>
          <Elements stripe={stripePromise}>
  <StripeForm
    amount={parseFloat(calculateTotalPrice())}
    onSuccess={(userDataFromCard) => {
      setUserData(userDataFromCard); 
      setShowPdf(true);              
      toast.success("Order placed successfully!");
    }}
  />
</Elements>
        </>
      )}
{showPdf && userData && (
  <GeneratePDF cart={cart} userData={userData}  />
)}
      <Ondelconf
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

export default Payment;
