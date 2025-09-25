// import React from "react";
// import Navbar2 from './Navbar2'
// import Footer from './footer'
// import { useNavigate } from "react-router-dom";

// export default function Registration4() {
//     const navigate = useNavigate();

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         navigate("/Registration5");
//     };

//     return (
//         <div>
//             <Navbar2 />
//             <section id="about_pg" className="pb-5">
//                 <div className="container">
//                     <div className="row contact_2 mt-5 mx-auto">

//                         <div className="col-md-8 p-0">
//                             <div className="contact_2_right shadow py-5 px-4">
//                                 <form onSubmit={handleSubmit}>
//                                     <div className="row">
//                                         {/* Education and Occupation Section */}
//                                         <div>
//                                             <h3>Education and Occupation</h3>
//                                             <hr className="mt-3 mb-3 line" />
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <label className="d-block mt-3 mb-2">Education Category<span className="text-danger">*</span></label>
//                                             <select name="educationCategory" className="form-control rounded-3" required>
//                                                 <option value="" selected>Select Education Category</option>
//                                                 <option value="Engineering">Engineering</option>
//                                                 <option value="Medical">Medical</option>
//                                                 <option value="Arts">Arts</option>
//                                                 <option value="Science">Science</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Education in Detail <span className="text-danger">*</span></label>
//                                             <input className="form-control rounded-3" type="text" placeholder="Enter your education details" required/>

//                                             <label className="d-block mt-3 mb-2">Occupation<span className="text-danger">*</span></label>
//                                             <select name="occupation" className="form-control rounded-3"required>
//                                                 <option value="" selected>Select Occupation</option>
//                                                 <option value="Software Engineer">Software Engineer</option>
//                                                 <option value="Doctor">Doctor</option>
//                                                 <option value="Teacher">Teacher</option>
//                                                 <option value="Business">Business</option>
//                                             </select>
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <label className="d-block mt-3 mb-2">Occupation in Detail<span className="text-danger">*</span></label>
//                                             <input className="form-control rounded-3" type="text" placeholder="Enter occupation details" required/>

//                                             <label className="d-block mt-3 mb-2">Employed in<span className="text-danger">*</span></label>
//                                             <select name="employedIn" className="form-control rounded-3" required>
//                                                 <option value="" selected>Does Not Matter</option>
//                                                 <option value="Government">Government</option>
//                                                 <option value="Private">Private</option>
//                                                 <option value="Business">Business</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Monthly Income:</label>
//                                             <input className="form-control rounded-3" type="text" placeholder="Enter monthly income (Rs.)" />
//                                         </div>
//                                     </div>

//                                     {/* Physical Attributes Section */}
//                                     <div className="row mt-4">
//                                         <div>
//                                             <h3>Physical Attributes</h3>
//                                             <hr className="mt-3 mb-3 line" />
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <label className="d-block mt-3 mb-2">Height:</label>
//                                             <select name="height" className="form-control rounded-3">
//                                                 <option value="" selected>Select Height</option>
//                                                 <option value="5ft 0in">5ft 0in</option>
//                                                 <option value="5ft 5in">5ft 5in</option>
//                                                 <option value="6ft 0in">6ft 0in</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Weight:</label>
//                                             <select name="weight" className="form-control rounded-3">
//                                                 <option value="" selected>Select Weight</option>
//                                                 <option value="50kg">50kg</option>
//                                                 <option value="70kg">70kg</option>
//                                                 <option value="90kg">90kg</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Diet <span className="text-danger">*</span></label>
//                                             <select name="diet" className="form-control rounded-3" required>
//                                                 <option value="" selected>Select Diet</option>
//                                                 <option value="Vegetarian">Vegetarian</option>
//                                                 <option value="Non-Vegetarian">Non-Vegetarian</option>
//                                                 <option value="Eggetarian">Eggetarian</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Body Type <span className="text-danger">*</span></label>
//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="bodyType" id="slim" value="Slim" required />
//                                                 <label className="form-check-label" htmlFor="slim">Slim</label>
//                                             </div>

