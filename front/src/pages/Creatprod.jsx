import axios from "axios";
import React, { useState } from "react";
import '../styles/Createprod.css'

function Creatprod() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    subcategory: '',
    description: '',
    quantity: '',
    colors: '',
    price: '',
    image: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.set('image', file);

    try {
      const res = await axios.post("http://localhost:5000/api/uploads", formData, {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      setForm(prev => ({ ...prev, image: res.data.filename }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/product/createproduct",
        form,
        {
          headers: {
            Authorization: localStorage.getItem("token"),
          },
        }
      );
      console.log("Product created:", res.data);
    } catch (err) {
      console.error("Error creating product:", err);
    }
  };

  return (
    <div className="creprod">
      <input name="title" type="text" placeholder="Title" onChange={handleChange} />
      <input name="category" type="text" placeholder="Category" onChange={handleChange} />
      <input name="subcategory" type="text" placeholder="Subcategory" onChange={handleChange} />
      <textarea name="description" placeholder="Description" onChange={handleChange} />
      <input name="quantity" type="number" placeholder="Quantity" onChange={handleChange} />
      <input name="colors" type="text" placeholder="Colors" onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" onChange={handleChange} />
      <input type="file" accept=".jpg, .jpeg, .png" onChange={handleUpload} />
      <button onClick={handleSubmit}>Upload</button>
    </div>
  );
}

export default Creatprod;