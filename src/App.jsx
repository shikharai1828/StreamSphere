
import React from "react"; 
import "@fortawesome/fontawesome-free/css/all.min.css";


import Navbar from "./component/NavBar";
import Web_Series from "./pages/Web_Series";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Contact from "./pages/Contact"
import Pricing from "./pages/Pricing"
import FormState from "./component/StateManagement/FormState";
import Watchlist from "./pages/Watchlist";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

const App = () => {
  return (
    <>
      <div>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Movies/>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/price" element={<Pricing/>}/>
          <Route path ="/webseries" element={<Web_Series/>}/>
          <Route path ="/watchlist" element={<Watchlist/>}/>
          <Route path="/signin" element={< SignIn/>}/>
          <Route path="/signup" element={<SignUp/>}/>
         
        </Routes>

       
      </div>
    </>
  );
}
export default App;