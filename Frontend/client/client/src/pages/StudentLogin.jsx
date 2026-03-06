import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentLogin() {

  const [email,setEmail] = useState("");
  const [error,setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      setError("");

      const res = await axios.get(
        `http://localhost:5000/api/certificates/student/email/${encodeURIComponent(email)}`
      );

      if(res.data.length === 0){
        setError("No certificates found for this email");
        return;
      }

      localStorage.setItem("studentEmail",email);

      navigate("/student/dashboard");

    } catch (err) {

      console.error(err);
      setError("Unable to connect to server");

    }

  };

  return (

    <div style={{padding:"30px"}}>

      <h2>Student Login</h2>

      <input
        type="email"
        placeholder="Enter your registered email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        style={{padding:"10px",width:"350px"}}
      />

      <br/><br/>

      <button onClick={handleLogin} style={{padding:"10px 25px"}}>
        Login
      </button>

      {error && <p style={{color:"red"}}>{error}</p>}

    </div>

  );

}