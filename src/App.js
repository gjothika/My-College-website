import React from 'react'
import './App.css'
import JPlogo from "./assets/JPlogo.png"
import NAAC from "./assets/NAAC.png"
import MSME from "./assets/MSME.png"
import iiclogo from "./assets/iiclogo.png"
import counselling from "./assets/counselling.gif"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Programmer from "./pages/Programmer"
import Report2025 from './pages/Report2025'
import Report2024 from './pages/Report2024'
import Iqac from './pages/Iqac'
import Iiqa from './pages/Iiqa'
import Ssr from './pages/Ssr'
import Clarification from './pages/Clarification'
import Research from './pages/Research'
import Placement from './pages/Placement'
import Clg from './pages/Clg'
import Hostal from './pages/Hostal'
import Transport from './pages/Transport'
import Contact from "./pages/Contact"
import ViewStudent from './pages/ViewStudent'
import Login from './pages/Login'
import Person from './pages/Person'
import Protectedroute from './components/Protectedroute'


const App = () => {
  return (
     <BrowserRouter>
    <div>
      
      <nav className="navbar navbar-light bg-white">

        <div className="d-flex align-items-center flex-wrap gap-2">
<img src={JPlogo} className="img-fluid me-2" style={{ maxHeight: "120px" }} alt="logo" />
<img src={NAAC} className="img-fluid me-2" style={{ maxHeight: "80px" }} alt="logo" />
<img src={MSME} className="img-fluid me-2" style={{ maxHeight: "80px" }} alt="logo" />
<img src={iiclogo} className="img-fluid me-2" style={{ maxHeight: "80px" }} alt="logo" />
<img src={counselling} className="img-fluid me-2" style={{ maxHeight: "80px" }} alt="logo" />
</div>
</nav>


<nav className="navbar navbar-expand-lg navbar-light second-navbar ">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/About">About Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Programmer">UG Programmers</Link>
        </li>
         <li className="nav-item dropdown">
          {/* <Link className="nav-link active" aria-current="page" to="/">UG Programmers</Link> */}
          <Link className="nav-link dropdown-toggle" to="/NIRF/Report2025" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" onClick={()=>{console.log("cliekced")}} >NIRF</Link>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><Link className="dropdown-item" to="/NIRF/Report2025">NIRF DCS Report 2025</Link></li>
            <li><Link className="dropdown-item" to="/NIRF/Report2024">NIRF DCS Report 2024</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Iqac">IQAC</Link>
        </li>
         <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">NAAC</Link>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><Link className="dropdown-item" to="/NAAC/Iiqa">IIQA</Link></li>
            <li><Link className="dropdown-item" to="/NAAC/Ssr">SSR</Link></li>
            <li><Link className="dropdown-item" to="/NAAC/Clarification">DVV-Clarification</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Research">Research</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Campus Life</Link>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><Link className="dropdown-item" to="/">Clubs</Link></li>
            <li><Link className="dropdown-item" to="/">NSS/YRC</Link></li>
            <li><Link className="dropdown-item" to="/">Sports</Link></li>
            <li><Link className="dropdown-item" to="/">Student Chapter</Link></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Facilities</Link>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><Link className="dropdown-item" to="/Facilities/Clg">Library</Link></li>
            <li><Link className="dropdown-item" to="/Facilities/Hostal">Hostal</Link></li>
            <li><Link className="dropdown-item" to="/Facilities/Transport">Transporat</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Placement">Placement</Link>
        </li>
        <li className="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Innovation</Link>
          <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
            <li><Link className="dropdown-item" to="/">ED cell</Link></li>
            <li><Link className="dropdown-item" to="/">MSME-Business Incubater</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Contact">Contact Us</Link>
        </li>
    </ul>    
        <Link className="btn btn-outline-success" to="/Login">Login Now</Link>
    </div>
  </div>
</nav>

</div>

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/About" element={<About />}/>
  <Route path="/Programmer" element={<Programmer />}/>
  <Route path="/NIRF/Report2025" element={<Report2025 />}/>
  <Route path="/NIRF/Report2024" element={<Report2024 />}/>
  <Route path="/Iqac" element={<Iqac />}/>
  <Route path="/NAAC/Iiqa" element={<Iiqa />}/>
  <Route path="/NAAC/Ssr" element={<Ssr />}/>
  <Route path="/NAAC/Clarification" element={<Clarification />}/>
  <Route path="/Research" element={<Research />}/>
  <Route path="/Facilities/Clg" element={<Clg />}/>
  <Route path="/Facilities/Hostal" element={<Hostal />}/>
  <Route path="/Facilities/Transport" element={<Transport />}/>
  <Route path="/Placement" element={<Placement />}/>
  <Route path="/Contact" element={<Contact />}/>
  <Route path="/ViewStudent" element={<ViewStudent />} />
 {/* <Route path ="/ViewStudent" element={<Protectedroute><ViewStudent/></Protectedroute>}/> */}
  <Route path="/Login" element={<Login />} />
  <Route path="/Person" element={<Person />} />
  </Routes>


</BrowserRouter>
  )
}

export default App