//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="bodyType" id="average" value="Average" required />
//                                                 <label className="form-check-label" htmlFor="average">Average</label>
//                                             </div>

//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="bodyType" id="athletic" value="Athletic" required />
//                                                 <label className="form-check-label" htmlFor="athletic">Athletic</label>
//                                             </div>
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <label className="d-block mt-3 mb-2">Blood Group:</label>
//                                             <select name="bloodGroup" className="form-control rounded-3">
//                                                 <option value="" selected>Select Blood Group</option>
//                                                 <option value="A+">A+</option>
//                                                 <option value="B+">B+</option>
//                                                 <option value="O+">O+</option>
//                                             </select>

//                                             <label className="d-block mt-3 mb-2">Physical Status <span className="text-danger">*</span></label>
//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="physicalStatus" id="normal" value="Normal" required />
//                                                 <label className="form-check-label" htmlFor="normal">Normal</label>
//                                             </div>

//                                             <div className="form-check form-check-inline">
//                                                 <input className="form-check-input" type="radio" name="physicalStatus" id="challenged" value="Physically Challenged" required />
//                                                 <label className="form-check-label" htmlFor="challenged">Physically Challenged</label>
//                                             </div>

//                                             <label className="d-block mt-3 mb-2">Complexion<span className="text-danger">*</span></label>
//                                             <select name="complexion" className="form-control rounded-3" required>
//                                                 <option value="" selected>Select Complexion</option>
//                                                 <option value="Fair">Fair</option>
//                                                 <option value="Wheatish">Wheatish</option>
//                                                 <option value="Dark">Dark</option>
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
//                         <div className="col-md-4 p-0">
//                             <div className="contact_2_left bg_light py-5 px-4">
//                                 <h1 className="mb-4">Welcome to
//                                     <span className="font_40"> Customer Registration</span>
//                                 </h1>
//                                 <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
//                                 <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus. Praesent augue eros, consectetur eu eleifend inno, eget condimentum auctor</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//             <Footer />
//         </div>
//     );
// }

import React, { useState, useEffect } from "react";
import Navbar2 from './Navbar2';
import Footer from './footer';
import { useNavigate } from "react-router-dom";

