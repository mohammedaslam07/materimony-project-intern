// import React, { useState,useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // Import useNavigate
// import Navbar2 from './Navbar2';
// import Footer from './footer';
// import Axios from 'axios';

// export default function CustemerRegistration() {
    
//     const navigate = useNavigate();

//     const [religions, setReligions] = useState([]);
//     const [castes, setCastes] = useState([]);
//     const [subcastes, setSubcastes] = useState([]);

//     const [selectedReligion, setSelectedReligion] = useState("");
//     const [selectedCaste, setSelectedCaste] = useState("");

//     // Fetch Religions from Backend
//     useEffect(() => {
//         Axios.get("http://localhost:5000/api/religions")
//             .then((res) => setReligions(res.data))
//             .catch((err) => console.error("Error fetching religions:", err));
//     }, []);

//     // Fetch Castes when Religion is selected
//     const handleReligionChange = (religion) => {
//         setSelectedReligion(religion);
//         setCastes([]);
//         setSubcastes([]);
//         Axios.get(`http://localhost:5000/api/castes/${religion}`)
//             .then((res) => setCastes(res.data))
//             .catch((err) => console.error("Error fetching castes:", err));
//     };

//     // Fetch Subcastes when Caste is selected
//     const handleCasteChange = (caste) => {
//         setSelectedCaste(caste);
//         setSubcastes([]);
//         Axios.get(`http://localhost:5000/api/subcastes/${caste}`)
//             .then((res) => setSubcastes(res.data))
//             .catch((err) => console.error("Error fetching subcastes:", err));
//     };

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         navigate("/Registration2");
//     };
//     return (
//         <div>
//             <Navbar2 />
//             <section id="about_pg" className="pb-5">
//                 <div className="container-xl">
//                     <div className="row contact_2 mt-5 mx-auto">
//                         <div className="col-md-4 p-0">
//                             <div className="contact_2_left bg_light py-5 px-4">
//                                 <h1 className="mb-4">Welcome to
//                                     <span className="font_40"> Customer Registration</span>
//                                 </h1>
//                                 <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
//                                 <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus. Praesent augue eros, consectetur eu eleifend inno, eget condimentum auctor</p>
//                             </div>
//                         </div>
//                         <div className="col-md-8 p-0">
//                             <div className="contact_2_right shadow py-5 px-4">
//                                 <div>
//                                     <span>Contact Details</span>

//                                     <hr className="mt-3 mb-3 line" />
//                                 </div>

//                                 <form onSubmit={handleSubmit}>
//                                     <div className="row">
//                                         <div className="col-lg-6">
//                                             <span className="d-block mb-2">Name <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" placeholder="Enter your full name" type="text" required />

//                                             <span className="d-block mt-3 mb-2">Gender <span className="text-danger">*</span></span>
//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="gender" id="male" value="male" required />
//                                                 <label className="form-check-label" htmlFor="male">Male</label>
//                                             </div>
//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="gender" id="female" value="female" required />
//                                                 <label className="form-check-label" htmlFor="female">Female</label>
//                                             </div>
//                                             <span className="d-block mt-4 mb-2">Date of Birth <span className="text-danger">*</span></span>
//                                             <input
//                                                 className="form-control rounded-3"
//                                                 type="date"
//                                                 required
//                                                 max={new Date().toISOString().split("T")[0]}
//                                             />
//                                             <span className="d-block mt-3 mb-2">Religion <span className="text-danger">*</span></span>
//                                             <select className="form-control rounded-3" onChange={(e) => handleReligionChange(e.target.value)} required>
//                                                 <option value="">Select Religion</option>
//                                                 {religions.map((r, index) => (
//                                                     <option key={index} value={r.religion}>{r.religion}</option>
//                                                 ))}
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Caste <span className="text-danger">*</span></span>
//                                             <select className="form-control rounded-3" onChange={(e) => handleCasteChange(e.target.value)} required disabled={!selectedReligion}>
//                                                 <option value="">Select Caste</option>
//                                                 {castes.map((c, index) => (
//                                                     <option key={index} value={c.caste}>{c.caste}</option>
//                                                 ))}
//                                             </select> 
//                                         </div>
//                                         <div className="col-lg-6">
//                                             <span className="d-block  mb-2">SubCaste <span className="text-danger">*</span></span>
//                                             <select className="form-control rounded-3" required disabled={!selectedCaste}>
//                                                 <option value="">Select SubCaste</option>
//                                                 {subcastes.map((s, index) => (
//                                                     <option key={index} value={s.subcaste}>{s.subcaste}</option>
//                                                 ))}
//                                             </select>
                                            
