// import React, { useState } from "react";
// import { Country, State, City } from 'country-state-city';
// import Navbar2 from './Navbar2'
// import Footer from './footer'
// import Axios from 'axios'
// import { useNavigate } from "react-router-dom";
// export default function Registration3() {
//     const navigate = useNavigate(); // Initialize navigation

//     const handleSubmit = (event) => {
//         event.preventDefault(); // Prevent default form submission

//         // Perform form validation or API submission logic here

//         // Navigate to the next page (e.g., "/success" or "/dashboard")
//         navigate("/Registration4");
//     };
//     return (
//         <div>
//             <Navbar2 />
//             <section id="about_pg" className="pb-5">
//                 <div className="container">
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
//                                     <span>Personal Details</span>

//                                     <hr className="mt-3 mb-3 line" />
//                                 </div>

//                                 <form onSubmit={handleSubmit}>
//                                     <div className="row">
//                                         <div className="col-lg-6">
                                            
//                                             <span className="d-block mt-3 mb-2" >Martial Status<span className="text-danger">*</span></span>
//                                             <select name="Martial Status" id="Martial Status" className="form-control rounded-3" required>
//                                                 <option value="" selected>Select Martial status</option>
//                                                 <option value="Unmarried">Unmarried</option>
//                                                 <option value="Divorced">Divorced</option>
//                                             </select>
//                                             <span className="d-block mt-3 mb-2">Mother toungue<span className="text-danger">*</span></span>
//                                             <select name="Mother toungue" id="Mother toungue" className="form-control rounded-3" required>
//                                                 <option value="" selected>Select Mother toungue</option>
//                                                 <option value="Tamil">Tamil</option>
//                                                 <option value="english">English</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Gothra</span>
//                                             <input className="form-control rounded-3" type="text" placeholder="Do you Know" />

//                                             <span className="d-block mt-3 mb-2">Horoscope Match</span>
//                                             <select name="Horoscope" id="Horoscope" className="form-control rounded-3">
//                                                 <option value="" selected>Does Not matter</option>
//                                                 <option value="">Yes</option>
//                                                 <option value="">No</option>
//                                             </select>
//                                             <span className="d-block mt-3 mb-2">Have Dhosam</span>
//                                             <select name="Dhosam" id="Dhosam" className="form-control rounded-3">
//                                                 <option value="" selected>Do not Know</option>
//                                                 <option value="">Yes</option>
//                                                 <option value="">No</option>
//                                             </select>



                                            
//                                         </div>
//                                         <div className="col-lg-6">
//                                             <span className="d-block mt-3 mb-2">Star</span>
//                                             <select name="subcaste" id="subcaste" className="form-control rounded-3">
//                                                 <option value="" selected>Select Star</option>
//                                                 <option value="Hindu">chithirai</option>
//                                                 <option value="Christian-All">Revathi</option>
//                                             </select>
//                                             <span className="d-block mt-3 mb-2">Moonsign:</span>
//                                             <select name="subcaste" id="subcaste" className="form-control rounded-3">
//                                                 <option value="" selected>Select SubCaste</option>
//                                                 <option value="Hindu">tula</option>
//                                                 <option value="Christian-All">Simmam</option>
//                                             </select>
//                                             <span className="d-block mb-2 mt-3">Place of Birth <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" placeholder="Enter Residing City" type="text" required />

//                                             <span className="d-block mb-2 mt-3">Time of Birth:</span>
//                                             <input className="form-control rounded-3" placeholder="Enter Residing City" type="text" />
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
//     )
// }
import React, { useEffect, useState } from "react";
import Navbar2 from "./Navbar2";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";

