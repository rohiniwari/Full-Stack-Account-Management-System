
import React, {useEffect,useState} from "react";
import api from "../services/api";

export default function Dashboard(){

 const [balance,setBalance] = useState(0);

 useEffect(()=>{

  const fetchBalance = async()=>{
   const res = await api.get("/account/balance");
   setBalance(res.data.balance);
  };

  fetchBalance();

 },[]);

 return(
  <div className="card">
   <h2>Dashboard</h2>
   <h3 className="balance">Current Balance: ₹{balance}</h3>
   <div className="links">
    <a href="/sendmoney">Send Money</a>
    <a href="/statement">Account Statement</a>
   </div>
  </div>
 );

}
