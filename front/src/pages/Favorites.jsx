import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import '../styles/Favorites.css'

function Favorites() {
const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const addToCard = (product) => {
    const existing = cart.find((item) => item.product._id === product._id);
    if (existing) {
      toast.error("Product Already Exist !");
    } else {
      const newCart = [...cart, { product, qty: 1 }];
      setCart(newCart);
      localStorage.setItem("cart", JSON.stringify(newCart));
      toast.success("Added to cart!");
    }
  };

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);
    const navigate = useNavigate();
  return (
    <div className="favorites">
      <h2>My Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorite products yet.</p>
      ) : (
  <div className="product-list">
  {favorites.map((product) => (
    <div key={product._id} className="pro"> 
      <div className="pen">
        <i
          className="fa-solid fa-pen-to-square edit-icon"
          onClick={() => navigate(`/products/${product._id}`)}
        ></i>
      </div>
      <div className="box1">
        <img src={product?.image} />
      </div>
      <div className="box2">
        <h1>{product?.title}</h1>
        <p>{product?.description}</p>
        <p>{product?.category}</p>
        <h2>{product?.price}$</h2>
        <button onClick={() => navigate(`/products/${product._id}`)}>
          Show More
        </button>
        <button onClick={() => addToCard(product)}>Add to Cart</button>
      </div>
    </div>
  ))}
</div>

      )}
    </div>
  );
}

export default Favorites;
