import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e)=>{

    e.preventDefault();

    setError("");

    const adminEmail = "admin@vk.com";
    const adminPassword = "admin123";

    if(email === adminEmail && password === adminPassword){

      localStorage.setItem("admin","true");

      navigate("/admin/dashboard");

    }else{

      setError("Invalid admin credentials");

    }

  }

  return(

    <div className="container">

      <div className="card">

        <h2>Admin Login</h2>

        <form onSubmit={handleLogin}>

          <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          />

          <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          />

          <button type="submit">Login</button>

        </form>

        {error && <p style={{color:"red"}}>{error}</p>}

      </div>

    </div>

  )

}