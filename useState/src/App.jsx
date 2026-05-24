import { useState } from 'react'
import './App.css'

function cart(){
  const [cartCount, setCartCount] =useState(0);

  return(
    <div className="App">
      <h1>Cart: {cartCount}</h1>

      <button className='Btn' onClick={()=>{setCartCount(cartCount + 1)}}>Add to cart</button> 
      <br />  <button className='Btn' onClick={()=>{setCartCount(cartCount - 1)}}>Remove from cart</button>
    
    </div>
  );
}

export default cart;