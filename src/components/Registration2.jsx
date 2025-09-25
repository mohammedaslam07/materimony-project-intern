// import React, { useState } from "react";
// import { Country, State, City } from "country-state-city";
// import Navbar2 from "./Navbar2";
// import Footer from "./footer";
// import { useNavigate } from "react-router-dom";

// export default function Registration2() {
//     const navigate = useNavigate();

//     const handleSubmit = (event) => {
//         event.preventDefault();
//         navigate("/Registration3");
//     };

//     // Fetch all countries and reorder to show "India" first
//     const allCountries = Country.getAllCountries();
//     const sortedCountries = [
//         ...allCountries.filter((c) => c.name === "India"),
//         ...allCountries.filter((c) => c.name !== "India"),
//     ];
//     const [countries, setCountries] = useState(sortedCountries);
//     const [states, setStates] = useState([]);
//     const [cities, setCities] = useState([]);
//     const [selectedCountry, setSelectedCountry] = useState(null);
//     const [selectedState, setSelectedState] = useState(null);

//     const handleCountryChange = (country) => {
//         setSelectedCountry(country);
//         const allStates = State.getStatesOfCountry(country.isoCode);

//         // Reorder states so "Tamil Nadu" appears first if India is selected
//         const sortedStates = country.name === "India"
//             ? [
//                 ...allStates.filter((s) => s.name === "Tamil Nadu"),
//                 ...allStates.filter((s) => s.name !== "Tamil Nadu"),
//             ]
//             : allStates;

//         setStates(sortedStates);
//         setCities([]);
//     };

//     const handleStateChange = (state) => {
//         setSelectedState(state);
//         setCities(City.getCitiesOfState(selectedCountry.isoCode, state.isoCode));
//     };

//     return (
//         <div>
//             <Navbar2 />
//             <section id="about_pg" className="pb-5">
//                 <div className="container">
//                     <div className="row contact_2 mt-5 mx-auto">
//                         <div className="col-md-8 p-0">
//                             <div className="contact_2_right shadow py-5 px-4">
//                                 <div>
//                                     <span>Contact Details</span>
//                                     <hr className="mt-3 mb-3 line" />
//                                 </div>

//                                 <form onSubmit={handleSubmit}>
//                                     <div className="row">
//                                         <div className="col-lg-12">
//                                             <span className="d-block mb-2">Address <span className="text-danger">*</span></span>
//                                             <textarea
//                                                 className="form-control rounded-5"
//                                                 placeholder="Enter your Address"
//                                                 style={{ width: "100%", height: "80px" }}
//                                                 required
//                                             />
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <span className="d-block mt-3 mb-2">Landline No (optional)</span>
//                                             <input className="form-control rounded-3" type="number" placeholder="Enter your Landline no" />

//                                             <span className="d-block mt-3 mb-2">Secondary Mobile (optional)</span>
//                                             <input className="form-control rounded-3" type="number" placeholder="Enter your Secondary No" />

//                                             <span className="d-block mt-3 mb-2">Select Country <span className="text-danger">*</span></span>
//                                             <select
//                                                 className="form-control rounded-3"
//                                                 required
//                                                 onChange={(e) => handleCountryChange(
//                                                     countries.find((c) => c.isoCode === e.target.value)
//                                                 )}
//                                             >
//                                                 <option>Select Country</option>
//                                                 {countries.map((country) => (
//                                                     <option key={country.isoCode} value={country.isoCode}>
//                                                         {country.name}
//                                                     </option>
//                                                 ))}
//                                             </select>

//                                             <span className="d-block mt-3 mb-2">Select State <span className="text-danger">*</span></span>
//                                             <select
//                                                 disabled={!selectedCountry}
//                                                 className="form-control rounded-3"
//                                                 required
//                                                 onChange={(e) => handleStateChange(
//                                                     states.find((s) => s.isoCode === e.target.value)
//                                                 )}
//                                             >
//                                                 <option>Select State</option>
//                                                 {states.map((state) => (
//                                                     <option key={state.isoCode} value={state.isoCode}>
//                                                         {state.name}
//                                                     </option>
//                                                 ))}
//                                             </select>
//                                         </div>

