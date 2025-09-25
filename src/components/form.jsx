
// import { useState} from "react";

// export default function File() {
//     const [name, setName] = useState("");
//     const [gender, setGender] = useState("");
//     const [Id, setId] = useState("");
//     const [Number, setNumber] = useState("");
//     const [Address, setAddress] = useState("");




//     const [submittedName, setSubmittedName] = useState("");
//     const [submittedGender, setSubmittedGender] = useState("");
//     const [submittedId, setSubmittedId] = useState("");
//     const [submittedNumber, setSubmittedNumber] = useState("");
//     const [submittedAddress, setSubmittedAddress] = useState("");

//     const handleSubmit = () => {
//         setSubmittedName(name);
//         setSubmittedGender(gender);
//         setSubmittedId(Id)
//         setSubmittedNumber(Number)
//         setSubmittedAddress(Address)
//     };

//     return (
//         <div >
//             <label>Id:</label>
//             <input
//                 type="Number"
//                 placeholder="Enter Name"
//                 value={Id}
//                 onChange={(e) => setId(e.target.value)}
//             /><br />
//             <label>Name:</label>
//             <input
//                 type="text"
//                 placeholder="Enter Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             /><br/>
//             <label>gender:</label>
//             <select
                
//                 value={gender}
//                 onChange={(e) => setGender(e.target.value)}
//             >
//                 <option value="">Select Gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//             </select><br />
//             <label>phn number:</label>
//             <input
//                 type="Number"
//                 placeholder="Enter Name"
//                 value={Number}
//                 onChange={(e) => setNumber(e.target.value)}
//             /><br />
//             <label>Address:</label>
//             <textarea
//                 placeholder="Enter your Address"
                
//                 value={Address}
//                 onChange={(e) => setAddress(e.target.value)}
//             />
            
//             <button
                
//                 onClick={handleSubmit}
//             >
//                 Submit
//             </button><hr />

            
//                 <div >
//                     <h3 >Submitted Data:</h3>
//                     <p>Id: {submittedId}</p>
//                     <p>Name: {submittedName}</p>
//                     <p>Gender: {submittedGender}</p>
//                     <p>phn number: {submittedNumber}</p>
//                     <p>address: {submittedAddress}</p>
//                 </div>
            
//         </div>
//     );
// }
import React, { useState } from "react";

export default function File() {
    const [message, setMessage] = useState("Hello! Click the button.");

    const handleClick = () => {
        setMessage("Button Clicked! ");
    };
   
    return (
        <div >
            <h1 style={{textDecoration:'underline'}}>Simple onclick program</h1><br />
            <h2>{message}</h2>
            
            <button onClick={handleClick} >
                Click Me
            </button>
            
        </div>
    );
}
