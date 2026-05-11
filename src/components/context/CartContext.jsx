

import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react'


export const CartContext = createContext()


export default function CartContextProvider({children}) {


    const [cart , setCart] = useState(null);



    async function addToCart(productId) {
        
  const {data} =   await axios.post(`https://ecommerce.routemisr.com/api/v1/cart` , 

{
   productId 
},
{
     headers: {
          token: localStorage.getItem("userToken")
        }
}


  );
        console.log(data);
        
 setCart(data)



    }



        async function displayCart() {
        
  const {data} =   await axios.get(`https://ecommerce.routemisr.com/api/v1/cart` , 

{
    headers: {
          token: localStorage.getItem("userToken")
        }
}

   );
       
        
 setCart(data)



    }
useEffect(() => {
  displayCart()
}, [])




const updateCart = async (productId, count) => {
  try {
    const { data } = await axios.put(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      { count },
      {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      }
    );

    setCart(data);
    console.log(data);
    

  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);
  }
};


const RemoveCart =async (productId)=>{

 const {data} =  await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`
     , {
   headers: {
          token: localStorage.getItem("userToken"),
        }

     })

 setCart(data)


}




    return (
    <CartContext.Provider value={{cart, setCart , addToCart , RemoveCart , displayCart , updateCart  }}>

{children}

    </CartContext.Provider>
  )
}

