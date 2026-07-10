import { useState } from "react";
import "./Stars.css";

const Interactive=()=> {

  
  const [rating, setRating] = useState(0);

  
  const [hover, setHover] = useState(0);

  return (
    <div className="container">

      <h1>Star Rating</h1>

      <div className="stars">

        {
          [1, 2, 3, 4, 5].map((star) => (

            <span
              key={star}

              className={
                star <= (hover || rating)
                  ? "active"
                  : "inactive"
              }

              onClick={() => setRating(star)}

              onMouseEnter={() => setHover(star)}

              onMouseLeave={() => setHover(0)}
            >
              ★
            </span> 

          ))
        }

      </div>

      <h2>Your Rating: {rating}</h2>

    </div>
  );
}

export default Interactive;