export default function Registration4({ formData, setFormData }) {
    const navigate = useNavigate();
    const [errors, setErrors] = useState({});

    // Default form values to avoid undefined errors
    const initialFormData = {
        education_category: "",
        education_details: "",
        occupation: "",
        occupation_detail: "",
        employed_in: "",
        monthly_income: "",
        height: "",
        weight: "",
        diet: "",
        body_type: "",
        blood_group: "",
        physical_status: "",
        complexion: ""
    };
    useEffect(() => {
        const savedData = localStorage.getItem("registrationForm");
        if (savedData) {
            setFormData(JSON.parse(savedData));
        } else if (formData === undefined) {
            setFormData(initialFormData); // Set default values only if formData is undefined
        }
    }, []);


    useEffect(() => {
        if (formData) {
            localStorage.setItem("registrationForm", JSON.stringify(formData));
        }
    }, [formData]);

    // Validation function
    const validate = () => {
        let newErrors = {};

        if (!formData.education_category) newErrors.education_category = "Education Category is required";
        if (!formData.education_details) newErrors.education_details = "Education Details are required";
        if (!formData.occupation) newErrors.occupation = "Occupation is required";
        if (!formData.occupation_detail) newErrors.occupation_detail = "Occupation Detail is required";
        if (!formData.employed_in) newErrors.employed_in = "Employment status is required";
        if (!formData.monthly_income) newErrors.monthly_income = "Monthly Income is required";
        if (!formData.height) newErrors.height = "Height is required";
        if (!formData.weight) newErrors.weight = "Weight is required";
        if (!formData.diet) newErrors.diet = "Diet is required";
        if (!formData.body_type) newErrors.body_type = "Body Type is required";
        if (!formData.blood_group) newErrors.blood_group = "Blood Group is required";
        if (!formData.physical_status) newErrors.physical_status = "Physical Status is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle input change
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value, // Update the specific field
        }));
    };

    // Navigate to previous page
    const handlePrevious = () => {
        navigate("/Reg3");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validate()) return; // Stop submission if validation fails
        console.log("Current Form Data:", formData);
        navigate("/Reg5");
    };


    return (
        <div>
            <Navbar2 />
            <section id="about_pg" className="pb-5">
                <div className="container">
                    <div className="row contact_2 mt-5 mx-auto">
                        <div className="col-md-8 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div>
                                            <span>Education and Occupation</span>
                                            <hr className="mt-3 mb-3 line" />
                                        </div>
                                        <div className="col-lg-6">
                                            <span className="d-block mt-2 mb-2">Education Category <span className="text-danger">*</span></span>
                                            <select name="education_category" className="form-control rounded-3" onChange={handleChange} value={formData.education_category || ""} required>
                                                <option value="" disabled>Select Education Category</option>
                                                <option value="SSLC">SSLC (10th)</option>
                                                <option value="HSC">HSC (12th)</option>
                                                <option value="Diploma">Diploma</option>
                                                <option value="UG">Undergraduate (UG)</option>
                                                <option value="PG">Postgraduate (PG)</option>
                                                <option value="PhD">Doctorate (PhD)</option>
                                                <option value="Others">Others</option>
                                            </select>
                                            {errors.education_category && <span className="text-danger">{errors.education_category}</span>}

                                            <span className="d-block mt-3 mb-2">Education in Detail <span className="text-danger">*</span></span>
                                            <input name="education_details" className="form-control rounded-3" required type="text" onChange={handleChange} value={formData.education_details || ""} />
                                            {errors.education_details && <span className="text-danger">{errors.education_details}</span>}


                                            <span className="d-block mt-3 mb-2">Occupation <span className="text-danger">*</span></span>
                                            <select name="occupation" className="form-control rounded-3" required onChange={handleChange} value={formData.occupation || ""}>
                                                <option value="" disabled>Select Occupation</option>
                                                <option value="Software Engineer">Software Engineer</option>
                                                <option value="Doctor">Doctor</option>
                                                <option value="Teacher">Teacher</option>
                                                <option value="Business">Business</option>
                                                <option value="Government Employee">Government Employee</option>
                                                <option value="Private Employee">Private Employee</option>
                                                <option value="Self Employed">Self Employed</option>
                                                <option value="Student">Student</option>
                                                <option value="Not Working">Not Working</option>
                                                <option value="Others">Others</option>
                                            </select>
                                            {errors.occupation && <span className="text-danger">{errors.occupation}</span>}
                                        </div>
                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Occupation in Detail  <span className="text-danger">*</span></span>
                                            <input name="occupation_detail" className="form-control rounded-3" type="text" onChange={handleChange} value={formData.occupation_detail || ""} required/>
                                            {errors.occupation_detail && <span className="text-danger">{errors.occupation_detail}</span>}
                                            <span className="d-block mt-3 mb-2">Employed In <span className="text-danger">*</span></span>
                                            <select name="employed_in" className="form-control rounded-3" onChange={handleChange} value={formData.employed_in || ""} required>
                                                <option value="" disabled>Select Employment Type</option>
                                                <option value="Government">Government</option>
                                                <option value="Private">Private</option>
                                                <option value="Business">Business</option>
                                                <option value="Self Employed">Self Employed</option>
                                                <option value="Not Working">Not Working</option>
                                                <option value="Others">Others</option>
                                            </select>
                                            {errors.employed_in && <span className="text-danger">{errors.employed_in}</span>}
                                            <span className="d-block mt-3 mb-2">Monthly Income <span className="text-danger">*</span></span>
                                            <input
                                                name="monthly_income"
                                                className="form-control rounded-3"
                                                type="text"
                                                onChange={(e) => {
                                                    const value = e.target.value.replace(/[^0-9]/g, ""); // Allow only numbers
                                                    setFormData({ ...formData, monthly_income: value });
                                                }}
                                                value={formData.monthly_income ? `Rs. ${formData.monthly_income}` : ""}
                                            />                                            {errors.monthly_income && <span className="text-danger">{errors.monthly_income}</span>}
                                        </div>
                                    </div>

                                    <div className="row mt-4">
                                        <div>
                                            <span>Physical Attributes</span>
                                            <hr className="mt-3 mb-3 line" />
                                        </div>
                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Height <span className="text-danger">*</span></span>
                                            <select name="height" className="form-control rounded-3" onChange={handleChange} value={formData.height || ""}>
                                                <option value="" disabled>Select Height</option>
                                                <option value="4ft 5in">4ft 5in</option>
                                                <option value="4ft 6in">4ft 6in</option>
                                                <option value="4ft 7in">4ft 7in</option>
                                                <option value="4ft 8in">4ft 8in</option>
                                                <option value="4ft 9in">4ft 9in</option>
                                                <option value="4ft 10in">4ft 10in</option>
                                                <option value="4ft 11in">4ft 11in</option>
                                                <option value="5ft 0in">5ft 0in</option>
                                                <option value="5ft 1in">5ft 1in</option>
                                                <option value="5ft 2in">5ft 2in</option>
                                                <option value="5ft 3in">5ft 3in</option>
                                                <option value="5ft 4in">5ft 4in</option>
                                                <option value="5ft 5in">5ft 5in</option>
                                                <option value="5ft 6in">5ft 6in</option>
                                                <option value="5ft 7in">5ft 7in</option>
                                                <option value="5ft 8in">5ft 8in</option>
                                                <option value="5ft 9in">5ft 9in</option>
                                                <option value="5ft 10in">5ft 10in</option>
                                                <option value="5ft 11in">5ft 11in</option>
                                                <option value="6ft 0in">6ft 0in</option>
                                                <option value="6ft 1in">6ft 1in</option>
                                                <option value="6ft 2in">6ft 2in</option>
                                                <option value="6ft 3in">6ft 3in</option>
                                                <option value="6ft 4in">6ft 4in</option>
                                                <option value="6ft 5in">6ft 5in</option>
                                                <option value="6ft 6in">6ft 6in</option>
                                                <option value="6ft 7in">6ft 7in</option>
                                                <option value="6ft 8in">6ft 8in</option>
                                                <option value="6ft 9in">6ft 9in</option>
                                                <option value="6ft 10in">6ft 10in</option>
                                                <option value="6ft 11in">6ft 11in</option>
                                                <option value="7ft 0in">7ft</option>
                                                <option value="Above 7ft">Above 7ft</option>
                                            </select>
                                            {errors.height && <span className="text-danger">{errors.height}</span>}

                                            

                                            <span className="d-block mt-3 mb-2">Diet <span className="text-danger">*</span></span>
                                            <select name="diet" className="form-control rounded-3" onChange={handleChange} value={formData.diet || ""}>
                                                <option value="" disabled>Select diet</option>
                                                <option value="Vegetarian">Vegetarian</option>
                                                <option value="Non-Vegetarian">Non-Vegetarian</option>
                                                <option value="Eggetarian">Eggetarian</option>
                                                <option value="Vegan">Occasionally Non-Veg</option>
                                            </select>
                                            {errors.diet && <span className="text-danger">{errors.diet}</span>}

                                            <label className="d-block mt-3 mb-2">Complexion <span className="text-danger">*</span></label>
                                            <select name="complexion" className="form-control rounded-3" onChange={handleChange} value={formData.complexion || ""} required>
                                                <option value="" selected>Select Complexion</option>
                                                <option value="Very Fair">Very Fair</option>
                                                <option value="Fair">Fair</option>
                                                <option value="Wheatish">Wheatish</option>
                                                <option value="Wheatish Brown">Wheatish Brown</option>
                                                <option value="Dark">Dark</option>
                                            </select>
                                            {errors.complexion && <span className="text-danger">{errors.complexion}</span>}

                                            <span className="d-block mt-3 mb-2">Body Type <span className="text-danger">*</span></span>
                                            {["Slim", "Average", "Athletic", "Heavy"].map((type) => (
                                                <div className="form-check form-check-inline" key={type}>
                                                    <input className="form-check-input" type="radio" name="body_type" value={type} checked={formData.body_type === type} onChange={handleChange} />
                                                    <label className="form-check-label">{type}</label>
                                                </div>
                                            ))}
                                            {errors.body_type && <span className="text-danger">{errors.body_type}</span>}
                                        </div>
                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Weight <span className="text-danger">*</span></span>
                                            <select name="weight" className="form-control rounded-3" onChange={handleChange} value={formData.weight || ""}>
                                                <option value="">Select Weight</option>
                                                {Array.from({ length: 151 }, (_, i) => i + 30).map((weight) => (
                                                    <option key={weight} value={`${weight} kg`}>{`${weight} kg`}</option>
                                                ))}
                                            </select>
                                            {errors.weight && <span className="text-danger">{errors.weight}</span>}
                                            <span className="d-block mt-3 mb-2">Blood Group <span className="text-danger">*</span></span>
                                            <select name="blood_group" className="form-control rounded-3" onChange={handleChange} value={formData.blood_group || ""}>
                                                <option value="" disabled>Select Blood Group</option>
                                                <option value="A+">A+</option>
                                                <option value="A-">A-</option>
                                                <option value="B+">B+</option>
                                                <option value="B-">B-</option>
                                                <option value="O+">O+</option>
                                                <option value="O-">O-</option>
                                                <option value="AB+">AB+</option>
                                                <option value="AB-">AB-</option>
                                                <option value="A1+">A1+</option>
                                                <option value="A1-">A1-</option>
                                                <option value="A2+">A2+</option>
                                                <option value="A2-">A2-</option>
                                                <option value="A1B+">A1B+</option>
                                                <option value="A1B-">A1B-</option>
                                                <option value="A2B+">A2B+</option>
                                                <option value="A2B-">A2B-</option>
                                            </select>
                                            {errors.blood_group && <span className="text-danger">{errors.blood_group}</span>}
                                            <span className="d-block mt-3 mb-2">Physical Status <span className="text-danger">*</span></span>
                                            <select
                                                className="form-control rounded-3"
                                                name="physical_status"
                                                value={formData.physical_status}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Physical Status</option>
                                                <option value="Normal">Normal</option>
                                                <option value="Physically Challenged">Physically Challenged</option>
                                            </select>

                                            {errors.physical_status && <span className="text-danger">{errors.physical_status}</span>}

                                        </div>
                                    </div>

                                    <div className="row mt-5">
                                        <div className="col-md-6 mb-3 mb-md-0">
                                            <button className="btn btn-secondary w-100" type="button" onClick={handlePrevious}>Previous</button>
                                        </div>
                                        <div className="col-md-6">
                                            <button className="btn btn-danger w-100" type="submit">Next</button>
                                        </div>
                                    </div>
                                </form>
                            </div>

                        </div>
                        <div className="col-md-4 p-0" style={{ minHeight: "900px" }}>
                        <div className="contact_2_left bg_light py-5 px-4" style={{ height: "100%" }}>
                                <h1 className="mb-4">Welcome to
                                    <span className="font_40"> Customer Registration</span>
                                </h1>
                                <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
                                <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus. Praesent augue eros, consectetur eu eleifend inno, eget condimentum auctor</p>
                            </div>
                        </div>

                    </div>


                </div>
            </section>
            <Footer />
        </div>
    );
}
