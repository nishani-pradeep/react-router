import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

    const [userName, setUserName] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

   const handleLogin=(e)=>{
    e.preventDefault();
      
    if(userName === "admin" && password === "password"){
        localStorage.setItem("isAuthenticated", "true");
        navigate("/dashboard");
    }else{
        alert("Invalid credentials");
    }
   }

   return (
    <div>
        <h2>Login Page</h2>
        <form onSubmit={handleLogin}>
            <input 
                type="text" 
                placeholder="Username" 
                value={userName} 
                onChange={(e) => setUserName(e.target.value)} 
            />
            <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
            />
            <button type="submit">Login</button>
        </form>
    </div>
   )
}


export default Login;