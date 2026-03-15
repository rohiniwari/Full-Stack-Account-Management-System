
import React, {useState,useContext} from "react";
import api from "../services/api";
import {AuthContext} from "../context/AuthContext";

export default function Login(){

 const {login} = useContext(AuthContext);

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleSubmit = async(e)=>{

  e.preventDefault();

  const res = await api.post("/auth/login",{email,password});

  login(res.data.token);

  window.location="/dashboard";

 };

 return(
  <div className="card">
   <h2>Login</h2>
   <form onSubmit={handleSubmit}>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
    <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>
    <button type="submit">Login</button>
    <p style={{textAlign: 'center', marginTop: '10px'}}>
     <a href="/signup">Create Account</a>
    </p>
   </form>
  </div>
 );

}
