import { useState } from "react";
const Update=()=>{
   const[name,setName]=useState("");
   const[email,setEmail]=useState("");
   const[password,setPassword]=useState("");
   const[moblie,setMoblie]=useState("");
    const inputdatareset=()=>{
        setEmail("");
        setMoblie("");
        setName("");
    }
   const handleSubmit=(e)=>{e.preventDefault();
   setEmail("");
   setMoblie("");
   setName("");
 }
 return(
    <div>
        <form onSubmit={handleSubmit}>
             <input type="text" placeholder="enter name" onChange={(e)=>setName(e.target.value)} /> <br />
             <input type="email" placeholder="enter email" onChange={(e)=>setEmail(e.target.value)}/> <br></br>
             <input type="password" placeholder="enter password" onChange={(e)=>setPassword(e.target.value)} />  <br />
             <input type="number" placeholder="enter moblie number" onChange={(e)=>setMoblie(e.target.value)}  /> <br />

             <button type="submit">click me</button><br />
             
             <button onClick={inputdatareset}>Reset</button>

        </form>
        <h1>{name}</h1>
        <h1>{email}</h1>
    </div>
 )

}
export default Update;