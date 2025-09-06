import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Rates({ productId, setRates,isRateUpdated }) {
  const [averageRating, setAverageRating] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchRatings() {
      try {
        if (productId) {
          const res = await axios.get(
            `http://localhost:5000/api/rate/product/${productId}`,
            { headers: { Authorization: `${token}` } }
          );
          const allRatings = res.data.data;
            setRates(allRatings)

          if (allRatings.length > 0) {
            const total = allRatings.reduce((sum, rate) => sum + rate.rating, 0);
            const avg = total / allRatings.length;
            setAverageRating(avg.toFixed(1));
          } else {
            setAverageRating(0);
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
        toast.error("Failed to fetch ratings");
      }
    }

    fetchRatings();
  }, [productId, token,isRateUpdated]);

  return (
    <div className="rates">
      <h4>Average Rating</h4>
      <h1>
        {averageRating}
        <span>
          <i className="fa-solid fa-star"></i>
        </span>
      </h1>
    </div>
  );
}

export default Rates;
