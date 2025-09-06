import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../styles/Order.css';

function Order() {
  const [cart, setCart] = useState([]);
  const [submit, setSubmit] = useState(false);
  const [submitor, setSubmitor] = useState(false);
  const [orderStatus, setOrderStatus] = useState("");
  const [isEditable, setIsEditable] = useState(true);
  const [orderId, setOrderId] = useState(null);
  const [Delitem, setDelitem] = useState([]);

useEffect(() => {
  const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  const submitted = localStorage.getItem("orderSubmitted") === "true";
  const editable = localStorage.getItem("isEditable") === "true";
  const storedOrderId = localStorage.getItem("orderId");

  setCart(storedCart);
  setSubmit(submitted);
  setIsEditable(editable);
  setOrderId(storedOrderId); 
  setDelitem(storedCart)

   if (!submitted && storedCart.length > 0) {
    setIsEditable(true);
    localStorage.setItem("isEditable", "true");
  } else {
    const editable = localStorage.getItem("isEditable") === "true";
    setIsEditable(editable);
  }

  setDelitem(storedCart);
}, []);

  const handleQtyChange = (index, type) => {
    setCart((prevCart) => {
      const updatedCart = [...prevCart];
      const currentQty = updatedCart[index].qty;
      const maxQty = updatedCart[index].product.quantity;

      if (type === "increment" && currentQty < maxQty) {
        updatedCart[index].qty += 1;
      }
      if (type === "decrement" && currentQty > 1) {
        updatedCart[index].qty -= 1;
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

const submitOrder = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const res = await axios.post("http://localhost:5000/api/order", {
      user,
    }, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    const createdOrder = res.data.data; 

    setOrderId(createdOrder._id); 
    setSubmitor(true)
    setOrderStatus("Pending");
    setIsEditable(false);
    setSubmit(true);

    localStorage.setItem("orderSubmitted", "true");
    localStorage.setItem("isEditable", "false");
    localStorage.setItem("orderId", createdOrder._id); 
    toast.success("Order created!");
  } catch (err) {
    console.error(err);
  }
};
const cancelOrder = async () => {
  try {
    const id = orderId || localStorage.getItem("orderId");
    await axios.put(`http://localhost:5000/api/order/cancel/${id}`, {}, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    setOrderStatus("Cancelled");
    setIsEditable(true);
    setSubmit(false);
    setSubmitor(false)

    localStorage.setItem("orderSubmitted", "false");
    localStorage.setItem("isEditable", "true");

    toast.success("Order cancelled");
  } catch (err) {
    console.error("Cancel error:", err);
    toast.error("Failed to cancel order");
  }
};

const updateOrder = async () => {
  try {
    const id = orderId || localStorage.getItem("orderId");
    const res = await axios.put(`http://localhost:5000/api/order/update/${id}`, {
      products: cart,
    }, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    setOrderStatus("");
    setIsEditable(true);
    setSubmitor(false)
    localStorage.setItem("isEditable", "true");

    console.log(res.data);
    toast.success("Order updated");
  } catch (err) {
    console.error("Update error:", err);
    toast.error("Failed to update order");
  }
};

const handleDeleteItem = (productId) => {
  const updatedCart = cart.filter(item => item.product._id !== productId);
  setCart(updatedCart);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};

  const calculateTotalPrice = () => {
    return cart.reduce((acc, item) => acc + item.product.price * item.qty, 0).toFixed(2);
  };

 return (
  <div className='cart1'>
    <h2>Your Card</h2>
    {cart.length === 0 ? (
      <p>Your cart is empty</p>
    ) : (
      <>
        <div className="cart-header">
          <p>Product</p>
          <p >Unit Price</p>
          <p >Quantity</p>
          <p >Total</p>
        </div>

        {cart.map((item, index) => (
          <div className='items' key={item.product._id}>
            <p>{item.product.title}</p>
            <p>${item.product.price.toFixed(2)}</p>
            <button onClick={() => handleQtyChange(index, "decrement")} disabled={!isEditable}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => handleQtyChange(index, "increment")} disabled={!isEditable}>+</button>
            <p>${(item.product.price * item.qty).toFixed(2)}</p>
            <p onClick={() => handleDeleteItem(item.product._id)}><i className="fa-solid fa-trash"></i></p>
          </div>
        ))}

        <p className="total">Cart Total: ${calculateTotalPrice()}</p>

        {!submitor && <button onClick={submitOrder}>Submit Order</button>}
      </>
    )}

    <div className={`status ${orderStatus}`}>
      {orderStatus && <p>{orderStatus}</p>}
    </div>

    {submit && (
      <div className="upcan">
        <button onClick={updateOrder}>Update Order</button>
        <button onClick={cancelOrder}>Cancel Order</button>
        <button> <a href="/payment">Proceed to Payment</a></button>
      </div>
    )}
  </div>
);

}

export default Order;
