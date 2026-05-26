import { useEffect,useState } from "react";
import axios from "axios";
import "../App.css";
 const Project=()=>{
    const [product,setProduct]=useState([]);
    const [cart,setCart]=useState([]);

    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((res)=>{
            setProduct(res.data);
             console.log(res.data);
        });

    },[]);

    const addtocart=(item)=>{
        setCart([...cart ,item]);
    }
    const totalprice= cart.reduce ((sum,item)=>{
        return sum+item.price;
    },0)

    const clearcart=()=>{
        setCart([]);
    }
   

    return(
        <div className="container">
            <div className="navbar">
                   <h1>My Shopping</h1>
                   <div className="cart">
                     cart:{cart.length}
                   </div>
            </div>
            <div className="product-container">
                {
                    product.map((item)=>(
                        <div className="card" key={item.id}>
                             <img src={item.image} alt={item.title} />
                             <h2>{item.title}</h2>
                             <p className="price">{Math.floor(item.price*80)}</p>
                             <button onClick={()=>addtocart(item)}>Add to cart</button>
                        </div> 
                    ))
                }
            </div>
            <div className="cart-section">
                <h1>Cart item</h1>
                {
                    cart.map((item,index)=>(
                        <div className="cart-item">
                            <p>{item.title}</p>
                            <p>{Math.floor(item.price *80)}</p>
                        </div>
                    ))
                }
                <h2>total price:{Math.floor(totalprice*80)}</h2>
                <button onClick={clearcart}>clearcart</button>
            </div>
        
        </div>
    )


 }
 export default Project;