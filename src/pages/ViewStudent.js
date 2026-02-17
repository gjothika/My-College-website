import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import ReusableCard from '../components/ReusableCard';
// const ViewStudent = () => {
  function  ViewStudent(){
  const navigate = useNavigate(); 

  const [students, setStudents] = useState([])
  const isLogin = localStorage.getItem("isLogin");
  // localStorage.setItem("isLogin", true); 

  useEffect(() => {

    axios.get("http://localhost:8000/ViewStudent")
      .then((res) => {
        setStudents(res.data)
        
    //   if (!isLogin) {
    //   navigate("/Login")
    // }
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])    
  return (


    
//     <div className="container mt-5 table-responsive">
//         <h2 className="text-center mb-4">Student Details</h2>
//         <table className="table table-striped ">
//   <thead>
//     <tr>
//       <th scope="col">S.No</th>
//       <th scope="col">Name</th>
//       <th scope="col">Email</th>
//       <th scope="col">Phone</th>
//       <th scope="col">Message</th>
//     </tr>
//   </thead>
//   <tbody>
   
//     {
//             students.length > 0 ? (
//               students.map((Student, index) => (
//                 <tr key={Student._id}>
//                   <td>{index + 1}</td>
//                   <td>{Student.name}</td>
//                   <td>{Student.email}</td>
//                   <td>{Student.phone}</td>
//                   <td>{Student.message}</td>
                  
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="8" className="text-center text-danger">
//                   No data found
//                 </td>
//                 </tr>
//             )
//           }

//   </tbody>
// </table>
//    </div>
   

 <div>
  {
          students.map((Student, index) => (
            <ReusableCard
              index={index + 1}
              name={Student.name}
              email={Student.email}
              phone={Student.phone}
              message={Student.message}
            />
          ))
        }
</div> 

  )
}

export default ViewStudent

