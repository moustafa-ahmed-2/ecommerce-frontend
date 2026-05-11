

import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import Logo from  "../../images/freshcart-logo.svg";

import { FaFacebook , FaFacebookMessenger  , FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { CartContext } from "../context/CartContext";


// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   const { userToken, setUserToken, loading } = useContext(UserContext)

//  const navigate =  useNavigate()

// const logout = ()=>{

// localStorage.removeItem("userToken");
// setUserToken(null);
// navigate("/login")


// }



// const {cart} = useContext(CartContext)
// console.log(cart);


// if (loading) return <div>Loading........</div>;
//   return (
   


//  <nav className="bg-gray-100   px-6 py-4 fixed top-0 left-0 w-full z-50  ">
//       <div className="flex items-center gap-4">


//         <h1 className="text-xl font-bold">

//  <img className="mx-2" src={Logo} alt="" />

//         </h1>



// {userToken ? (

//   <div className="hidden md:flex items-center justify-between w-full">

//     {/* Links */}
//     <div className="flex gap-8 mx-4">
//       <Link to="/home">Home</Link>
//       <Link to="/brands" className="hover:text-blue-400">Brands</Link>
//       <Link to="/products" className="hover:text-blue-400">Products</Link>
//       <Link to="/contact" className="hover:text-blue-400">Contact</Link>
//       <Link to="/cart" className="hover:text-blue-400">Cart {cart?.numOfCartItems} </Link>
//       <Link to="/categories" className="hover:text-blue-400">Categories</Link>
//     </div>


// <div className="flex items-center gap-6">
//   <div className="flex gap-2 ">
  
// <FaFacebook />
// <FaFacebookMessenger/>
// <FaLinkedin/>
// <FaYoutube/>

// </div>
//     <button
//       onClick={logout}
//       className="text-red-500 cursor-pointer hover:text-red-700"
//     >
//       Logout
//     </button>

// </div>




// {/* 

// import { FaFacebook } from "react-icons/fa";
// import { FaFacebookMessenger } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa6";
// import { FaYoutube } from "react-icons/fa";

// */}




//   </div>

// ) : (

//   <div className="hidden md:flex gap-4">
//     <Link to="/register" className="hover:text-blue-400">Register</Link>
//     <Link to="/login" className="hover:text-blue-400">Login</Link>
//   </div>

// )}

















//         {/* Desktop Menu */}
      
     

//         {/* Hamburger */}
//         <button
//           className="md:hidden"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           ☰
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden mt-4 flex flex-col space-y-4">
//           <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
//           <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
//           <Link to="/services" onClick={() => setIsOpen(false)}>Services</Link>
//           <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
//         </div>
//       )}
//     </nav>
   



//   );
// }

















export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { userToken, setUserToken, loading } = useContext(UserContext);
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  const logout = () => {
    localStorage.removeItem("userToken");
    setUserToken(null);
    navigate("/login");
  }

  // Show loading at the very beginning
  if (loading) {
    return <div className="bg-gray-100 px-6 py-4 fixed top-0 left-0 w-full z-50">
      Loading...
    </div>;
  }

  return (
    <nav className="bg-gray-100 px-6 py-4 fixed top-0 left-0 w-full z-50">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold">
          <img className="mx-2" src={Logo} alt="" />
        </h1>

        {userToken ? (
          <div className="hidden md:flex items-center justify-between w-full">
            {/* Links */}
            <div className="flex gap-8 mx-4">
              <Link to="/home">Home</Link>
              <Link to="/brands" className="hover:text-blue-400">Brands</Link>
              <Link to="/products" className="hover:text-blue-400">Products</Link>
              <Link to="/contact" className="hover:text-blue-400">Contact</Link>
              <Link to="/cart" className="hover:text-blue-400">Cart {cart?.numOfCartItems}</Link>
              <Link to="/categories" className="hover:text-blue-400">Categories</Link>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex gap-2">
                <FaFacebook />
                <FaFacebookMessenger />
                <FaLinkedin />
                <FaYoutube />
              </div>
              <button onClick={logout} className="text-red-500 cursor-pointer hover:text-red-700">
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex gap-4">
            <Link to="/register" className="hover:text-blue-400">Register</Link>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
          </div>
        )}

        {/* Hamburger button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4">
          <Link to="/home" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/brands" onClick={() => setIsOpen(false)}>Brands</Link>
          <Link to="/products" onClick={() => setIsOpen(false)}>Products</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
          <Link to="/categories" onClick={() => setIsOpen(false)}>Categories</Link>
          
          {!userToken && (
            <>
              <Link to="/register" onClick={() => setIsOpen(false)}>Register</Link>
              <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
            </>
          )}
          
          {userToken && (
            <button onClick={() => { logout(); setIsOpen(false); }} className="text-red-500 text-left">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}