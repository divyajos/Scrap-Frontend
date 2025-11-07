import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { __categoryapiurl } from "../../API_URL";



function ManageCategory()
{
    const navigate = useNavigate();
    const [category, setCategory]= useState([]);

    useEffect(()=>{
        axios.get(__categoryapiurl+"fetch").then((response)=>{
            setCategory(response.data)
        }).catch((error)=>{
            console.log("data fetching failed");
        })
    },[category])

    return(
        <>
        <section class="content-area" style={{"textAlign":"justify"}}>
    <div class="container">
      <h2>Manage Category Details</h2>
      <div class="table-responsive">
      <table class="table table-bordered table-hover">
        <thead class="table-dark">
        <tr>
            <th>Reg.Id</th>
            <th>Category Name</th>
            <th>Category Icon Name</th>
            <th>Info</th>
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
            {
              category.map((row ,index)=>(  
        <tr key={row._id}>
            <td>{row._id}</td>
            <td>{row.catnm}</td>
            <td>{row.caticonnm}</td>
            <td>{row.info}</td>
            
        
            <td> 
            <button type="button" class="btn btn-warning">Edit</button>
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

export default ManageCategory;