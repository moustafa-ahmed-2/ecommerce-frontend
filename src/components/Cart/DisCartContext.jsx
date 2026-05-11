

import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function DisCartContext() {

  const { cart, updateCart , RemoveCart } = useContext(CartContext)

  if (!cart?.data?.products?.length) {
    return <h2 className="text-center mt-10">Cart is empty</h2>
  }

  return (
    
<div>
  .
    <div className="mt-16 container mx-auto">

      <div className="relative overflow-x-auto shadow-md rounded-lg">

        <table className="w-full text-sm text-left">

          {/* HEADER */}
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3">Qty</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>

            {cart?.data?.products.map((item) => (

              <tr key={item._id} className="border-b">

                {/* IMAGE */}
                <td className="px-6 py-4">
                  <img
                    src={item.product.imageCover}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                {/* TITLE */}
                <td className="px-6 py-4 font-semibold">
                  {item.product.title}
                </td>

          
                <td className="px-6 py-4">

                  <div className="flex items-center gap-2">

                    <button
                      onClick={() =>
                        updateCart(item.product._id, item.count - 1)
                      }
                      className="w-6 h-6  cursor-pointer bg-red-500 text-white rounded"
                    >
                      -
                    </button>

                    <span>{item.count}</span>

                    <button
                      onClick={() =>
                        updateCart(item.product._id, item?.count + 1)
                      }
                      className="w-6 cursor-pointer h-6 bg-green-500 text-white rounded"
                    >
                      +
                    </button>

                  </div>

                </td>

                {/* PRICE */}
                <td className="px-6 py-4">
                  {item.price} EGP
                </td>

                {/* REMOVE */}
                <button onClick={()=>RemoveCart(item.product._id)} className="px-6 py-4 text-red-500 cursor-pointer">
                  Remove
                </button>

              </tr>

            ))}

          </tbody>
      
      
      
      
      
        </table>

      </div>

     
      <div className="mt-6 text-right text-xl font-bold">
        Total: {cart.data.totalCartPrice} EGP
      </div>

    </div>

</div>

  )
}