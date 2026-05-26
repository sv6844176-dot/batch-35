const Child2=(props)=>{
    return(
        <>
          <p>{props.msg}</p>
          {
            props.bool ? <p>hello</p>:<p>welcome</p>
            
          }
          {
            !props.bool? <p>vasu</p>:<p>sumanth</p>
          }
          {
            props.arr.map((element,index)=>{
                return(<p key={index}>{element}</p>)
            })
          }

          <table border={1} align="center" cellPadding={10} cellSpacing={10}>
            <thead>
                <tr>
                    <th>name</th>
                    <th>age</th>
                    <th>course</th>
                </tr>
            </thead>
            <tbody>
                {
                props.students.map((element,index)=>{
                     return(
                       < tr key={index}>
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
export default Child2;