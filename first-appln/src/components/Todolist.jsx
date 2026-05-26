import { useRef,useState } from "react";
function list(){
    const task=["study","gym","coding"];
    const username=useRef();
    const [data, setData]=useState(" ");
    const app_dev=()=>{
         setData(task.current.value);
    }

    return(
        <div>
            <h1>Todo list</h1>
            <input type="text" ref={username} placeholder="enter task" />
            {
                task.map((task,index)=>(
                    <p key={index}>{task}</p>
                ))
            }

            <button onClick={app_dev}>click me</button>
            <h2>{data}</h2>
        </div>
    )
}
export default list;