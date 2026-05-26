function App(){
    const fruits=["apple","mango","banana"];

    return(
        <ul>
            {
                fruits.map((fruits,index)=>(
                    <li key={index}>{fruits}</li>
                ))
            }
        </ul>
    );
}
export default App;