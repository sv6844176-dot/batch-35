const Child3=({msg,arr,num,students})=>{
    return(
        <>
       <p>{msg}</p>

       {
        arr.map((element,index)=>{
           return(<p key={index}>{element}</p>)
        })
       }

       <p>{num}</p>

       <table border={1} cellPadding={10} cellSpacing={10} align="center">
        <thead>
            <tr>
                <th>name</th>
                <th>age</th>
                <th>course</th>
            </tr>
        </thead>
        <tbody>
            {
                students.map((element,index)=>{
                    return(
                        <tr key={index} >
                            <td>{element.name}</td>
                            <td>{element.age}</td>
                            <td>{element.course}</td>
                        </tr>
                    )
                })
            }
        </tbody>
       </table>
       </>
    )
}
export default Child3;