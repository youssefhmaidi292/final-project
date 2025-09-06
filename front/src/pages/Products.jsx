import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Productbox from './Productbox';
import Search from './Search';
import  '../styles/Products.css'
import Scroll from './Scroll';


function Products() {
  const [products, setProducts] = useState([]);
  const [e, sete] = useState(null);

const [title, settitle] = useState('');
  const [priceRange, setPriceRange] = useState('');

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get('http://localhost:5000/api/product/products', {
      headers: {
        Authorization: token
      }
    })
    .then(res => setProducts(res.data.data))
    .catch(er => sete(er.message));
  }, []);

  
  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(title.toLowerCase()) &&
      (
    priceRange === '' ||
    (priceRange === '0-10' && product.price >= 0 && product.price < 10) ||
    (priceRange === '10-20' && product.price >= 10 && product.price < 20) ||
    (priceRange === '20-50' && product.price >= 20 && product.price < 50) ||
    (priceRange === '50+' && product.price >= 50)
  )
  );

  return (
    <div>
      <Search 
        onTitle={settitle}
        onPrice={setPriceRange}
      />
     <Scroll stagger={0.3}>
        {filtered.map(product => (
          <Productbox key={product._id} product={product} />
        ))}
      </Scroll>
    </div>
  );
}

export default Products;
