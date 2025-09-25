import React, { useState } from "react";
import Navbar2 from './Navbar2'
import Footer from './footer'
import Axios from 'axios'
export default function Contactus() {
    const [Name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [Phn_number, setPhn_number] = useState("")
    const [Message, setMessage] = useState("")

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        let formErrors = {};

        // Name Validation
        if (!Name.trim()) {
            formErrors.Name = "Name is required.";
        } else if (!/^[A-Za-z\s]+$/.test(Name)) {
            formErrors.Name = "Name should contain only letters and spaces.";
        }

        // Email Validation
        if (!Email.trim()) {
            formErrors.Email = "Email is required.";
        } else if (!/^\S+@\S+\.\S+$/.test(Email)) {
            formErrors.Email = "Invalid email format.";
        }

        // Phone Number Validation
        if (!Phn_number.trim()) {
            formErrors.Phn_number = "Phone number is required.";
        } else if (!/^[6789]\d{9}$/.test(Phn_number)) {
            formErrors.Phn_number = "Phone must start with 6,7,8,9 and have 10 digits.";
        }

        // Message Validation
        if (!Message.trim()) {
            formErrors.Message = "Message is required.";
        } else if (Message.trim().length < 10) {
            formErrors.Message = "Message should be at least 10 characters.";
        }

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };
    const submitHandler = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            const response = await Axios.post("http://localhost:5000/contactus", { Name, Email, Phn_number, Message });

            if (response.status === 200) {
                alert(response.data.message);  // ✅ Use server message
                resetForm();  // ✅ Properly reset fields
            }

        } catch (error) {
            console.error("Submission error:", error);
            alert("Failed to submit message");
        }
    };

    // 🔥 Function to reset form
    const resetForm = () => {
        setName("");
        setEmail("");
        setPhn_number("");
        setMessage("");
        setErrors({});
    };




    return (
        <div>
            <Navbar2 />
            <section id="center" className="center_about pt-4 bg-danger">
                <div className="container-xl">
                    <div className="row center_price1 text-center">
                        <div className="col-md-12">
                            <b className="fs-5 d-block mb-3 text-warning">WE ARE HERE TO ASSIST YOU.</b>
                            <h1 className="text-white font_50">Contact us</h1>
                            <p className="mt-3 text-white mb-0 fs-5">Most Trusted and best Matrimony Service in the World.</p>
                        </div>
                    </div>
                </div>
             </section>
            <section id="about_pg" className="pb-5">
                <div className="container-xl">
                    <div className="row row-cols-1 row-cols-md-3 contact_1">
                        <div className="col">
                            <div className="about_pg1_left shadow bg-white p-4 rounded-3">
                                <b className="fs-4">OUR OFFICE</b>
                                <p className="mt-3">Most Trusted and premium Matrimony Service in the World.</p>
                                <ul className="mb-0">
                                    <li className="d-flex">
                                        <span className="d-inline-block text-center bg_blue text-white rounded-circle cont_icon me-3"><i className="bi bi-telephone"></i></span>
                                        <span className="d-block text-muted mt-2">+01 1234 5678</span>
                                    </li>
                                    <li className="d-flex mt-2">
                                        <span className="d-inline-block text-center bg_blue text-white rounded-circle cont_icon me-3"><i className="bi bi-envelope"></i></span>
                                        <span className="d-block text-muted mt-2">info@gmaul.com</span>
                                    </li>
                                    <li className="d-flex mt-2">
                                        <span className="d-inline-block text-center bg_blue text-white rounded-circle cont_icon me-3"><i className="bi bi-map"></i></span>
                                        <span className="d-block text-muted mt-2">2548 Heverly  United States.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col">
                            <div className="about_pg1_left shadow bg-white p-4 rounded-3 text-center">
                                <span className="text-danger font_50 mb-3 d-block"><i className="bi bi-person"></i></span>
                                <b className="d-block">CUSTOMER RELATIONS</b>
                                <p className="mb-0 mt-3">The most trusted wedding matrimony brand</p>
                                <span className="d-block mt-3 text-center"><a className="button rounded-pill" href="#">Get Support</a></span>
                            </div>
                        </div>
                        <div className="col">
                            <div className="about_pg1_left shadow bg-white p-4 rounded-3 text-center">
                                <span className="text-danger font_50 mb-3 d-block"><i className="bi bi-whatsapp"></i></span>
                                <b className="d-block">WHATSAPP SUPPORT</b>
                                <p className="mb-0 mt-3">The most trusted wedding matrimony brand</p>
                                <span className="d-block mt-3 text-center"><a className="button rounded-pill" href="#">Talk to sales</a></span>
                            </div>
                        </div>
                    </div>
                    <div className="row  contact_2  mt-5  mx-auto">
                        <div className="col-md-5 p-0">
                            <div className="contact_2_left bg_light py-5 px-4">
                                <h1 className="mb-4">Now
                                    <span className="font_50">Contact to us</span>
                                    Easy and fast.</h1>
                                <a href="#"><img src="asset/image/41.jpg" className="img-fluid rounded-circle" alt="abc" /></a>
                                <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus. Praesent augue eros, consectetur eu eleifend inno, eget condimentum auctor</p>
                            </div>
                        </div>
                        <div className="col-md-7 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <span>LET'S TALK</span>
                                <h4 className="mt-3">Send your enquiry now</h4>
                                <hr className="mt-3 mb-3 line" />
                                <form  onSubmit={submitHandler}>
                                    <span className="d-block mb-2">Name:</span>
                                    <input className="form-control rounded-3" placeholder="Enter your full name" type="text" value={Name} onChange={(e) => setName(e.target.value)} required />
                                    {errors.Name && <span className="text-danger">{errors.Name}</span>}

                                    <span className="d-block mb-2 mt-3">Email:</span>
                                    <input className="form-control rounded-3" placeholder="Enter email" type="text" value={Email} onChange={(e) => setEmail(e.target.value)} required/>
                                    {errors.Email && <span className="text-danger">{errors.Email}</span>}

                                    <span className="d-block mb-2 mt-3">Phone:</span>
                                    <input className="form-control rounded-3" placeholder="Enter phone number" type="text" value={Phn_number} onChange={(e) => setPhn_number(e.target.value)} required/>
                                    {errors.Phn_number && <span className="text-danger">{errors.Phn_number}</span>}

                                    <span className="d-block mb-2 mt-3">Message:</span>
                                    <textarea placeholder="Enter message" className="form-control" value={Message} onChange={(e) => setMessage(e.target.value)} required></textarea>
                                    {errors.Message && <span className="text-danger">{errors.Message}</span>}

                                    <span className="d-block mt-3 center_sm">
                                        <button className="button w-50 text-center border-0 mt-4" type="submit">Send Enquiry</button>
                                    </span>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="row contact_3 mt-5">
                        <div className="col-md-12">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114964.53925916665!2d-80.29949920266738!3d25.782390733064336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f65!2sMiami%2C+FL%2C+USA!5e0!3m2!1sen!2sin!4v1530774403788"
                                height="450"
                                style={{ border: 0, width: "100%" }}
                                allowFullScreen
                                title="Google Maps"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}


