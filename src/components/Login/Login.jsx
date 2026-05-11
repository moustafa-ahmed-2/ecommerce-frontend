


import axios from 'axios'
import { useFormik } from 'formik'
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as yup from "yup"
import { UserContext } from '../context/UserContext'


export default function Register() {
const [apiError , setApiError] = useState("")
const [Loading , setIsLoading] = useState(false)

const navigate =  useNavigate()

const {setUserToken} =useContext(UserContext)





async function login(values){


    try {

        setIsLoading(true)

 const {data} =  await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`  ,values)

console.log(data);


localStorage.setItem("userToken" , data.token)
setUserToken(data.token)
       

 navigate("/home")

    } catch (error) {
        console.log(error.response?.data?.message );
   setIsLoading(false)       
        setApiError("error" , error.response.data.message )

    }


 
   
    
}

     let validationSchema = yup.object().shape({


email:yup.string().required(  "email is required").email(),
password:yup.string().required( "password is required").matches(/^[A-Z][a-z]{4,10}$/,"password must be a capitalize"),

})






  const formik =   useFormik(

        {

 


            initialValues:{
          
            
            email:"" ,
            password:"" , 
            
                 
        },
        
                    onSubmit:login , 
                    validationSchema
        
        },


    )






    return (
        <div className='m-20'>




            <form className="max-w-md mx-auto mt-7"  onSubmit={formik.handleSubmit}  >

  {apiError  ?    <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
  <span> {apiError}   </span>
</div>
   : ""   }





                <div className="relative z-0 w-full mb-5 group">
                    <input onBlur={formik.handleBlur}   value={formik.values.email} onChange={formik.handleChange} type="email" name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
                    <label for="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Email address</label>
                </div>


  
{formik.errors.email && formik.touched.email &&
 <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
 <span>  {formik.errors.email} </span>
</div>


}






                <div className="relative z-0 w-full mb-5 group">
                    <input  onBlur={formik.handleBlur}  value={formik.values.password} onChange={formik.handleChange} type="password" name="password" id="password"
                     className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
                    <label for="password"
                     className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">password</label>
                </div>


   
{formik.errors.password && formik.touched.password &&
 <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
 <span>  {formik.errors.password} </span>
</div>


}





{Loading ?  "Loading....." : 

<div className='text-center'>

   <button 
                type="submit" 
                className="bg-main text-white cursor-pointer bg-brand text-center block box-border border mx-auto
                border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium 
                shadow-xs rounded-2xl font-medium leading-5 rounded-base text-sm px-4 py-2.5 
                focus:outline-none">
 
    Submit



                </button>
           
           
</div>

}


             

           
            </form>


        </div>
    )
}


