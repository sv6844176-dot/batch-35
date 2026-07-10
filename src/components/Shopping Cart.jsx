import { useState } from "react";
import "./Shopping.css";

const Shopping =()=> {

  
  const products = [
    { id: 1, name: "Shirt", price: 500 },
    { id: 2, name: "Shoes", price: 1000 },
    { id: 3, name: "Watch", price: 2000 }
  ];

  
  const [cart, setCart] = useState([]);

  
  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);

    } else {

      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);

    }
  };

  
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">

      <h1>Dynamic Shopping Cart</h1>

      
      <div className="products">

        {
          products.map((product) => (
            <div className="card" key={product.id}>

              <h2>{product.name}</h2>

              <p>₹ {product.price}</p>

              <button
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>

            </div>
          ))
        }

      </div>

      
      <div className="cart">

        <h2>Cart Items</h2>

        {
          cart.map((item) => (
            <div key={item.id}>

              <p>
                {item.name} × {item.quantity}
              </p>

            </div>
          ))
        }

        <h3>Total: ₹ {total}</h3>

      </div>

    </div>
  );
}

export default Shopping;