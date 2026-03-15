
import React, {useEffect,useState} from "react";
import api from "../services/api";

export default function Statement(){

 const [transactions,setTransactions] = useState([]);

 useEffect(()=>{

  const load = async()=>{
   const res = await api.get("/account/statement");
   setTransactions(res.data);
  };

  load();

 },[]);

 return(
  <div className="card">
   <h2>Account Statement</h2>
   <table>
    <thead>
     <tr>
      <th>Date</th>
      <th>Type</th>
      <th>Amount</th>
      <th>From</th>
      <th>To</th>
      <th>Balance After</th>
     </tr>
    </thead>
    <tbody>
     {transactions.map((t)=>(
      <tr key={t.id}>
       <td>{new Date(t.created_at).toLocaleDateString()}</td>
       <td className={t.transaction_type}>{t.transaction_type.toUpperCase()}</td>
       <td>₹{t.amount}</td>
       <td>{t.senderName}</td>
       <td>{t.receiverName}</td>
       <td>{t.balanceAfter}</td>
      </tr>
     ))}
    </tbody>
   </table>
  </div>
 );

}
