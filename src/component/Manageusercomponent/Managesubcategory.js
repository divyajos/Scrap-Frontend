import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { __subcategoryapiurl } from "../../API_URL";




function ManageSubCategory()
{
    const navigate = useNavigate();
    const [subcategory, setSubCategory]= useState([]);

    useEffect(()=>{
        axios.get(__subcategoryapiurl+"fetch").then((response)=>{
            setSubCategory(response.data)
        }).catch((error)=>{
            console.log("data fetching failed");
        })
    },[subcategory])

    return(
        <>
        <section class="content-area" style={{"textAlign":"justify"}}>
    <div class="container">
      <h2>Manage Sub-Category Details</h2>
      <div class="table-responsive">
      <table class="table table-bordered table-hover">
        <thead class="table-dark">
        <tr>
            <th>Reg.Id</th>
            <th>Category Name</th>
            <th>SubCategory Name</th>
            <th>SubCategory Icon Name</th>
            <th>Description</th>
            <th>Info</th>
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
            {
              subcategory.map((row ,index)=>(  
        <tr key={row._id}>
            <td>{row._id}</td>
            <td>{row.catnm}</td>
            <td>{row.subcatnm}</td>
            <td>{row.subcaticonnm}</td>
            <td>{row.description}</td>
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

export default ManageSubCategory;