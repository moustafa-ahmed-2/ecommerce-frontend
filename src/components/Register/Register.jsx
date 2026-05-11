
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


async function register(values){


    try {

        setIsLoading(true)

 const {data} =  await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`  ,values)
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
name:yup.string().required(  "name is required").min(3 , "minLength is 3" ).max(15 , "maxLength is 15")   ,
email:yup.string().required(  "email is required").email(),
password:yup.string().required( "password is required").matches(/^[A-Z][a-z]{4,10}$/,"password must be a capitalize"),
rePassword:yup.string().required(  "rePassword is required").oneOf([yup.ref("password")] , "password and rePassword not matches "  ),
phone:yup.string().required(  "phone is required").matches(/^01[0125][0-9]{8}$/,"phone must be Egyptioan number"),

})






  const formik =   useFormik(

        {

 


            initialValues:{
          
            name:"" , 
            email:"" ,
            password:"" , 
            rePassword:"",
            phone:"" ,  
                 
        },
        
                    onSubmit:register , 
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
                    <input    onBlur={formik.handleBlur} value={formik.values.name} onChange={formik.handleChange} type="text" name="name" id="name" className="block py-2.5 px-0 w-full text-sm text-none bg-transparent border-0 border-b-2 border-default-medium appearance-main focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
                    <label for="name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">name </label>
                </div>
    
    
{formik.errors.name && formik.touched.name &&
 <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
 <span>  {formik.errors.name} </span>
</div>


}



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




               <div className="relative z-0 w-full mb-5 group">
                    <input onBlur={formik.handleBlur} value={formik.values.rePassword} onChange={formik.handleChange} type="password" name="rePassword" id="rePassword"
                     className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
                    <label for="rePassword"
                     className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">rePassword</label>
                </div>


  
{formik.errors.rePassword && formik.touched.rePassword &&
 <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
 <span>  {formik.errors.rePassword} </span>
</div>


}





    <div className="relative z-0 w-full mb-5 group">
                    <input onBlur={formik.handleBlur} value={formik.values.phone} onChange={formik.handleChange}  type="tel" name="phone" id="phone"
                     className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " required />
                    <label for="phone"
                     className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">phone</label>
                </div>

 
{formik.errors.phone && formik.touched.phone &&
 <div class="p-4 mb-4 text-sm text-red-500 rounded-base bg-danger-soft" role="alert">
 <span>  {formik.errors.phone} </span>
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
