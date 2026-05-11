



import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function ProductsDet() {
  const [product, setProduct] = useState({});
const {cart , addToCart} = useContext(CartContext)

  const {id} = useParams()
  useEffect(() => {
    const fetchProductDet = async () => {


      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`
      );
      setProduct(data.data);
    };

    fetchProductDet();
  }, [id]);

  return ( 

    <div className="container mx-auto px-4 py-8">
  <div className="flex justify-center">
    
    <div
      key={product?._id}
      className="w-full max-w-md bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden group"
    >
      

      <div className="overflow-hidden flex justify-center items-center bg-gray-100">
        <img
          src={product?.imageCover}
          alt={product?.title}
          className="w-60 h-72 object-contain  transition duration-300"
        />
      </div>

      
      <div className="p-5">
        
        
        <h3 className="text-xl font-semibold line-clamp-2">
          {product?.title}
        </h3>

     
        <p className="text-gray-500 text-sm mt-2">
          Quantity: {product?.quantity}
        </p>

       
        <div className="flex justify-between items-center mt-4">
          <span className="text-green-600 font-bold text-xl">
            {product?.price} EGP
          </span>

          <span className="text-yellow-500 font-medium">
            ⭐ {product?.ratingsAverage || 0}
          </span>
        </div>

      
        <button onClick={()=>addToCart(product?._id)} 
        className="mt-5 w-full bg-main cursor-pointer text-white py-3 rounded-xl hover:bg-blue-700 transition duration-300">
          Add to Cart
        </button>
      </div>
    </div>

  </div>
</div>



  );
}
