function App(){
    const isLogin=true;
    return(
        <div>
            {
                 isLogin?  <h1>welcome</h1>:<h1>Please Login</h1>
            }
        </div>
    );
}
export default App;