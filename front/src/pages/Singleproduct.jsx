import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import '../styles/Singleproduct.css'
import Comments from './Comments';
import Rating from './Rating';
import Allcom from './Allcom';
import Rates from './Rates';
import { toast } from "react-toastify";


function Singleproduct() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [comments, setComments] = useState([]); 
  const [rates, setRates] = useState([]); 
  const [isRateUpdated, setIsRateUpdated] = useState(false); 


  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/product/${id}`, {
      headers: { Authorization: token }
    })
    .then(res => setProduct(res.data.data))
    .catch(er => setError(er.message));
  }, [id]);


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


  return (
    <div className="all">
      <div className="single">
        <div className="sin1">
          <img src={product?.image} alt={product?.title} />
        </div>
        <div className="sin2">
          <h1>{product?.title}</h1>
          <p>{product?.description}</p>
          <p>{product?.category}</p>
          <p>{product?.subcategory}</p>
          <p>{product?.quantity}</p>
          <p>{product?.colors}</p>
          <h2>{product?.price}$</h2>
          <Rates productId={product._id} rates={rates} setRates={setRates} isRateUpdated={isRateUpdated} />
          <button onClick={() => navigate(-1)}>Go Back</button>
          <button onClick={() => addToCard()}>Add to Cart</button>
        </div>
      </div>

      <div className='inf'>
        <Comments productId={product._id} comments={comments} setComments={setComments}/>
        <Rating productId={product._id} rates={rates} setRates={setRates} setIsRateUpdated={setIsRateUpdated} />
      </div>

      <div className='cr'>
        <Allcom productId={product._id} comments={comments}   setComments={setComments}/>
      </div>
    </div>
  )
}

export default Singleproduct;
