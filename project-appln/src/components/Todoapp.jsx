import { useState } from "react";
const Todoapp=()=>{

    const[task,setTask]=useState("");
    const[todoapp,setTodoapp]=useState("");

    const addtask=()=>{
        if(task===""){
            return;
        }
        setTodoapp([...todoapp,task]);
        setTask(" ");
    }
    const deletetask=(indexValues)=>{
        const newtodoapp=prerenderToNodeStream.filter()
    }

    return(
        <div>
            <input type="text" placeholder="enter task" value={task} onChange={(e)=>setTask(e.target.value)} /> <br />
        </div>
    )
}
export default Todoapp;