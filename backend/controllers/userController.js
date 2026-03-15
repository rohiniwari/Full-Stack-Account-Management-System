
import {supabase} from "../config/supabaseClient.js";

export const getUsers = async(req,res)=>{

 const {data,error} = await supabase
 .from("users")
 .select("id,name,email");

 if(error) return res.status(400).json(error);

 res.json(data);

};
