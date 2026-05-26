import Propschild from "./Propschild"
const Parent=()=>{
     
    return(
        <Propschild key1={"hello"} key2={"vasu"} key3={100} key4={true} key5={[10,20,30,40,50]}
        
        
            key6={[{"sid":111,"sname":"sone","sage":20},
            {"sid":111,"sname":"sone","sage":20},
            {"sid":222,"sname":"stwo","sage":20},
            {"sid":111,"sname":"sone","sage":20},
            {"sid":111,"sname":"sone","sage":20},
            {"sid":111,"sname":"sone","sage":20} ]}>
            

        </Propschild>
    )
}
export default Parent;