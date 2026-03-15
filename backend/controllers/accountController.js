
import {supabase} from "../config/supabaseClient.js";

export const getBalance = async(req,res)=>{

 const {data} = await supabase
 .from("users")
 .select("balance")
 .eq("id",req.user.id)
 .single();

 res.json(data);

};

export const transferMoney = async(req,res)=>{

 const {receiverEmail,amount} = req.body;
 const senderId = req.user.id;

 const {data:sender} = await supabase
 .from("users")
 .select("*, transactions(*)")
 .eq("id",senderId)
 .single(); 

 if(sender.balance < amount){
  return res.status(400).json({message:"Insufficient balance"});
 }

 const {data:receiver} = await supabase
 .from("users")
 .select("*")
 .eq("email",receiverEmail)
 .single();

 if(!receiver){
  return res.status(404).json({message:"Receiver not found"});
 }

 await supabase.from("users")
 .update({balance: sender.balance - amount})
 .eq("id",senderId);

 await supabase.from("users")
 .update({balance: receiver.balance + Number(amount)})
 .eq("id",receiver.id);

 await supabase.from("transactions").insert([
  {sender_id:senderId,receiver_id:receiver.id,amount,transaction_type:"debit"},
  {sender_id:senderId,receiver_id:receiver.id,amount,transaction_type:"credit"}
 ]);

 res.json({message:"Transfer successful"});

};

export const getStatement = async(req,res)=>{

 const userId = req.user.id;

 const {data:txs} = await supabase
 .from("transactions")
 .select("id, created_at, amount, transaction_type, sender_id, receiver_id, sender (name), receiver (name)")
 .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
 .order("created_at",{ascending:false});

 const data = txs.map(t => ({
  ...t,
  senderName: t.sender.name || 'You',
  receiverName: t.receiver.name || 'You',
 }));

 res.json(data);

};
