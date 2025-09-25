import React, { useState } from "react";
import Navbar2 from "./Navbar2";
import Footer from "./footer";
import axios from "axios";

export default function Help() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/api/enquiry/submit-enquiry", formData);
            alert(response.data.message);
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            console.error("Error submitting enquiry:", error);
            alert("Error submitting enquiry. Please try again.");
        }
    };

    return (
        <>
            <Navbar2 />

            {/* Main Section */}
            <div className="container mt-5 mb-5">
                <div className="row row-cols-1 row-cols-md-2 about_pg2">

                    {/* Left Side - Images */}
                    <div className="col">
                        <div className="about_pg2_left position-relative">
                            <div className="about_pg2_left1">
                                <img src="asset/image/41.jpg" alt="abc" className="w-75 rounded-3" />
                            </div>
                            <div className="about_pg2_left2 position-absolute bottom-0 text-end">
                                <img src="asset/image/42.jpg" alt="abc" className="w-75" />
                            </div>
                            
                        </div>
                        
                    </div>

                    {/* Right Side - Form & Contact */}
                    <div className="col">
                        <div className="about_pg2_right">
                            <h1 className="text-uppercase font_50">Help & Support</h1>
                            <h3 className="text-danger text-uppercase">Need Assistance?</h3>
                            <hr className="mt-3 mb-3 line" />

                            {/* Enquiry Form */}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Name<span className="text-danger">*</span></label>
                                    <input type="text" name="name" className="form-control rounded-5" value={formData.name} onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label>Email<span className="text-danger">*</span></label>
                                    <input type="email" name="email" className="form-control rounded-5" value={formData.email} onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label>Message<span className="text-danger">*</span></label>
                                    <textarea name="message" style={{ width: "100%", height: "80px" }} className="form-control rounded-5" rows="3" value={formData.message} onChange={handleChange} required></textarea>
                                </div>
                                <button type="submit" className="button border-0 w-100">Submit Enquiry</button>
                            </form>

                            
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </>
    );
}
