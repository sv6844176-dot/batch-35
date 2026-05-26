import Child2 from "./Child2"
import { useState } from "react";
const Parent2=()=>{
    const[msg,setMsg]=useState("hello");
    const[bool,setBool]=useState(true);
    const[arr,setArr]=useState([10,20,30,40,50]);
    const[students,setStudents]=useState([{"name":"vasu","age":21,"course":"html"},
                                         {"name":"sumanth","age":22,"course":"java"},
                                         {"name":"sriyank","age":23,"course":"python"}
   ] );
    
    return(
        <Child2 msg={msg} bool={bool} arr={arr} students={students}></Child2>
    )

}
export default Parent2;
