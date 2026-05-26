import { useState } from "react";
import Child3 from "./Child3";
const Parent3=()=>{
    const[msg,setMsg]=useState("hello");
    const[arr,setArr]=useState([10,20,30,40,50]);
    const[num,setNum]=useState(100);
    const[students,setStudents]=useState([{"name":"vasu","age":20,"course":"java"},
                                           {"name":"sumanth","age":21,"course":"python"},
                                           {"name":"sriyank","age":22,"course":"datascience"}

    ])
    

    return(
        <Child3 msg={msg} arr={arr} num={num}  students={students}></Child3>
    )
}
export default Parent3;