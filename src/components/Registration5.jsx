// import React, { useState } from "react";
// import Navbar2 from './Navbar2'
// import Footer from './footer'
// import Axios from 'axios'
// import { useNavigate } from "react-router-dom";
// export default function Registration5() {
//     const [brothersCount, setBrothersCount] = useState("");
//     const [sistersCount, setSistersCount] = useState("");

//     // Generate options dynamically based on the selected count
//     const generateOptions = (count) => {
//         let options = [];
//         for (let i = 0; i <= count; i++) {
//             options.push(<option key={i} value={i}>{i}</option>);
//         }
//         return options;
//     };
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
//                                     <span>Family Details</span>

//                                     <hr className="mt-3 mb-3 line" />
//                                 </div>

//                                 <form onSubmit={handleSubmit}>
//                                     <div className="row">
//                                         <div className="col-lg-6">
//                                             <span className="d-block mt-3 mb-2">Family Values:</span>
//                                             <select name="familyValues" className="form-control rounded-3">
//                                                 <option value="">Select Family Values</option>
//                                                 <option value="traditional">Traditional</option>
//                                                 <option value="orthodox">Orthodox</option>
//                                                 <option value="liberal">Liberal</option>
//                                                 <option value="moderate">Moderate</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Family Type:</span>
//                                             <select name="familyType" className="form-control rounded-3">
//                                                 <option value="">Select Family Type</option>
//                                                 <option value="separate">Separate Family</option>
//                                                 <option value="joint">Joint Family</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Family Status:</span>
//                                             <select name="familyStatus" className="form-control rounded-3">
//                                                 <option value="">Select Family Status</option>
//                                                 <option value="rich">Rich</option>
//                                                 <option value="upper_middle_class">Upper Middle Class</option>
//                                                 <option value="high_class">High Class</option>
//                                                 <option value="middle_class">Middle Class</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Father's Name<span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" type="text" name="fatherName" required />

//                                             <span className="d-block mt-3 mb-2">Father's Occupation</span>
//                                             <input className="form-control rounded-3" type="text" name="fatherOccupation"  />

//                                             <span className="d-block mt-3 mb-2">Mother's Name <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" type="text" name="motherName" required />

//                                             <span className="d-block mt-3 mb-2">Mother's Occupation</span>
//                                             <input className="form-control rounded-3" type="text" name="motherOccupation"  />
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <span className="d-block mt-3 mb-2">No of Brothers:</span>
//                                             <select
//                                                 name="brothersCount"
//                                                 className="form-control rounded-3"
//                                                 value={brothersCount}
//                                                 onChange={(e) => setBrothersCount(e.target.value)}
//                                             >
//                                                 <option value="">Select No of Brothers</option>
//                                                 <option value="0">0</option>
//                                                 <option value="1">1</option>
//                                                 <option value="2">2</option>
//                                                 <option value="3">3+</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">No of Brothers Married:</span>
//                                             <select name="brothersMarriedCount" className="form-control rounded-3">
//                                                 <option value="">Select No of Brothers Married</option>
//                                                 {generateOptions(brothersCount)}
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">No of Sisters:</span>
//                                             <select
//                                                 name="sistersCount"
//                                                 className="form-control rounded-3"
//                                                 value={sistersCount}
//                                                 onChange={(e) => setSistersCount(e.target.value)}
//                                             >
//                                                 <option value="">Select No of Sisters</option>
//                                                 <option value="0">0</option>
//                                                 <option value="1">1</option>
//                                                 <option value="2">2</option>
//                                                 <option value="3">3+</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">No of Sisters Married:</span>
//                                             <select name="sistersMarriedCount" className="form-control rounded-3">
//                                                 <option value="">Select No of Sisters Married</option>
//                                                 {generateOptions(sistersCount)}
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">No of Sisters Married:</span>
//                                             <select name="sistersMarriedCount" className="form-control rounded-3">
//                                                 <option value="">Select No of Sisters Married</option>
//                                                 <option value="0">0</option>
//                                                 <option value="1">1</option>
//                                                 <option value="2">2</option>
//                                                 <option value="3+">3+</option>
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Family Details:</span>
//                                             <textarea className="form-control rounded-3" name="familyDetails"></textarea>

//                                             <div className="row mt-3">
//                                                 <div className="col-md-12 mx-auto">
//                                                     <span className="d-block mt-1 mb-2">Profile Description:</span>
//                                                     <textarea className="form-control rounded-3" name="profileDescription"></textarea>
//                                                 </div>
//                                             </div>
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

