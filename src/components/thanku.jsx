import React from "react";
import { useNavigate } from "react-router-dom";

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card col-md-4 bg-white shadow-md p-5 text-center"
        style={{ border: "3px solid #ddd", borderRadius: "10px" }} 
      >
        <div className="mb-4">
          <h1 className="text-success fw-bold">✔</h1>
          <h1 className="text-danger">Thank You !</h1>
          <p className="text-muted">We've sent the link to your inbox. Please check your email.</p>
          <button
            className="button text-white"
            onClick={() => navigate("/")}
            style={{
              border: "none", // No border
            }}
          >
            Back Home
          </button>
        </div>
      </div>
    </div>
  );
}