//                                             <span className="d-block mb-2 mt-2">Email <span className="text-danger ">*</span></span>
//                                             <input className="form-control rounded-3" placeholder="Enter your email" type="email" required />
//                                             <span className="d-block mb-2 mt-3">Phone <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" placeholder="Enter phone number" type="Number" required />
//                                             <span className="d-block mt-3 mb-2">Password <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" type="password" placeholder="Enter your password" minLength="6" maxLength="20" required />
//                                             <span className="d-block mb-2 mt-3">Profile By <span className="text-danger">*</span></span>
//                                             <select name="profileBy" id="profileBy" className="form-control rounded-3" required>
//                                                 <option value="" selected>Self</option>
//                                                 <option value="Parent">Parent</option>
//                                                 <option value="Friends">Friends</option>
//                                             </select>
//                                         </div>
//                                     </div>
//                                     <div className="row mt-5">
//                                         <div className="col-md-8 mx-auto">
//                                             <button className="btn btn-danger w-100" type="submit">Submit</button>
//                                         </div>
//                                     </div>
//                                 </form>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             <Footer />
//         </div>
//     );
// }
// // INSERT INTO registration1(religion, caste, subcaste) VALUES
// //     ('Hindu', 'Nadar', 'Saiva Pillai'),
// //     ('Hindu', 'Nadar', 'Pandian');

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Axios from "axios";
import Navbar2 from "./Navbar2";
import Footer from "./footer";
import "../App.js"
export default function CustomerRegistration({ formData, setFormData }) {
    const [errors, setErrors] = useState({});
    const [religions, setReligions] = useState([]);
    const [castes, setCastes] = useState([]);
    const [subcastes, setSubcastes] = useState([]);

    const [selectedReligion, setSelectedReligion] = useState("");
    const [selectedCaste, setSelectedCaste] = useState("");
    const navigate = useNavigate();
   
    

    // Fetch Religions
    useEffect(() => {
        Axios.get("http://localhost:5000/get-religions")
            .then(response => setReligions(response.data))
            .catch(error => console.error("Error fetching religions:", error));
    }, []);

    // Fetch Castes for selected Religion
    useEffect(() => {
        if (selectedReligion) {
            Axios.get(`http://localhost:5000/getCaste/${selectedReligion}`)
                .then(response => setCastes(response.data))
                .catch(error => console.error("Error fetching castes:", error));
        } else {
            setCastes([]); // Reset caste list if religion is not selected
        }
    }, [selectedReligion]);

    // Fetch Subcastes for selected Caste
    useEffect(() => {
        if (selectedCaste) {
            Axios.get(`http://localhost:5000/get-subcastes/${selectedCaste}`)
                .then(response => setSubcastes(response.data))
                .catch(error => console.error("Error fetching subcastes:", error));
        } else {
            setSubcastes([]); // Reset subcaste list if caste is not selected
        }
    }, [selectedCaste]);

    
    // Set default empty form data if undefined
    const initialFormData = {
        name: "",
        gender: "",
        dob: "",
        religion: "",
        caste: "",
        sub_caste: "",
        email: "",
        mobile_no: "",
        password: "",
        profile_by: "",
    };

    useEffect(() => {
    const savedData = localStorage.getItem("registrationForm");
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        setFormData(parsedData);

        // If religion exists in localStorage, fetch castes
        if (parsedData.religion) {
            Axios.get(`http://localhost:5000/api/getCaste/${parsedData.religion}`)
                .then((res) => setCastes(res.data))
                .catch((err) => console.error("Error fetching castes:", err));
        }

        // If caste exists in localStorage, fetch subcastes
        if (parsedData.caste) {
            Axios.get(`http://localhost:5000/api/get-subcastes/${parsedData.caste}`)
                .then((res) => setSubcastes(res.data))
                .catch((err) => console.error("Error fetching subcastes:", err));
        }
    } else {
        setFormData(initialFormData);
    }
}, [setFormData]);


    useEffect(() => {
        if (formData) {
            localStorage.setItem("registrationForm", JSON.stringify(formData));
        }
    }, [formData]);
    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }
        if (!formData.gender) {
            newErrors.gender = "Gender is required";
        }
        if (!formData.dob) {
            newErrors.dob = "Date of Birth is required";
        }
        if (!formData.religion) {
            newErrors.religion = "Religion is required";
        }
        if (!formData.caste) {
            newErrors.caste = "Caste is required";
        }
        if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Valid email is required";
        }
        if (!formData.mobile_no || !/^[6789]\d{9}$/.test(formData.mobile_no)) {
            newErrors.mobile_no = "Mobile number must start with 6, 7, 8, or 9 and be 10 digits long";
        }
        if (!formData.password || formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (!formData.profile_by) {
            newErrors.profile_by = "Profile By selection is required";
        }

        setErrors(newErrors);
        return newErrors;
    };


    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        // Religion selection - Fetch Castes
        if (name === "religion") {
            setSelectedReligion(value);
            setSelectedCaste("");  // Reset caste selection
            setSubcastes([]);       // Reset subcaste list
            setCastes([]);          // Reset caste list

            if (value) {
                Axios.get(`http://localhost:5000/api/getCaste/${value}`)
                    .then((res) => setCastes(res.data))
                    .catch((err) => console.error("Error fetching castes:", err));
            }
        }

        // Caste selection - Fetch Subcastes
        if (name === "caste") {
            setSelectedCaste(value);
            setSubcastes([]);  // Reset subcaste list

            if (value) {
                Axios.get(`http://localhost:5000/api/get-subcastes/${value}`)
                    .then((res) => setSubcastes(res.data))
                    .catch((err) => console.error("Error fetching subcastes:", err));
            }
        }
    };


    const handleSubmit = (event) => {
        event.preventDefault();

        const validationErrors = validate(); // Get errors from validate function
        if (Object.keys(validationErrors).length > 0) {
            console.log("Validation failed:", validationErrors);  // Debugging
            return;
        }

        console.log("Current Form Data:", formData);
        navigate("/Reg2");
    };


    // Ensure formData is always defined
    const safeFormData = formData || initialFormData;

    return (
        <div>
            <Navbar2 />
            <section id="about_pg" className="pb-5">
                <div className="container-xl">
                    <div className="row contact_2 mt-5 mx-auto">
                        <div className="col-md-4 p-0">
                            <div className="contact_2_left bg_light py-5 px-4">
                                <h1 className="mb-4">
                                    Welcome to <span className="font_40">Customer Registration</span>
                                </h1>
                                <a href="#">
                                    <img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="Profile" />
                                </a>
                                <p className="mb-0 mt-4">
                                    Integer non nisl elit in ac tempor ante, eget iaculis augue...
                                </p>
                            </div>
                        </div>

                        <div className="col-md-8 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <div>
                                    <span>Contact Details</span>
                                    <hr className="mt-3 mb-3 line" />
                                </div>
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-lg-6">
                                            {/* Name */}
                                            <label className="d-block mb-2" htmlFor="name">Name <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3" id="name" name="name" value={safeFormData.name} onChange={handleChange} placeholder="Enter your full name" type="text" required />
                                            {errors.name && <small className="text-danger">{errors.name}</small>}

                                          
                                            {/* Date of Birth */}
                                            <label className="d-block mt-4 mb-2" htmlFor="dob">Date of Birth <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3" id="dob" name="dob" value={safeFormData.dob} onChange={handleChange} type="date" max={new Date().toISOString().split("T")[0]} required />
                                            {errors.dob && <small className="text-danger">{errors.dob}</small>}

                                            {/* Email */}
                                            <label className="d-block mt-3 mb-2" htmlFor="email">Email <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3" id="email" name="email" value={safeFormData.email} onChange={handleChange} placeholder="Enter your email" type="email" required />
                                            {errors.email && <small className="text-danger">{errors.email}</small>}

                                            
                                            {/* Religion */}
                                            <label className="d-block mt-3 mb-2">Religion <span className="text-danger">*</span></label>
                                            <select
                                                className="form-control rounded-3"
                                                name="religion" id="religion"
                                                value={safeFormData.religion}
                                                onChange={handleChange} required
                                            >
                                                <option value="">-- Select Religion --</option>
                                                {religions.map((rel) => (
                                                    <option key={rel.id} value={rel.id}>{rel.religion_name}</option>
                                                ))}
                                            </select>
                                            {errors.religion && <small className="text-danger">{errors.religion}</small>}

                                            
                                            
                                            {/* Subcaste */}
                                            <label className="d-block mt-3 mb-2">Subcaste <span className="text-danger">*</span></label>
                                            <select
                                                className="form-control rounded-3"
                                                name="sub_caste" id="sub_caste"
                                                value={safeFormData.sub_caste}
                                                onChange={handleChange} required
                                                disabled={!selectedCaste} // Disable if no caste is selected
                                            >
                                                <option value="">-- Select Subcaste --</option>
                                                {subcastes.map((subcaste) => (
                                                    <option key={subcaste.id} value={subcaste.id}>{subcaste.subcaste_name}</option>
                                                ))}
                                            </select>
                                            {errors.sub_caste && <small className="text-danger">{errors.sub_caste}</small>}

                                        </div>

                                        <div className="col-lg-6">
                                            {/* Gender */}
                                            <label className="d-block mt-2 mb-2">Gender  <span className="text-danger">*</span></label>
                                            <div className="form-check form-check-inline mt-2">
                                                <input className="form-check-input" type="radio" name="gender" value="male" checked={safeFormData.gender === "male"} onChange={handleChange} required />
                                                <label className="form-check-label">Male</label>
                                            </div>
                                            <div className="form-check form-check-inline mt-2">
                                                <input className="form-check-input" type="radio" name="gender" value="female" checked={safeFormData.gender === "female"} onChange={handleChange} required />
                                                <label className="form-check-label">Female</label>
                                            </div>
                                            {errors.gender && <small className="text-danger d-block">{errors.gender}</small>}


                                            {/* Phone */}
                                            <label className="d-block mt-4 mb-2" htmlFor="mobile_no">Phone <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3" id="mobile_no" name="mobile_no" value={safeFormData.mobile_no} onChange={handleChange} placeholder="Enter phone number" type="tel" required />
                                            {errors.mobile_no && <small className="text-danger">{errors.mobile_no}</small>}


                                            {/* Password */}
                                            <label className="d-block mt-3 mb-2" htmlFor="password">Password <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3" id="password" name="password" value={safeFormData.password} onChange={handleChange} type="password" placeholder="Enter your password" minLength="6" maxLength="20" required />
                                            {errors.password && <small className="text-danger">{errors.password}</small>}
                                           
                                           
                                            {/* Caste */}
                                            <label className="d-block mt-3 mb-2">Caste <span className="text-danger">*</span></label>
                                            <select
                                                className="form-control rounded-3"
                                                name="caste" id="caste"
                                                value={safeFormData.caste}
                                                onChange={handleChange} required
                                                disabled={!selectedReligion} // Disable if no religion is selected
                                            >
                                                <option value="">-- Select Caste --</option>
                                                {castes.map((caste) => (
                                                    <option key={caste.id} value={caste.id}>{caste.caste_name}</option>
                                                ))}
                                            </select>
                                            {errors.caste && <small className="text-danger">{errors.caste}</small>}
                                           

                                          


                                            {/* Profile By */}
                                            <label className="d-block mb-2 mt-3" htmlFor="profile_by">Profile By <span className="text-danger">*</span></label>
                                            <select id="profile_by" name="profile_by" value={safeFormData.profile_by} onChange={handleChange} className="form-control rounded-3" required>
                                                <option value="">Select</option>
                                                <option value="Self">Self</option>
                                                <option value="Parent">Parent</option>
                                                <option value="Friends">Friends</option>
                                            </select>
                                            {errors.profile_by && <small className="text-danger">{errors.profile_by}</small>}
                                        </div>
                                    </div>
                                    {/* Submit Button */}
                                    <div className="row mt-5">
                                        <div className="col-md-8 mx-auto">
                                            <button className="btn btn-danger w-100" type="submit">Next</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