//                                         <div className="col-lg-6">
//                                             <span className="d-block mt-3 mb-2">Select City <span className="text-danger">*</span></span>
//                                             <select disabled={!selectedState} className="form-control rounded-3" required>
//                                                 <option>Select City</option>
//                                                 {cities.map((city) => (
//                                                     <option key={city.name} value={city.name}>{city.name}</option>
//                                                 ))}
//                                             </select>

//                                             {selectedState?.name === "Tamil Nadu" && (
//                                                 <div>
//                                                     <span className="d-block mt-3 mb-2">Residing Taluk <span className="text-danger">*</span></span>
//                                                     <input className="form-control rounded-3" placeholder="Enter Residing Taluk" type="text" required />
//                                                 </div>
//                                             )}


//                                             <span className="d-block mt-3 mb-2">Residing City <span className="text-danger">*</span></span>
//                                             <input className="form-control rounded-3" placeholder="Enter Residing City" type="text" required />

//                                             <span className="d-block mt-3 mb-2">Resident Status <span className="text-danger">*</span></span>
//                                             <select className="form-control rounded-3" required>
//                                                 <option>Select Resident Status</option>
//                                                 <option>Permanent Resident</option>
//                                                 <option>Student Visa</option>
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
//                                 <p className="mb-0 mt-4">Integer non nisl elit in ac tempor ante, eget iaculis augue. Nuncekon dolor mi, accumsan quis ante id, eleifend suscipit purus.</p>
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
import Navbar2 from "./Navbar2";
import Footer from "./footer";
import { useNavigate } from "react-router-dom";
import { Country, State, City } from "country-state-city";

