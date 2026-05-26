import { useState } from "react";
const Counte=()=>{
    const [count,setCount]=useState(0);

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>setCount(count + 1)}>add</button><br />
            <button onClick={()=>setCount(count - 1)}>sub</button><br />
            <button onClick={()=>setCount(0)}>reset</button><br />
        </div>
    )
}
export default Counte;