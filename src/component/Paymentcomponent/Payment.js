import { Navigate , useParams } from 'react-router-dom';
import { useState , useEffect } from 'react';
import { __userapiurl } from '../../API_URL';
import axios from 'axios';

function Payment()
{
    
    
    const params = useParams(); 
    const email = params.uid;
    const amount = params.amt;
    const name =params.name;
    const [output, setOutput] = useState();

    	
    useEffect(()=>{
       var userDetails={"name":name,"amount":amount,"email":email}
    
    
        axios.post(+"save",userDetails).then((response)=>{
            setOutput("user save succesfully");
        
        }).catch((error)=>{
            setOutput("user save is filled please try again");
        });

    

    },[]);

    return(
        <div>
            <h1>success</h1>
            <p>Email: {email} </p>
            <p>Amount: {amount}</p> 
        
        </div>
    )
}

export default Payment;


