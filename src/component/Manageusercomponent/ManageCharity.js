import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { __charityapiurl } from "../../API_URL";



function ManageCharity()
{

    const navigate = useNavigate();
    const [users, setUsers]= useState([]);

    useEffect(()=>{
        axios.get(__charityapiurl+"fetch").then((response)=>{
            setUsers(response.data)
        }).catch((error)=>{
            console.log("data fetching failed");
        })
    },[users])

    return(
        <>
        <section class="content-area" style={{"textAlign":"justify"}}>
    <div class="container">
      <h2>Manage Charity Details</h2>
      <div class="table-responsive">
      <table class="table table-bordered table-hover">
        <thead class="table-dark">
        <tr>
            <th>Reg.Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Amount</th>
            <th>Info</th>
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
            {
              users.map((row ,index)=>(  
        <tr key={row._id}>
            <td>{row._id}</td>
            <td>{row.name}</td>
            <td>{row.email}</td>
            <td>{row.amount}</td>
            <td>{row.info}</td>
            
        
            <td> 
            <button type="button" class="btn btn-danger">DELETE</button>
            </td>
        </tr> 
        ))
        }
         </tbody>   
        
      </table>
    </div>
    </div>
</section>

        </>
    )
}

export default ManageCharity;