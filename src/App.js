
import './App.css';

import Header from './component/Headercomponent/Header';
import Nav from './component/Navcomponent/Nav';
import Footer from './component/Footercomponent/footer';
import {Route, Routes} from 'react-router-dom';
import Home from './component/Homecomponent/Home';
import Contact from './component/Contactcomponent/Contact';
import Register from './component/Registercomponent/Register';
import Login from './component/Logincomponent/Login';
import Service from './component/Servicecomponent/Service';
import About from './component/Aboutcomponent/About.js';
import Slider from './component/Slidercomponent/slider';
import Userhome from './component/Userhomecomponent/Userhome';
import Adminhome from './component/Adminhomecomponent/Adminhome';
import Manageuser from './component/Manageusercomponent/Manageuser';
import Logout from './component/Logoutcomponent/Logout.js';
import Verify from './component/Verifycomponent/verify.js';
import ChangePassword from './component/Changepasswordcomponent/Changepassword.js';
import Editprofile from './component/EditComponent/EditProfile.js';
import Editprofilefield from './component/EditComponent/Editprofilefield.js';
import Charity from './component/Charitycomponent/Charity.js';
import AddCategory from './component/AddCategoryComponent/AddCategory.js';
import AddSubCategory from './component/AddSubCategoryComponent/AddSubCategory.js';
import Payment from './component/Paymentcomponent/Payment.js';
import ViewProduct from './component/ViewProductComponent/ViewProduct.js';
import AddProduct from './component/Addproductcomponent/Addproduct.js';
import Products from './component/ViewProductComponent/Products.js';
import ManageCategory from './component/Manageusercomponent/Managecategory.js';
import ManageSubCategory from './component/Manageusercomponent/Managesubcategory.js';
import ManageProduct from './component/Manageusercomponent/Manageproduct.js';
import ManageCharity from './component/Manageusercomponent/ManageCharity.js';
import LiveAuction from './component/Liveauctioncomponent/liveauction.js';







function App() {
  return (
    <>
    {/* 1. Top Header */}
      < Header />

  {/* 2. Navbar (Full Width) */}
      < Nav />
       <Slider />
  {/* 3. Header Slider with Navigation */}
  
  
    

    

  {/* 4. Content Section */}
   
   <Routes>
    <Route path="/" element={<Home />}></Route>
    <Route path="/about" element={<About />}></Route>
    
    <Route path="/contact" element={<Contact />}></Route>
    <Route path="/service" element={<Service />}></Route>
    <Route path="/register" element={<Register />}></Route>
    <Route path="/login" element={<Login />}></Route> 
    <Route path="/logout" element={<Logout />}></Route> 
    <Route path="/user" element={<Userhome />}></Route> 
    <Route path="/admin" element={<Adminhome />}></Route> 
    <Route path="/manageuser" element={<Manageuser />}></Route> 
    <Route path="/verify/:vemail" element={<Verify />}></Route> 
    <Route path="/changepassword" element={<ChangePassword />}></Route>
    <Route path="/editprofile" element={<Editprofile />}></Route>
    <Route path='/editprofilefield' element={<Editprofilefield />}></Route>
    <Route path='/charity' element={<Charity />}></Route>
    <Route path='/addcategory' element={<AddCategory />}></Route>
    <Route path='/addsubcategory' element={<AddSubCategory />}></Route>
    <Route path="/payment/:uid/:amt" element={<Payment />}></Route>
    <Route path="/viewproduct" element={<ViewProduct />}></Route>
    <Route path="/addproduct" element={<AddProduct />}></Route>
    <Route path="/products/:subcatnm" element={<Products />}></Route>
    <Route path="/managecategory" element={<ManageCategory />}></Route>
    <Route path="/managesubcategory" element={<ManageSubCategory />}></Route>
    <Route path="/manageproduct" element={<ManageProduct />}></Route>
    <Route path="/managecharity" element={<ManageCharity />}></Route>
    <Route path="/liveauction" element={<LiveAuction />}></Route>
    


    

    
    



    
   </Routes>
  

 {/* Footer */}
  <Footer />

    
    </>
  );
}

export default App;
