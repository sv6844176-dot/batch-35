import { useState } from "react";
import "./Github.css";
const Github=()=>{
    const[username,setUsername]=useState("");
    const [user,setUser]=useState(null);

    const fetchUser=async()=>{
        const response=await fetch(
        `https://api.github.com/users/${username}`
        );
       const data=await response.json();
       setUser(data);
       console.log(data);
    }
    return(
        <div className="container">
            <h1>GithubProfileFetcher</h1>
            <input type="text" placeholder="enter github Username"  value={username} onChange={(e)=>setUsername(e.target.value)}></input>
            <button onClick={fetchUser}>Search</button>
            {
                user &&(
                    <div className="card">
                        <img src={user.avatar_url} alt="profile"  width="150"/>
                        <h2>{user.name}</h2>
                        <p>{user.bio}</p>
                        <p>Repositories:{user.public_repos}</p>
                        <p>Followers:{user.followers}</p>
                    </div>
                )
            }
        </div>
    )
}
export default Github;