import React from 'react'
import { Navigate } from 'react-router-dom'

const Protectedroute = ({children}) => {



// const IsLogin = localStorage.getItem("isLogin") === "true"; 
// return IsLogin ? children : <Navigate to="/" replace />;


  const IsLogin = localStorage.getItem("isLogin")
  console.log("Islogin",IsLogin)
  return IsLogin ===true ? children : <Navigate to="/" replace />

  
}
export default Protectedroute