export default function Registration3({ formData, setFormData }) {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    // Ensure formData is initialized if not passed as a prop
    const [localFormData, setLocalFormData] = useState(formData || {
        marital_status: "",
        mother_tongue: "",
        gothra: "",
        horoscope_match: "",
        have_dosham: "",
        star: "",
        moonsign: "",
        place_of_birth: "",
        time_of_birth: "",
    });
    useEffect(() => {
        const savedData = localStorage.getItem("registrationForm");
        if (savedData) {
            setLocalFormData((prev) => ({
                ...prev,
                ...JSON.parse(savedData)
            }));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("registrationForm", JSON.stringify(localFormData));
        if (setFormData) setFormData(localFormData); // Update parent state if available
    }, [localFormData, setFormData]);
    const validate = () => {
        let newErrors = {};
        if (!localFormData.marital_status) newErrors.marital_status = "Marital status is required";
        if (!localFormData.mother_tongue) newErrors.mother_tongue = "Mother tongue is required";
        if (!localFormData.gothra) newErrors.gothra = "Gothra is required";
        if (!localFormData.star) newErrors.star = "Star is required";
        if (!localFormData.moonsign) newErrors.moonsign = "Moon sign is required";
        if (!localFormData.place_of_birth) newErrors.place_of_birth = "Place of birth is required";
        if (!localFormData.time_of_birth) newErrors.time_of_birth = "Time of birth is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const handleChange = (event) => {
        const { name, value } = event.target;
        setLocalFormData((prevData) => ({
            ...prevData,
            [name]: value, // Update the specific field
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validate()) return; // Stop if validation fails
        localStorage.setItem("registrationForm", JSON.stringify(localFormData));
        if (setFormData) setFormData(localFormData);
        console.log("Current Form Data:", localFormData); // Log latest data
        navigate("/Reg4");
    };
    return (
        <div>
            <Navbar2 />
            <section id="about_pg" className="pb-5">
                <div className="container">
                    <div className="row contact_2 mt-5 mx-auto">
                        <div className="col-md-4 p-0">
                            <div className="contact_2_left bg_light py-5 px-4">
                                <h1 className="mb-4">Welcome to <span className="font_40">Customer Registration</span></h1>
                                <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
                                <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante...</p>
                            </div>
                        </div>

                        <div className="col-md-8 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <div>
                                    <span>Personal Details</span>
                                    <hr className="mt-3 mb-3 line" />
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Marital Status<span className="text-danger">*</span></span>
                                            <select name="marital_status" className="form-control rounded-3" required onChange={handleChange} value={localFormData.marital_status}>
                                                <option value="">Select Marital Status</option>
                                                <option value="Unmarried">Unmarried</option>
                                                <option value="Divorced">Divorced</option>
                                                <option value="Widow/Widower">Widow/Widower</option>
                                                <option value="Separated">Separated</option>
                                            </select>
                                            {errors.marital_status && <span className="text-danger">{errors.marital_status}</span>}

                                            <span className="d-block mb-2 mt-3">Place of Birth<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="place_of_birth" placeholder="Enter Place of Birth" onChange={handleChange} value={localFormData.place_of_birth} required />
                                            {errors.place_of_birth && <span className="text-danger">{errors.place_of_birth}</span>}

                                            <span className="d-block mt-3 mb-2">Star<span className="text-danger">*</span></span>
                                            <select  name="star" className="form-control rounded-3" onChange={handleChange} value={localFormData.star} >
                                                <option value="">Select Nakshatra</option>
                                                <option value="Ashwini">Aswini</option>
                                                <option value="Bharani">Bharani</option>
                                                <option value="Krittika">Krittika</option>
                                                <option value="Rohini">Rohini</option>
                                                <option value="Mrigashira">Mrigashira</option>
                                                <option value="Ardra">Ardra</option>
                                                <option value="Punarvasu">Punarvasu</option>
                                                <option value="Pushya">Pushya</option>
                                                <option value="Ashlesha">Ashlesha</option>
                                                <option value="Magha">Magha</option>
                                                <option value="Purva Phalguni">Purva Phalguni</option>
                                                <option value="Uttara Phalguni">Uttara Phalguni</option>
                                                <option value="Hasta">Hastham</option>
                                                <option value="Chitra">Chitrai</option>
                                                <option value="Swati">Swathi</option>
                                                <option value="Vishakha">Vishakha</option>
                                                <option value="Anuradha">Anuradha</option>
                                                <option value="Jyeshtha">Jyeshtha</option>
                                                <option value="Mula">Mula</option>
                                                <option value="Purva Ashadha">Purva Ashadha</option>
                                                <option value="Uttara Ashadha">Uttara Ashadha</option>
                                                <option value="Shravana">Shravana</option>
                                                <option value="Dhanishta">Dhanishta</option>
                                                <option value="Shatabhisha">Shatabhisha</option>
                                                <option value="Purva Bhadrapada">Purva Bhadrapada</option>
                                                <option value="Uttara Bhadrapada">Uttara Bhadrapada</option>
                                                <option value="Revati">Revathi</option>
                                            </select>
                                            {errors.star && <span className="text-danger">{errors.star}</span>}

                                            <span className="d-block mt-3 mb-2">Gothra<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="gothra" placeholder="Enter Gothra" onChange={handleChange} value={localFormData.gothra} />
                                            {errors.gothra && <span className="text-danger">{errors.gothra}</span>}

                                           
                                            <span className="d-block mt-3 mb-2">Have Dhosam<span className="text-danger">*</span></span>
                                            <select name="have_dosham" className="form-control rounded-3" onChange={handleChange} value={localFormData.have_dosham}>
                                                <option value="Not applicable">Not applicable</option>
                                                <option value="Do Not Know">Do Not Know</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                            {errors.have_dosham && <span className="text-danger">{errors.have_dosham}</span>}
                                        </div>

                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Mother Tongue<span className="text-danger">*</span></span>
                                            <select name="mother_tongue" className="form-control rounded-3" required onChange={handleChange} value={localFormData.mother_tongue}>
                                                <option value="">Select Mother Tongue</option>
                                                <option value="Tamil">Tamil</option>
                                                <option value="English">English</option>
                                                <option value="Telugu">Telugu</option>
                                                <option value="Hindi">Hindi</option>
                                                <option value="Urdu">Urdu</option>
                                                <option value="Sanskrit">Sanskrit</option>
                                                <option value="Tulu">Tulu</option>
                                                <option value="Kannada">Kannada</option>
                                                <option value="Malayalam">Malayalam</option>
                                                <option value="Saurashtra">Saurashtra</option>
                                            </select>
                                            {errors.mother_tongue && <span className="text-danger">{errors.mother_tongue}</span>}

                                            <span className="d-block mb-2 mt-3">Time of Birth<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="time" name="time_of_birth" placeholder="Enter Time of Birth" onChange={handleChange} value={localFormData.time_of_birth} />
                                            {errors.time_of_birth && <span className="text-danger">{errors.time_of_birth}</span>}
                                            

                                            <span className="d-block mt-3 mb-2">Moon Sign<span className="text-danger">*</span></span>
                                            <select name="moonsign" className="form-control rounded-3" onChange={handleChange} value={localFormData.moonsign}>
                                                <option value="">Select Moon Sign</option>
                                                <option value="">Does Don't Matter</option>
                                                <option value="Tula">Tula</option>
                                                <option value="Simmam">Simmam</option>
                                                <option value="Kanni">Kanni</option>
                                                <option value="Katagam">Katagam</option>
                                                <option value="Dhanus">Dhanus</option>
                                                <option value="Mesham">Mesham</option>
                                                <option value="Mithunam">Mithunam</option>
                                                <option value="viruchingam">viruchingam</option>
                                                <option value="Rishabam">Rishabam</option>
                                                <option value="Mesham">Mesham</option>
                                                <option value="Meenam">Meenam</option>
                                                <option value="Kumbam">Kumbam</option>
                                            </select>
                                            {errors.moonsign && <span className="text-danger">{errors.moonsign}</span>}

                                            <span className="d-block mt-3 mb-2">Horoscope Match<span className="text-danger">*</span></span>
                                            <select name="horoscope_match" className="form-control rounded-3" onChange={handleChange} value={localFormData.horoscope_match}>
                                                <option value="">Select Horoscope Match</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                            {errors.horoscope_match && <span className="text-danger">{errors.horoscope_match}</span>}

                                         </div>
                                    </div>

                                    <div className="row mt-5">
                                        <div className="col-md-6 mb-3 mb-md-0">
                                            <button className="btn btn-secondary w-100" type="button" onClick={() => navigate("/Reg2")}>
                                                Previous
                                            </button>
                                        </div>
                                        <div className="col-md-6">
                                            <button className="btn btn-danger w-100" type="submit">
                                                Next
                                            </button>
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
