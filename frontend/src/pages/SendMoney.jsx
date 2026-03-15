
import React, {useState} from "react";
import api from "../services/api";

export default function SendMoney(){

 const [receiverEmail,setReceiverEmail] = useState(""); 
 const [amount,setAmount] = useState(""); 

 const handleSubmit = async(e)=>{

  e.preventDefault();

  await api.post("/account/transfer",{
   receiverEmail:receiverEmail,
   amount:Number(amount)
  }); 

  alert("Transfer successful");

 };

 return(
  <div className="card">
   <h2>Send Money</h2>
   <form onSubmit={handleSubmit} className="send-form">
    <input placeholder="Receiver Email" value={receiverEmail} onChange={e=>setReceiverEmail(e.target.value)}/>
    <input type="number" placeholder="Amount (₹)" value={amount} onChange={e=>setAmount(e.target.value)}/>
    <button type="submit">Send Money</button>
   </form>
  </div>
 );

}