import React, { useState, useEffect } from "react";
import Navbar2 from './Navbar2'
import Footer from './footer'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
export default function Registration5({ formData, setFormData }) {
    const navigate = useNavigate();
    
    const [errors, setErrors] = useState({});
    const [FormData, setformData] = useState({
        no_of_brothers: "",
        no_of_brothers_married: "",
        no_of_sisters: "",
        no_of_sisters_married: ""
    });

    // Default form values to avoid undefined errors
    const initialFormData = {
        family_values: "",
        family_type: "",
        family_status: "",
        father_name: "",
        father_occupation: "",
        mother_name: "",
        mother_occupation: "",
        no_of_brothers: "",
        no_of_brothers_married: "",
        no_of_sisters: "",
        no_of_sisters_married: "",
        family_detail: "",
        profile_description: ""
    };
    // Load data from localStorage on component mount
    useEffect(() => {
        const savedData = localStorage.getItem("registrationForm");
        if (savedData) {
            setFormData(JSON.parse(savedData)); // Restore form data if available
        }
    }, [setFormData]);

    // Save data to localStorage whenever formData changes
    useEffect(() => {
        localStorage.setItem("registrationForm", JSON.stringify(formData));
    }, [formData]);
    const validateForm = () => {
        let newErrors = {};
        if (!formData.father_name) newErrors.father_name = "Father's Name is required";
        if (!formData.father_occupation) newErrors.father_occupation = "Father's Occupation is required";
        if (!formData.mother_name) newErrors.mother_name = "Mother's Name is required";
        if (!formData.mother_occupation) newErrors.mother_occupation = "Mother's Occupation is required";
        if (!formData.family_values) newErrors.family_values = "Please select Family Values";
        if (!formData.family_type) newErrors.family_type = "Please select Family Type";
        if (!formData.family_status) newErrors.family_status = "Please select Family Status";
        if (!formData.family_detail) newErrors.family_type = "Please select Family Detail";
        if (!formData.profile_description) newErrors.family_status = "Please select Profile description";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle input change
    const handleChange = (event) => {
        const { name, value } = event.target;
        if (name === "no_of_brothers") {
            setformData({ ...FormData, [name]: value, no_of_brothers_married: "" });
        } else {
            setformData({ ...FormData, [name]: value });
        }
        if (name === "no_of_sisters") {
            setformData({ ...FormData, [name]: value, no_of_sisters_married: "" });
        } else {
            setformData({ ...FormData, [name]: value });
        }
        setFormData((prevData) => ({
            ...prevData,
            [name]: value, // Update the specific field
        }));
    };
    const generateOptions = (count) => {
        let options = [];
        for (let i = 0; i <= count; i++) {
            options.push(
                <option key={i} value={i}>
                    {i}
                </option>
            );
        }
        return options;
    };


    // Navigate to previous page
    const handlePrevious = () => {

        navigate("/Reg4");
    };

    // Log data and navigate to the next page
    const handleSubmit = (event) => {
        event.preventDefault();
        if (!validateForm()) {
            return; // Stop submission if validation fails
        }

        console.log("Full Form Data on Submit:", formData);

        axios.post('http://localhost:5000/registerAll', formData, {
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => {
                console.log("Response:", response.data);
                localStorage.removeItem("formData");
                localStorage.clear();
                localStorage.removeItem("registrationForm");
                setFormData({});
                alert("Form submitted successfully!");
            })
            .catch((error) => {
                console.error("Error submitting form", error);
            });
    };
    return (
        <div>
            <Navbar2 />
            <section id="about_pg" className="pb-5">
                <div className="container">
                    <div className="row contact_2 mt-5 mx-auto">
                        <div className="col-md-4 p-0" style={{ height: "890px", display: "flex" }}>
                            <div className="contact_2_left bg_light py-5 px-4" >
                                <h1 className="mb-4">Welcome to
                                    <span className="font_40"> Customer Registration</span>
                                </h1>
                                <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
                                <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus. Praesent augue eros, consectetur eu eleifend inno, eget condimentum auctor</p>
                            </div>
                        </div>

                        <div className="col-md-8 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <div>
                                    <span>Family Details</span>

                                    <hr className="mt-3 mb-3 line" />
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-lg-6">

                                            <span className="d-block mt-3 mb-2">Family Values<span className="text-danger">*</span></span>
                                            <select name="family_values" className="form-control rounded-3" value={formData.family_values || ""} onChange={handleChange}>
                                                <option value="">Select Family values</option>
                                                <option value="traditional">Traditional</option>
                                                <option value="orthodox">Orthodox</option>
                                                <option value="liberal">Liberal</option>
                                                <option value="moderate">Moderate</option>
                                            </select>
                                            {errors.family_values && <span className="text-danger">{errors.family_values}</span>}
                                            

                                            <span className="d-block mt-3 mb-2">Family Status<span className="text-danger">*</span></span>
                                            <select name="family_status" id="family_status" className="form-control rounded-3" value={formData.family_status || ""} onChange={handleChange}>
                                                <option value="" selected>Select Family Status</option>
                                                <option value="Rich">Rich</option>
                                                <option value="Upper Middle Class">Upper Middle Class</option>
                                                <option value="High Class">High Class</option>
                                                <option value=" Middle Class"> Middle Class</option>
                                            </select>
                                            {errors.family_status && <span className="text-danger">{errors.family_status}</span>}

                                            <span className="d-block mt-3 mb-2">Father's Name<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="father_name" value={formData.father_name || ""} onChange={handleChange} required />
                                            {errors.father_name && <span className="text-danger">{errors.father_name}</span>}
                                            
                                            <span className="d-block mt-3 mb-2">Mother's Name<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="mother_name" value={formData.mother_name || ""} onChange={handleChange} required />
                                            {errors.mother && <span className="text-danger">{errors.mother}</span>}
                                           
                                            <span className="d-block mt-3 mb-2">No of Brother <span className="text-danger">*</span></span>
                                            <select
                                                name="no_of_brothers"
                                                id="no_of_brothers"
                                                className="form-control rounded-3"
                                                value={formData.no_of_brothers || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select No of Brothers</option>
                                                <option value="0">0</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3+</option>
                                            </select>

                                            {errors.no_of_brothers && <span className="text-danger">{errors.no_of_brothers}</span>}

                                            <span className="d-block mt-3 mb-2">No of Brother's married <span className="text-danger">*</span></span>
                                            <select
                                                name="no_of_brothers_married"
                                                id="no_of_brothers_married"
                                                className="form-control rounded-3"
                                                value={formData.no_of_brothers_married || ""}
                                                onChange={handleChange}
                                                disabled={!FormData.no_of_brothers} // Disable if no brothers are selected
                                            >
                                                <option value="">Select No of Brothers Married <span className="text-danger">*</span></option>
                                                {formData.no_of_brothers && generateOptions(parseInt(FormData.no_of_brothers))}
                                            </select>

                                            {errors.no_of_brothers_married && <span className="text-danger">{errors.no_of_brothers_married}</span>}

                                        </div>
                                        <div className="col-lg-6">
                                            <span className="d-block mt-3 mb-2">Family Type<span className="text-danger">*</span></span>
                                            <select name="family_type" id="family_type" className="form-control rounded-3" value={formData.family_type || ""} onChange={handleChange}>
                                                <option value="" selected>Select Family Type</option>
                                                <option value="Seperate Family">Seperate family</option>
                                                <option value="Joint Family">Joint Family</option>

                                            </select>
                                            {errors.family_type && <span className="text-danger">{errors.family_type}</span>}

                                            <span className="d-block mt-3 mb-2">Family Details<span className="text-danger">*</span></span>
                                            <textarea
                                                name="family_detail"
                                                className="form-control rounded-5"
                                                value={formData.family_detail || ""}
                                                onChange={handleChange}
                                            />
                                            {errors.family_detail && <span className="text-danger">{errors.family_detail}</span>}

                                            <span className="d-block mt-3 mb-2">Father's Occupation<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="father_occupation" value={formData.father_occupation || ""} onChange={handleChange} required />
                                            {errors.father_occupation && <span className="text-danger">{errors.father_occupation}</span>}

                                            <span className="d-block mt-3 mb-2">Mother's Occupation<span className="text-danger">*</span></span>
                                            <input className="form-control rounded-3" type="text" name="mother_occupation" value={formData.mother_occupation || ""} onChange={handleChange} required />
                                            {errors.mother_occupation && <span className="text-danger">{errors.mother_occupation}</span>}

                                           

                                            <span className="d-block mt-3 mb-2">No of Sister<span className="text-danger">*</span></span>
                                            <select
                                                name="no_of_sisters"
                                                id="no_of_sisters"
                                                className="form-control rounded-3"
                                                value={formData.no_of_sisters || ""}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select No of Sisters</option>
                                                <option value="0">0</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3+</option>
                                            </select>
                                            {errors.no_of_sisters && <span className="text-danger">{errors.no_of_sisters}</span>}

                                            <span className="d-block mt-3 mb-2">No of Sister's married<span className="text-danger">*</span></span>
                                            <select
                                                name="no_of_sisters_married"
                                                id="no_of_sisters_married"
                                                className="form-control rounded-3"
                                                value={formData.no_of_sisters_married || ""}
                                                onChange={handleChange}
                                                disabled={!FormData.no_of_sisters} // Disable if no sisters are selected
                                            >
                                                <option value="">Select No of Sisters Married</option>
                                                {formData.no_of_sisters && generateOptions(parseInt(FormData.no_of_sisters))}
                                            </select>
                                            {errors.no_of_sisters_married && <span className="text-danger">{errors.no_of_sisters_married}</span>}

                                            
                                            
                                        </div>
                                        <div className="row mt-3">
                                            <div className="col-md-12 mx-auto"> 
                                                <span className="d-block mt-1 mb-2">Profile Description<span className="text-danger">*</span></span>
                                                <textarea
                                                    name="profile_description"
                                                    className="form-control rounded-5"
                                                    value={formData.profile_description || ""}
                                                    onChange={handleChange}
                                                    style={{height:"70px"}}
                                                />
                                                {errors.profile_description && <span className="text-danger">{errors.profile_description}</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mt-5">
                                        <div className="col-md-6 mb-3 mb-md-0">
                                            <button className="btn btn-secondary w-100" type="button" onClick={handlePrevious}>Previous</button>
                                        </div>
                                        <div className="col-md-6">
                                            <button className="btn btn-danger w-100" type="submit" onClick={handleSubmit} >submit</button>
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
    )
}
