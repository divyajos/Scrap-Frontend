import axios from "axios";
import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { __userapiurl } from "../../API_URL";

 
function Verify()
{  const params = useParams();
     
  useEffect(()=>{
    axios.get(__userapiurl+"fetch",{
     params:{"email":params.vemail}
  }).then((response)=>{
    if(response.data[0].__v==0)
    {
        var userDetails = {"condition_obj":{"email":params.vemail},"content_obj":{"status":1,"__v":1}};
        axios.patch(__userapiurl+"update",userDetails).then((response)=>{
          console.log("user verify successfuly")
        })
    }
  })
  },[])
     return (
      <>
      <Navigate to ='/login'/>
      </>
     )
}
export default Verify;