export default function Registration2({ formData, setFormData }) {
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // Ensure formData is always defined
    const initialFormData = {
        address: "",
        residing_state: "",
        district: "",
        taluk: "",
        resident_Status: "",
        landline_number: "",
        second_mobile: "",
        country: "",
        residing_city: ""
    };

    const safeFormData = formData || initialFormData;

    // Fetch all countries and reorder to show "India" first
    const allCountries = Country.getAllCountries();
    const sortedCountries = [
        ...allCountries.filter((c) => c.name === "India"),
        ...allCountries.filter((c) => c.name !== "India"),
    ];

    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [selectedState, setSelectedState] = useState(null);

    // Load data from localStorage on component mount
    useEffect(() => {
        const savedData = localStorage.getItem("registrationForm");
        if (savedData) {
            const parsedData = JSON.parse(savedData);
            setFormData(parsedData);

            // Restore country selection
            if (parsedData.country) {
                const selectedCountry = Country.getAllCountries().find(c => c.isoCode === parsedData.country);
                setSelectedCountry(selectedCountry);

                const allStates = State.getStatesOfCountry(parsedData.country);
                const sortedStates = selectedCountry?.name === "India"
                    ? [
                        ...allStates.filter((s) => s.name === "Tamil Nadu"),
                        ...allStates.filter((s) => s.name !== "Tamil Nadu"),
                    ]
                    : allStates;

                setStates(sortedStates);

                // Restore state selection and load cities
                if (parsedData.residing_state) {
                    const selectedState = sortedStates.find(s => s.isoCode === parsedData.residing_state);
                    setSelectedState(selectedState);

                    if (selectedCountry) {
                        const citiesList = City.getCitiesOfState(selectedCountry.isoCode, parsedData.residing_state);
                        setCities(citiesList);
                    }
                }
            }
        }
    }, [setFormData]);


    // Save data to localStorage whenever formData changes
    useEffect(() => {
        localStorage.setItem("registrationForm", JSON.stringify(safeFormData));
        if (setFormData) setFormData(safeFormData);
    }, [safeFormData]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value.trim() !== "" ? value : undefined,
        }));

        // Handle country selection
        if (name === "country") {
            const selectedCountry = Country.getAllCountries().find(c => c.isoCode === value);
            setSelectedCountry(selectedCountry);

            const allStates = State.getStatesOfCountry(value);
            const sortedStates = selectedCountry?.name === "India"
                ? [
                    ...allStates.filter((s) => s.name === "Tamil Nadu"),
                    ...allStates.filter((s) => s.name !== "Tamil Nadu"),
                ]
                : allStates;

            setStates(sortedStates);
            setSelectedState(null); // Reset selected state
            setCities([]); // Reset cities
        }

        // Handle state selection
        if (name === "residing_state") {
            const selectedState = states.find(s => s.isoCode === value);
            setSelectedState(selectedState);

            if (selectedCountry) {
                const citiesList = City.getCitiesOfState(selectedCountry.isoCode, value);
                setCities(citiesList);
            }
        }
    };

    const handlePrevious = () => {
        navigate("/Reg1");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        navigate("/Reg3");
    };

    return (
        <div>
            <Navbar2 />
            <section id="about_pg" className="pb-5">
                <div className="container">
                    <div className="row contact_2 mt-5 mx-auto">
                        <div className="col-md-8 p-0">
                            <div className="contact_2_right shadow py-5 px-4">
                                <div>
                                    <span>Contact Details</span>
                                    <hr className="mt-3 mb-3 line" />
                                </div>

                                <form onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <label className="d-block mb-2">Address <span className="text-danger">*</span></label>
                                            <textarea
                                                className="form-control rounded-5"
                                                name="address"
                                                style={{ height: "70px" }}
                                                placeholder="Enter your Address"
                                                value={safeFormData.address}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-lg-6">
                                            <label className="d-block mt-3 mb-2">Landline No (optional):</label>
                                            <input
                                                className="form-control rounded-3"
                                                type="number"
                                                name="landline_number"
                                                placeholder="Enter your Number"
                                                value={safeFormData.landline_number}
                                                onChange={handleChange}
                                            />
                                            <label className="d-block mt-3 mb-2">Select Country <span className="text-danger">*</span></label>
                                            <select className="form-control rounded-3" name="country" onChange={handleChange} value={safeFormData.country} required>
                                                <option value="">Select Country</option>
                                                {sortedCountries.map((c, index) => (
                                                    <option key={index} value={c.isoCode}>{c.name}</option>
                                                ))}
                                            </select>
                                            
                                            <label className="d-block mt-3 mb-2">Select District <span className="text-danger">*</span></label>
                                            <select className="form-control rounded-3"
                                                name="district"
                                                onChange={handleChange}
                                                required
                                                disabled={!selectedState}
                                                value={safeFormData.district}>

                                                <option value="">Select District</option>
                                                {cities.map((c, index) => (
                                                    <option key={index} value={c.name}>{c.name}</option>
                                                ))}
                                            </select>
                                            <label className="d-block mt-3 mb-2">Residing City <span className="text-danger">*</span></label>
                                            <input className="form-control rounded-3"
                                                name="residing_city"
                                                onChange={handleChange}
                                                value={safeFormData.residing_city}
                                                placeholder="Enter Residing City"
                                                type="text"
                                                required />
                                        </div>

                                        <div className="col-lg-6">
                                            <label className="d-block mt-3 mb-2">Secondary Mobile (optional):</label>
                                            <input
                                                className="form-control rounded-3"
                                                type="number"
                                                name="second_mobile"
                                                placeholder="Enter your Number"
                                                value={safeFormData.second_mobile}
                                                onChange={handleChange}
                                            />
                                            <label className="d-block mt-3 mb-2">Select State <span className="text-danger">*</span></label>
                                            <select className="form-control rounded-3"
                                                name="residing_state"
                                                onChange={handleChange}
                                                required
                                                disabled={!selectedCountry}
                                                value={safeFormData.residing_state}>
                                                <option value="">Select State</option>
                                                {states.map((s, index) => (
                                                    <option key={index} value={s.isoCode}>{s.name}</option>
                                                ))}
                                            </select>
                                            <label className="d-block mt-3 mb-2">Residing Taluk <span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                name="taluk"
                                                placeholder="Enter your Taluk"
                                                className="form-control rounded-3"
                                                required
                                                onChange={handleChange}
                                                value={safeFormData.taluk}
                                            />
                                            <label className="d-block mb-2 mt-3">Resident Status <span className="text-danger">*</span></label>
                                            <select
                                                name="resident_Status"
                                                className="form-control rounded-3"
                                                required
                                                onChange={handleChange}
                                                value={safeFormData.resident_Status}
                                            >
                                                <option value="">Select Resident Status</option>
                                                <option value="Permanent Resident">Permanent Resident</option>
                                                <option value="Student Visa">Student Visa</option>
                                                <option value="Citizen">Citizen</option>
                                                <option value="Temporary Visa">Temporary Visa</option>
                                                <option value="Work permit">Work permit</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="row mt-5">
                                        <div className="col-md-6 mb-3 mb-md-0">
                                            <button className="btn btn-secondary w-100" type="button" onClick={handlePrevious}>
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
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
}
