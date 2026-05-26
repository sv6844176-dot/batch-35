const Propschild=(props)=>{
    return(
        <>
        <p>{props.key1}</p>
        <p>{props.key2}</p>
        <p>{props.key3}</p>
        {
            props.key4? <p>{props.key1}</p>:<p>{props.key2}</p>
        }
        {
            !props.key4? <p>{props.key1}</p>:<p>{props.key2}</p>
        }
        {
            props.key5.map((element,index)=>{
                return(<p key={index}>{element}</p>)
            })
               
            
        }
        <table border={1} align="center" cellPadding={10} cellSpacing={10}>
            <thead>
                <tr>
                    <th>sid</th>
                    <th>sname</th>
                    <th>sage</th>
                </tr>
            </thead>
            <tbody>
                {
                    props.key6.map((element,index)=>{
                        return(
                            <tr key={index}>
                                <td>{element.sid}</td>
                                <td>{element.sname}</td>
                                <td>{element.sage}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
        </>
    )
}
export default Propschild;