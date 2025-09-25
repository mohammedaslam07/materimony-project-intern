import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Axios from "axios";

function Navbar2() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser)); // ✅ Load user on refresh
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/login"; // ✅ Redirect after logout
    };



    return (
        <>
            <section id="header">
                <nav className="navbar navbar-expand-lg navbar-light w-100 shadow bg_blue">
                    <div className="container-xl">
                        <Link className="d-flex text-white" to="/">
                            <b className="fs-3 d-block logo"><i className="bi bi-arrow-through-heart text-danger me-1 align-middle"></i>  MatchMaking</b>
                        </Link>
                        <button className="navbar-toggler offcanvas-nav-btn  ms-auto me-3" type="button">
                            <img src="asset/image/icons-svg/list.svg" width="40" height="40" alt="Open TemplateOnweb website menu" />
                        </button>
                        <div className="offcanvas offcanvas-start offcanvas-nav" style={{ width: "20rem" }}

                        > 
                        
                            <div className="offcanvas-header shadow">
                                <Link className="d-flex me-3 text-white" to="/">
                                    <b className="fs-3 d-block logo"><i className="bi bi-arrow-through-heart text-danger me-1 align-middle"></i>  MatchMaking</b>
                                </Link>
                                <img src="asset/image/icons-svg/x.svg" width="40" height="40" className="ms-auto" data-bs-dismiss="offcanvas" aria-label="Close" alt="Close TemplateOnweb website menu" />

                            </div>
                            <div className="offcanvas-body pt-0 align-items-center">
                                <ul className="navbar-nav align-items-lg-center ms-auto">
                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle active fs-4" to="/" title="Visit home page">
                                            <i className="bi bi-house"></i>
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle" to="/profile1" title="Visit home page">
                                            Profile
                                        </Link>
                                    </li>

                                    
                                    

                                    
                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle" to="/Aboutus" title="Visit home page">
                                            About Us
                                        </Link>
                                    </li>

                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle" to="/contactus" title="Visit home page">
                                            Contact Us
                                        </Link>
                                    </li>
                                  
                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle" to="/memship" title="Visit home page">
                                            Membership
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link dropdown-toggle" to="/reg1" title="Visit home page">
                                           CustomerRegistration
                                        </Link>
                                    </li>
                                </ul>
                                
                                <ul className="navbar-nav align-items-lg-center ms-auto">
                                    <li className="nav-item dropdown drop_border">
                                        <ul className="navbar-nav align-items-lg-center ms-auto">
                                            <li className="nav-item dropdown drop_border">
                                                {user ? (
                                                    <>
                                                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                                            {user.name} {/* ✅ Google & Normal login works */}
                                                        </a>
                                                        <ul className="dropdown-menu drop_1 shadow">
                                                            <li>
                                                                <button className="dropdown-item" onClick={handleLogout}>Logout</button>
                                                            </li>
                                                        </ul>
                                                    </>
                                                ) : (
                                                    <Link className="nav-link fs-4" to="/login">
                                                        <i className="bi bi-person"></i>
                                                    </Link>
                                                )}
                                            </li>
                                        </ul>


                                        
                                    </li>
                                    
                                    <li className="nav-item dropdown drop_border">
                                        <a className="nav-link dropdown-toggle border-0 bg_blue_dark fs-5" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            <i className="bi bi-search"></i>
                                        </a>
                                        <ul className="dropdown-menu drop_1 drop_search shadow p-3" aria-labelledby="navbarDropdown">
                                            <li>
                                                <div className="input-group">
                                                    <input type="text" className="form-control" placeholder="Search Here" />
                                                    <span className="input-group-btn">
                                                        <button className="btn btn-primary bg_blue rounded-0 p-2 px-3 border-0" type="button">
                                                            <i className="bi bi-search"></i> </button>
                                                    </span>
                                                </div>
                                            </li>
                                        </ul>
                                        

                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                </nav>
            </section >


        </>
    )
        
}
export default Navbar2


