
import React, {useState} from "react";
import api from "../services/api";

export default function Signup(){

 const [name,setName] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleSubmit = async(e)=>{

  e.preventDefault();

  await api.post("/auth/signup",{name,email,password});

  alert("Account created");

  window.location="/login";

 };

 return(
  <div className="card">
   <h2>Sign Up</h2>
   <form onSubmit={handleSubmit}>
    <input placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)}/>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
    <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}/>
    <button type="submit">Create Account</button>
    <p style={{textAlign: 'center', marginTop: '10px'}}>
     <a href="/login">Already have account? Login</a>
    </p>
   </form>
  </div>
 );

}
