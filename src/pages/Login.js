import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const Login = () => {
  // function Login(){  
  const navigate = useNavigate();                              
  const[email,setemail] = useState("")
    const[password,setpassword] = useState("")
    
                                     
    const handleLogin=async()=>{
try{   
   const response = await axios.post("http://localhost:8000/login",{
    email,
     password                                    
    })
    if (response.data.message === "Login successful")
    // if(response.data.success === true)
      {
          localStorage.setItem("isLogin", "true");  //localstorage
          navigate("/ViewStudent");
    }
    else{
      alert("Invalid email or password");

    }
  }
    catch(err){
      alert("not")
    }

    }
  

  return (
    <div className='w-50 ms-5'>
        <h1>LOGIN</h1>
        <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e)=>setemail (e.target.value)}></input>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1" onChange={(e)=>setpassword (e.target.value)}></input>
  </div>
  <button type="submit" class="btn btn-primary" onClick={(e)=>
  {
    e.preventDefault()
    handleLogin()
    }
    }>Login</button>
</form>
    </div>
  )
}

export default Login


