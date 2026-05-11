





import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { CartContext } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      setProducts(data.data);
    };

    fetchProducts();
  }, []);



const {cart, addToCart } = useContext(CartContext)

  return (
    <div className="container mx-auto px-4 py-10">
      
    
      <h1 className="text-3xl font-bold mb-8 text-center">
        Our Products
  



      </h1>
 

   
      <div className="grid gap-6 cursor-pointer sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        
        {products.map((pro) => (
     
     <div key={pro._id}>


<Link to={`/productDet/${pro._id}`}>

 <div
         key={pro._id}
         className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
       >
        
         <div className="overflow-hidden flex justify-center items-center">
           <img
             src={pro.imageCover}
             alt={pro.title}
             className="w-52 h-64   object-top group-hover:scale-110 transition duration-300"
           />
         </div>

        
         <div className="p-4">
           <h3 className="text-lg font-semibold line-clamp-1">
             {pro.title}
           </h3>

           <p className="text-gray-500 text-sm mt-1">
             Quantity: {pro.quantity}
           </p>

           <div className="flex justify-between items-center mt-3">
             <span className="text-green-600 font-bold text-lg">
               {pro.price} EGP
             </span>

             <span className="text-yellow-500 font-medium">
               ⭐ {pro.ratingsAverage}
             </span>
           </div>

        








      





         </div>
       </div>


</Link>


    <button onClick={ ()=> addToCart(pro._id)}
    
    
    className="mt-4 btn w-full bg-main cursor-pointer text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Add to Cart
              </button>


        </div>




        ))}
      </div>
    </div>
  );
}