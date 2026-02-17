import React from 'react'
import pic1 from "../assets/pic1.jpg"
import pic2 from "../assets/pic2.jpg"
import pic3 from "../assets/pic3.jpg"
import pic4 from "../assets/pic4.jpg"
import pic5 from "../assets/pic5.jpg"
import pic6 from "../assets/pic6.jpg"
const Activities = () => {
  return (
    <div>
        <h1 className='h1'>Recent Activities</h1>
        <div class="row row-cols-1 row-cols-md-3 g-4">
          <div class="col">
            <div class="card h-100">
              <img src={pic1} class="card-img-top" alt="..."></img>
              <div class="card-body">
                <h5 class="card-title">Symposium - CIVIL</h5>
                <h5 class="card-title">Maverickz ' 25</h5>
                <h5 class="card-title">APR 2025</h5>
                 </div>
            </div>
          </div>
          
          <div class="col">
            <div class="card h-100">
              <img src={pic2} class="card-img-top" alt="..."></img>
              <div class="card-body">
                <h5 className="card-title">Industrial Visit - ECE</h5>
                <h5 className="card-title">Ooty</h5>
                <h5 className="card-title">APR 2025</h5>
               </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <img src={pic3} class="card-img-top" alt="..."></img>
              <div class="card-body">
              <h5 className="card-title">MoU - JPCOE MSME</h5>
                <h5 className="card-title">Rag Innovation,MP</h5>
                <h5 className="card-title">APR 2025</h5>
                </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <img src={pic4} class="card-img-top" alt="..."></img>
                <div class="card-body">
              <h5 className="card-title">Inauguration - CSE & IT</h5>
                <h5 className="card-title">Skill Development Lab</h5>
                <h5 className="card-title">MAR 2025</h5>
                </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <img src={pic5} class="card-img-top" alt="..."></img>
                <div class="card-body">
              <h5 className="card-title">Symposium - ECE</h5>
                <h5 className="card-title">Telenix '25</h5>
                <h5 className="card-title">MAR 2025</h5>
                </div>
            </div>
          </div>
          <div class="col">
            <div class="card h-100">
              <img src={pic6} class="card-img-top" alt="..."></img>
               <div class="card-body">
              <h5 className="card-title">12 th & 13 th Graduation Day</h5>
                <h5 className="card-title">College Auditorium</h5>
                <h5 className="card-title">MAR 2025</h5>
                </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Activities