import React from 'react';

function Search({ onTitle, onPrice }) {
  return (
    <div className='search' style={{margin:'30px',textAlign:'center',color:'var(--bg2)'}}>
    <h1  style={{margin:'50px'}}>Our Products</h1>
    <input style={{marginRight:'20px',height:'40px',width:'30%',borderColor:'var(--bg2)'}} placeholder='name'type="text"onChange={(e) => onTitle(e.target.value)}/>
    <select style={{height:'40px',width:'10%',borderColor:'var(--bg2)'}} id="price" onChange={(e) => onPrice(e.target.value)}>
        <option value="">All</option>
        <option value="0-10">$0 - $9</option>
        <option value="10-20">$10 - $19</option>
        <option value="20-50">$20 - $49</option>
        <option value="50+">$50+</option>
    </select>
    </div>
  );
}

export default Search;
