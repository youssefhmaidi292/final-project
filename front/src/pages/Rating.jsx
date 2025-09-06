import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../styles/Rating.css";

function Rating({ productId, rates, setRates, setIsRateUpdated }) {
  const [rating, setRating] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(
    () =>
      setRating(
        rates.find(
          (rate) => rate.user == JSON.parse(localStorage.getItem("user"))._id
        )
      ),
    [rates]
  );
  console.log(rating);
  const handleSubmit = async () => {
    if (selectedRating < 1 || selectedRating > 5) {
      toast.error("Please select a rating from 1 to 5");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:5000/api/rate",
        { product: productId, rating: selectedRating },
        { headers: { Authorization: `${token}` } }
      );
      toast.success("Rating submitted!");
      setRates([...rates, res.data.data]);
      setRating(res.data.data);
      setIsRateUpdated((state) => !state);

      setSelectedRating(res.data.data.rating);
    } catch (err) {
      console.error("Submit error:", err);
      toast.error("Failed to submit rating");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/rate/${rating._id}`, {
        headers: { Authorization: `${token}` },
      });
      setRating(null);
      setSelectedRating(0);
      toast.success("Rating deleted");
    } catch (err) {
      console.error(err);
    }
  };
  const handleUpdate = async () => {
    const newRating = parseInt(
      prompt("Update your rating (1-5):", rating.rating)
    );
    if (!newRating || newRating < 1 || newRating > 5) return;
    try {
      const res = await axios.put(
        `http://localhost:5000/api/rate/${rating._id}`,
        { rating: newRating },
        { headers: { Authorization: token } }
      );
      setRating(res.data.data);
      setRates((rts) => [
        res.data.data,
        ...rts.filter(
          (rate) => rate.user != JSON.parse(localStorage.getItem("user"))._id
        ),
      ]);
      setSelectedRating(res.data.data.rating);
      setIsRateUpdated((state) => !state);
      toast.success("Rating updated");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="rating">
      {!rating ? (
        <div style={{ marginTop: "1rem" }}>
          <h4>Leave a Rating:</h4>
          <div className="st1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setSelectedRating(star)}
                style={{
                  fontSize: "24px",
                  cursor: "pointer",
                  color: selectedRating >= star ? "gold" : "gray",
                }}
              >
                ★
              </span>
            ))}
          </div>
          <button className="su1" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      ) : (
        <div>
          <h4>You already rated this product ({rating.rating} ★)</h4>
          <button className="su1" onClick={handleDelete}>
            Delete your Rate
          </button>
          <button className="su1" onClick={handleUpdate}>
            Update your Rate
          </button>
        </div>
      )}
    </div>
  );
}

export default Rating;
