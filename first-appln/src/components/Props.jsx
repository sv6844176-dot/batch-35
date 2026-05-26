import { useRef,useState } from "react";
import user from "./Components";

function User(props){
    return(
        <h1>{props.name}</h1>
    );
    
}
function App (){
     const username = useRef();
     const [data,setData]=useState(" ");
    const Props_dev=()=>{
        setData(username.current.value);
        
    }
    return(
        <div>
             <input type="text" ref={username} placeholder="Enter name"/>
            <User name="vasu"/>
            <User name="sumanth"/>
            <button onClick={Props_dev}>click me</button>
            <h2>{data}</h2>
        </div>
    );
}
export default App;