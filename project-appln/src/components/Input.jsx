import { useState } from "react";
const Input=()=>{
   const[name,setName]=useState("");
   const[age,setAge]=useState(" ");
   const[email,setEmail]=useState("");
   const[password,setPassword]=useState(" ");

   return(
    <div>

        <h1>{name}</h1>
        <h1>{age}</h1>
        <h1>{email}</h1>
       <input type="text" placeholder="enter name"  onChange={(e)=>setName(e.target.value)} />
       <br />
       <input type="number"  placeholder="enter age" onChange={(e)=>setAge(e.target.value)}/><br></br>
       <input type="email" placeholder="enter email" onChange={(e)=>setEmail(e.target.value)} /> <br />
       <input type="password" placeholder="enter password" onChange={(e)=>setPassword(e.target.value)} />
    </div>
   )
}
export default Input;