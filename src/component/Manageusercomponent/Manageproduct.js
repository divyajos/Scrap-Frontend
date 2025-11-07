import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { __productapiurl } from "../../API_URL";



function ManageProduct()
{

    const navigate = useNavigate();
    const [output, setOutput] = useState("");
    const [productDetails, setProductDetails] = useState([]);

    useEffect(()=>{
        axios.get(__productapiurl+"fetch").then((response)=>{
            setProductDetails(response.data)
        }).catch((error)=>{
            setOutput(error)
        })
    },[]);

    const deleteProduct = (_id)=>{
        axios.delete(__productapiurl+"delete",{params:{"_id":_id}}).then((response)=>{
            alert("product deleted successfully")
        }).catch((error)=>{
            alert("product deleted failed")
        })
    };

    



    return(
        <>
        <section class="content-area" style={{"textAlign":"justify"}}>
    <div class="container">
      <h2>My Product Details</h2>
      <div class="table-responsive">
      <table class="table table-bordered table-hover">
        <thead class="table-dark">
        <tr>
            <th>Product.Id</th>
            <th>Product Name</th>
            <th>Category</th>
            <th>Base Price</th>
            <th>Description</th>
            <th>Address</th>
            <th>Bid Start-Date</th>
            <th>Bid End-Date</th>
            {/* <th>Status</th> */}
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
            {
              productDetails.map((row)=>(  
        <tr key={row._id}>
            <td>{row._id}</td>
            <td>{row.pname}</td>
            <td>{row.catnm}-{row.subcatnm}</td>
            <td>{row.pbaseprice}</td>
            <td>{row.description}</td>
            <td>{row.city}, {row.address}</td>
            <td>{row.info}</td>
            <td>{row.enddate}</td>
            {/* <td></td> */}
            <td>
                <button type="button" class="btn btn-danger" onClick={()=> deleteProduct(row._id,'delete')}>DELETE</button>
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
};

export default ManageProduct;