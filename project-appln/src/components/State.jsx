import { useState } from "react";
import First from "./First";
import Second from "./Second";
const State=()=>{
    const[num1,setNum1]=useState(200);
    const[num2,setNum2]=useState(300);
    const[bool,setBool]=useState(true);
    

    return(
        <>
          {
           bool ?<First></First>:<Second></Second>
          }
          {
            !bool?<First></First>:<Second></Second>
          }

        <h1>{num1}</h1>
         <First></First>
         <Second></Second>
         <h1>{num2}</h1>
         <h1>{num1+num2}</h1>
         <h1>{num1-num2}</h1>
        </>
    )
}
export default State;