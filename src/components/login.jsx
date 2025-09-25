import Navbar2 from "./Navbar2";
import GoogleeLogin from "./Googlelogin";
import Footer from "./footer";
import React, { useState } from "react";
import Axios from "axios";
import { useNavigate } from "react-router-dom"; // :white_tick: Import useNavigate for redirection
export default function Login() {
    const [Name, setName] = useState("");
    const [Password, setPassword] = useState("");
    const navigate = useNavigate(); // :white_tick: Initialize useNavigate
    const submitHandler = async (e) => {
        e.preventDefault();
        if (!Name || !Password) {
            alert("Please enter Name and Password");
            return;
        }
        try {
            const response = await Axios.post("http://localhost:5000/user", { Name, Password });
            console.log("User logged in:", response.data);

            // Store user details in localStorage
            localStorage.setItem("user", JSON.stringify(response.data.user));

            // Redirect to home
            navigate("/");
        } catch (error) {
            console.error("Login error:", error);
            alert("Failed to login");
        }
    };

    return (
        <>
            <Navbar2 />
            <section id="center" className="search_form pt-5 pb-5">
                <div className="container">
                    <h1 className="text-danger text-center mb-4">LOGIN</h1>
                    <div className="row justify-content-center">
                        <div className="col-12 col-md-6 col-lg-5 shadow p-4">
                            <form onSubmit={submitHandler}>
                                <div className="text-center mb-3">
                                    <span className="d-block">START FOR FREE</span>
                                    <h4 className="mb-2">Sign in to Matrimony</h4>
                                    <span>
                                        Not a member?{" "}
                                        <a className="text-danger" href="register.html">
                                            Sign up now
                                        </a>
                                    </span>
                                </div>
                                <div className="form-group">
                                    <label>Name</label>
                                    <input
                                        className="form-control"
                                        placeholder="Enter name..."
                                        type="text"
                                        value={Name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>
                                <div className="form-group mt-3">
                                    <label>Password</label>
                                    <input
                                        className="form-control"
                                        placeholder="Enter Password"
                                        type="password"
                                        value={Password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                                {/* Remember Me Checkbox */}
                                <div className="form-check mt-3">
                                    <input className="form-check-input" type="checkbox" id="invalidCheck" required />
                                    <label className="form-check-label" htmlFor="invalidCheck">
                                        Remember me
                                    </label>
                                </div>
                                {/* Submit Button - Centered */}
                                <div className="d-flex justify-content-center mt-3">
                                    <button className="btn btn-danger w-100" type="submit">
                                        Log In
                                    </button>
                                </div>

                                {/* OR Divider */}
                                <div className="d-flex align-items-center mt-3">
                                    <hr className="flex-grow-1" />
                                    <span className="mx-2 text-muted fw-bold">OR</span>
                                    <hr className="flex-grow-1" />
                                </div>

                                {/* Google Login Button */}
                                <div className="d-flex justify-content-center mt-3">
                                    <GoogleeLogin />
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>

    );
}









