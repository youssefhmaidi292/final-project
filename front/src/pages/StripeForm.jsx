import React, { useState } from 'react';
import {CardNumberElement,CardExpiryElement,CardCvcElement,useStripe,useElements,} from '@stripe/react-stripe-js';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../styles/Login.css'

const VisaIcon = () => (
  <svg width="40" height="26" viewBox="0 0 40 26">
    <rect width="40" height="26" rx="4" fill="#0E4595" />
    <text x="6" y="17" fontSize="12" fill="#fff" fontFamily="sans-serif">
      VISA
    </text>
  </svg>
);

const MasterIcon = () => (
  <svg width="40" height="26" viewBox="0 0 40 26">
    <rect width="40" height="26" rx="4" fill="#000" />
    <circle cx="15" cy="13" r="7" fill="#EB001B" />
    <circle cx="25" cy="13" r="7" fill="#F79E1B" />
  </svg>
);

const StripeForm = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardBrand, setCardBrand] = useState('visa');

  const handleStripeSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    try {
      const { data } = await axios.post(
        'http://localhost:5000/api/Payment/stripe-payment',
        { amount: Math.round(amount * 100) }
      );

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        data.clientSecret,
        { payment_method: { card: elements.getElement(CardNumberElement) } }
      );

      if (error) {
        toast.error(error.message);
      } else if (paymentIntent.status === 'succeeded') {
        toast.success('Card payment succeeded!');
        onSuccess({ name: "Card User", address: "", phone: "", paymentMethod: "Card" });
      }
    } catch (err) {
       toast.error("Something went wrong. Please try again.");;
    }
  };

  return (
    <form onSubmit={handleStripeSubmit} style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        {[
          { value: 'visa', label: 'Visa', icon: <VisaIcon /> },
          { value: 'mastercard', label: 'MasterCard', icon: <MasterIcon /> },
        ].map(({ value, label, icon }) => (
          <label
            key={value}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 14px',
              border: '1px solid #ccc',
              borderRadius: 50,
              cursor: 'pointer',
              background: cardBrand === value ? '#f4f4f4' : '#fff',
            }}
          >
            <input
              type="radio"
              name="cardBrand"
              value={value}
              checked={cardBrand === value}
              onChange={(e) => setCardBrand(e.target.value)}
              style={{ display: 'none' }}
            />
            {icon}
            <span style={{ fontSize: 14 }}>{label}</span>
          </label>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 3, minWidth: 250 }}>
          <label style={{ fontSize: 14 }}>Card number</label>
          <div style={{ height: 48 }}>
            <CardNumberElement
              options={{
                style: {
                  base: { fontSize: '16px', padding: '12px' },
                },
              }}
            />
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 120 }}>
          <label style={{ fontSize: 14 }}>Expiry</label>
          <div style={{ height: 48 }}>
            <CardExpiryElement
              options={{
                style: {
                  base: { fontSize: '16px', padding: '12px' },
                },
              }}
            />
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 120 }}>
          <label style={{ fontSize: 14 }}>CVC</label>
          <div style={{ height: 48 }}>
            <CardCvcElement
              options={{
                style: {
                  base: { fontSize: '16px', padding: '12px' },
                },
              }}
            />
          </div>
        </div>
      </div>

      <div className="payment-button-wrapper">
        <button disabled={!stripe} className="payment-button">Pay</button>
      </div>

    </form>
  );
};

export default StripeForm;