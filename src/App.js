import "bootstrap/dist/js/bootstrap.bundle.min";
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import { useState } from "react";
import Dashboard from './components/Dashboard';
import Profile1 from './components/profile1';
import Contactus from "./components/contactpage";
import {   Routes, Route } from "react-router-dom";
import AboutUsPage from "./components/AboutUsPage";
import Membership from './components/membership';
import Login from "./components/login";
import CustemerRegistration from "./components/CustemerRegistration1";
import Registration2 from "./components/Registration2";
import Registration3 from "./components/registration3";
import Registration4 from "./components/Registration4";
import Registration5 from "./components/Registration5";
import Help from "./components/help";
import Feedback from "./components/Feedback";
import ThankYou from "./components/thanku";
// import Form from "./components/form";


function App() {
  const [formData, setFormData] = useState({});
  return (
    <div className="App">
      
      <Routes>
        <Route path='/'element={<Dashboard/>}/>
        <Route path='/profile1'element={<Profile1/>}/>
        <Route path='/contactus' element={<Contactus/>}/>
        <Route path='/Aboutus' element={<AboutUsPage/>}/>
        <Route path='/memship' element={<Membership/>}/>
        <Route path='/login' element={<Login/>}/>
      
        <Route path='/help' element={<Help />} />
        <Route path='/feedback' element={<Feedback/>} />
        <Route path='/thankyou' element={<ThankYou/>} />
        
        <Route path="/reg1" element={<CustemerRegistration formData={formData} setFormData={setFormData} />} />
        <Route path="/reg2" element={<Registration2 formData={formData} setFormData={setFormData} />} />
        <Route path="/reg3" element={<Registration3 formData={formData} setFormData={setFormData} />} />
        <Route path="/reg4" element={<Registration4 formData={formData} setFormData={setFormData} />} />
        <Route path="/reg5" element={<Registration5 formData={formData} setFormData={setFormData} />} />


        

        
      </Routes>
      {/* <Form/> */}
      
     
     
    </div>
  );
}

export default App;




                                            