import { useEffect,useState } from "react";
import axios from "axios";

const Toggle=()=>{
    const [users,setUsers]=useState([]);
    const getUsers=async()=>{
        const {data}=await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(data);
    };
    useEffect(()=>{
        getUsers();
    },[]);

    return(
        <div style={{backgroundColor:"black",minHeight:"100vh",padding:"20px"}}>
             <h1 style={{textAlign:"center",color:"blue"}}>User list</h1>
            {
                users.map((user) => (

              <div key={user.id}
                style={{backgroundColor: "white",padding: "15px",marginBottom: "15px",borderRadius: "10px",boxShadow: "0 0 5px gray"}} >

                <h2>{user.name}</h2>

                <p>{user.email}</p>

                </div>

               ))
            }
        </div>
    )
}
export default Toggle;