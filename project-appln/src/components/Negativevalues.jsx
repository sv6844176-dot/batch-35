import { useState } from "react";
const Counter=()=>{
    const [count,setCount]=useState(0);

    const Increse=()=>{
        setCount(count + 1);
    };
    const Decres=()=>{
         if(count>0){
            setCount(count - 1);
         }
    }
    const reset=()=>{
        setCount(0);
    }

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={Increse}>add</button>
            <button onClick={Decres}>sub</button>
            <button onClick={reset}>rest</button>
        </div>
    )
}
export default Counter;