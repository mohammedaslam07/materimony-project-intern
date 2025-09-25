import React, { useState } from "react";
function Search() {
    const [formData, setFormData] = useState({
        lookingFor: "",
        ageFrom: "",
        ageTo: "",
        religion: "",
        caste: "",
    });
    // Options
    const genders = ["Men", "Women"];
    const religions = ["Hindu", "Muslim", "Christian", "Others"];
    const castes = ["General", "OBC", "SC", "BC", "Others"];
    // Generate age options from 18 to 65
    const ageOptions = Array.from({ length: 48 }, (_, i) => i + 18);
    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data Submitted:", formData);
        // Reset form data after submission
        setFormData({
            lookingFor: "",
            ageFrom: "",
            ageTo: "",
            religion: "",
            caste: "",
        });
    };
    return (
        <div className="container mt-4">
            <div className="exep_m bg-white p-4 shadow">
                <div className="row exep_1 mb-4">
                    <div className="col-md-12">
                        <span className="text-uppercase text-muted d-block">More Than 25 years of</span>
                        <b className="d-block fs-3 mt-2">Bringing People <span className="text-danger">Together</span></b>
                    </div>
                </div>
                <form onSubmit={handleSubmit} className="p-4">
                    <div className="row g-3 align-items-center">
                        {/* Looking For Dropdown */}
                        <div className="col-md-2">
                            <label className="form-label">Looking For</label>
                            <select name="lookingFor" className="form-select" value={formData.lookingFor} onChange={handleChange} required>
                                <option value="" disabled>Select</option>
                                {genders.map((gender) => (
                                    <option key={gender} value={gender}>{gender}</option>
                                ))}
                            </select>
                        </div>
                        {/* Age Selection */}
                        <div className="col-md-3">
                            <label className="form-label">Age</label>
                            <div className="d-flex gap-2">
                                <select name="ageFrom" className="form-select" value={formData.ageFrom} onChange={handleChange} required>
                                    <option value="" disabled>From</option>
                                    {ageOptions.map((age) => (
                                        <option key={age} value={age}>{age}</option>
                                    ))}
                                </select>
                                <span className="fw-bold">-</span>
                                <select name="ageTo" className="form-select" value={formData.ageTo} onChange={handleChange} required>
                                    <option value="" disabled>To</option>
                                    {ageOptions.map((age) => (
                                        <option key={age} value={age}>{age}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        {/* Religion Dropdown */}
                        <div className="col-md-2">
                            <label className="form-label">Religion</label>
                            <select name="religion" className="form-select" value={formData.religion} onChange={handleChange}>
                                <option value="" disabled>Religion</option>
                                {religions.map((religion) => (
                                    <option key={religion} value={religion}>{religion}</option>
                                ))}
                            </select>
                        </div>
                        {/* Caste Dropdown */}
                        <div className="col-md-2">
                            <label className="form-label">Caste/Division</label>
                            <select name="caste" className="form-select" value={formData.caste} onChange={handleChange}>
                                <option value="" disabled>Caste/Division</option>
                                {castes.map((caste) => (
                                    <option key={caste} value={caste}>{caste}</option>
                                ))}
                            </select>
                        </div>
                        {/* Submit Button */}
                        <div className="col-md-2 ms-auto me-5 ">
                            <button type="submit" className="button  mt-4 w-100  " style={{ position: "relative", top: "2px", height: "45px" }}>Submit</button>
                        </div>
                    </div>
                </form>
            </div>
            {/* New Stats Section Added Here */}
            <div className="container mt-5 pb-5">
                <div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 about_pg3 mt-5 border-top border-bottom">
                    <div className="col">
                        <div className="about_pg3_left border-end py-4 px-3">
                            <ul className="mb-0 d-flex">
                                <li className="d-flex">
                                    <span className="d-inline-block text-center bg-danger text-white rounded-circle cont_icon me-3 fs-5">
                                        <i className="bi bi-heart"></i>
                                    </span>
                                    <span className="flex-column lh-1">
                                        <b className="fs-1 d-block"> 3K</b>
                                        <span className="d-block text-uppercase text-muted mt-2 font_13">COUPLES PAIRED</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col">
                        <div className="about_pg3_left border-end py-4 px-3">
                            <ul className="mb-0 d-flex">
                                <li className="d-flex">
                                    <span className="d-inline-block text-center bg-danger text-white rounded-circle cont_icon me-3 fs-5">
                                        <i className="bi bi-people"></i>
                                    </span>
                                    <span className="flex-column lh-1">
                                        <b className="fs-1 d-block"> 3000+</b>
                                        <span className="d-block text-uppercase text-muted mt-2 font_13">REGISTERED USERS</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col">
                        <div className="about_pg3_left border-end py-4 px-3">
                            <ul className="mb-0 d-flex">
                                <li className="d-flex">
                                    <span className="d-inline-block text-center bg-danger text-white rounded-circle cont_icon me-3 fs-5">
                                        <i className="bi bi-gender-male"></i>
                                    </span>
                                    <span className="flex-column lh-1">
                                        <b className="fs-1 d-block"> 1200+</b>
                                        <span className="d-block text-uppercase text-muted mt-2 font_13">Mens</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col">
                        <div className="about_pg3_left py-4 px-3">
                            <ul className="mb-0 d-flex">
                                <li className="d-flex">
                                    <span className="d-inline-block text-center bg-danger text-white rounded-circle cont_icon me-3 fs-5">
                                        <i className="bi bi-gender-female"></i>
                                    </span>
                                    <span className="flex-column lh-1">
                                        <b className="fs-1 d-block"> 1700+</b>
                                        <span className="d-block text-uppercase text-muted mt-2 font_13">WOMENS</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Search;






