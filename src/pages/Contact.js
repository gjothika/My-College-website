import React from 'react'
import { useState } from 'react';
import axios from 'axios';

// const Contact = () => {

  function Contact(){
    const[name,setname]=useState("")
    const[email,setemail]=useState("")
    const[phone,setphone]=useState("")
    const[message,setmessage]=useState("")
     const handleSubmit=async()=>{

    try{
      const response = await axios.post("http://localhost:8000/submit",{
      name:name,
      email:email,
      phone:phone,
      message:message
    })
    setname("")
    setemail("")
    setphone("")
    setmessage("")
    alert("Send Us");
  }
   
    catch(err){
    console.log(err)
    alert("Something went wrong!");
  }
  finally{
    console.log("api function");
  }
  }
  
  return (
    <div>
        <h1 className="contact">CONTACT US</h1>

<div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
  <div className="col">
    <div className="card h-100">
      {/* <img src="..." className="card-img-top" alt="..."></img> */}
      <div className="card-body">
        <h4 className="card-title">PHONE</h4>
        <p className="card-text">04633-292140, 8012520500, 8012520430</p>
      </div>
    </div>
  </div>
  <div className="col">
    <div className="card h-100">
      {/* <img src="..." className="card-img-top" alt="..."></img> */}
      <div className="card-body">
        <h4 className="card-title">LOCATION</h4>
        <p className="card-text">J.P. College of Engineering, 
            College Road,<br></br> Ayikudi,  Tenkasi,
            Tirunelveli District,  <br></br>Tamilnadu, INDIA - 627 852.</p>
      </div>
    </div>
  </div>
  <div className="col">
    <div className="card h-100">
      {/* <img src="..." className="card-img-top" alt="..."></img> */}
      <div className="card-body">
        <h4 className="card-title">EMAIL</h4>
        <p className="card-text">principal@jpcoe.ac.in<br></br>www.jpce.ac.in</p>
      </div>
    </div>
  </div>
 </div>


 <div className="mb-4 ms-5 mx-auto w-50 ">
  <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Name*" value={name} onChange={(e)=>setname(e.target.value)}></input>
</div>
<div className="mb-4 ms-5 mx-auto w-50">
  <input type="text" className="form-control" id="formGroupExampleInput2" placeholder="Your Email*" value={email} onChange={(e)=>setemail(e.target.value)}></input>
</div>
<div className="mb-4 ms-5 mx-auto w-50">
  <input type="text" className="form-control" id="formGroupExampleInput" placeholder="Phone*" value={phone} onChange={(e)=>setphone(e.target.value)}></input>
</div>
<div className="mb-4 ms-5 mx-auto w-50">
  <textarea className="form-control" placeholder="Message*" id="floatingTextarea2" style={{height: "100px"}} value={message} onChange={(e)=>setmessage(e.target.value)}></textarea>
</div>
<button type="submit" className="btn btn-warning mb-4 ms-5 w-25" onClick={(e)=>{
          e.preventDefault()
          handleSubmit()
        }} >SEND US</button>
        
    </div>
  )
}

export default Contact