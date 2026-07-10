import { useEffect,useState} from "react";
const Liveauto=()=>{

    const[users,setUsers]=useState([]);
    const[search,setSearch]=useState("");
    const[filteredUsers,setFilteredUsers]=useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
            setUsers(data)
        });
    },[]);
    useEffect(()=>{
        if(search===""){
            setFilteredUsers([]);
        }else{
            const result=users.filter((user)=>
              user.name.toLowerCase().includes(search.toLowerCase())
            );
            setFilteredUsers(result);
        }
    },[search,users])
       

   return(
    <div className="container">
        <h1>live autocomplete search</h1>
        <input type="text" placeholder="Search user" onChange={(e)=>setSearch(e.target.value)} />
              
           <div className="user-list">
            {
                filteredUsers.map((user)=>(
                    <div className="usercard" key={user.id}>{user.name}</div>
                ))
            }
           </div>
       
    </div>
   )
   
}
export default Liveauto;