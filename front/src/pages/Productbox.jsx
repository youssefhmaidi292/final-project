import "../styles/Prod.css";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

function Productbox({ product }) {
  const [cart, setCart] = useState(true);
  const addToCard = () => {
    const card = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = card.find((item) => item.product._id === product._id);
    if (existing) {
      toast.error("Product Already Exist !");
    } else {
      const newCart = [...card, { product: product, qty: 1 }];
      localStorage.setItem("cart", JSON.stringify(newCart));
      toast.success("Added to cart!");
    }
  };

  const navigate = useNavigate();
  const [like, setLike] = useState(false);
  console.log( product.image);

  return (
    <div className="po">
      <div className="like">
       <i
  className={
    like
      ? "fa-solid fa-heart like-icon liked"
      : "fa-regular fa-heart like-icon"
  }
  onClick={() => {
    setLike(!like);
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!like) {
      const exists = favs.find((item) => item._id === product._id);
      if (!exists) {
        favs.push(product);
        localStorage.setItem("favorites", JSON.stringify(favs));
        toast.success("Added to favorites!");
      }
    } else {
      favs = favs.filter((item) => item._id !== product._id);
      localStorage.setItem("favorites", JSON.stringify(favs));
      toast.info("Removed from favorites");
    }
  }}
></i>
      </div>
      <div className="pen">
        <i
          className="fa-solid fa-pen-to-square edit-icon"
          onClick={() => navigate(`/products/${product._id}`)}
        ></i>
      </div>
      <div className="box1">
       <img src={`http://localhost:5000/${product.image}`} alt={product.title} />
      </div>

      <div className="box2">
        <h1>{product?.title}</h1>
        <p>{product?.description}</p>
        <p>{product?.category}</p>
        <h2>{product?.price}$</h2>
        <button onClick={() => navigate(`/products/${product._id}`)}>Show More</button>
        <button onClick={() => addToCard()}>Add to Cart</button>
      </div>
     
      <ToastContainer />
    </div>
  );
}

export default Productbox;
