import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


export default function Footer() {
	const [mail, setMail] = useState("");
	
	const navigate = useNavigate();
	const submitHandler = (event) => {
		if (!mail.trim() || !/\S+@\S+\.\S+/.test(mail)) {
			alert("Please enter a valid email address.");
			return;
		}
		event.preventDefault();
		axios.post("http://localhost:5000/saveuser", {
			usermail: mail,
		})
			.then(() => {
				console.log("Inserted Successfully");

				navigate("/thankyou");
			})
			.catch((error) => {
				console.error("Error inserting data:", error);
			});
	};

	return (
		<div>
			<section id="footer" className="pt-5 pb-5 bg_blue">
				<div className="container-xl">
					<div className="row row-cols-1 row-cols-md-1 footer_1">
						<div className="col">
							<b className="d-block fs-5 text-white">Duis Sagittis Ipsum</b>

							<p className="mt-3 text-white-50">
								Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum.
								Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris torquent per
								<a className="text-danger" href="#"> conubia nostra</a>, per incepto Nunc, Inceptos,
								<a className="text-danger" href="#"> Elementum Imperdiet</a>, Sagittis, Mauris, Nulla, Porta,
								<a className="text-danger" href="#"> Conubia Nostra</a> and Ligula.
							</p>

							<p className="text-white-50 mb-0">
								Torquent Per Conubia Nostra, Per Inceptos. Curabitursodales Ligula In
								<a className="text-danger" href="#"> Libero Fusce</a>, Fusce Nec Tellus Augue, Mauris Massa, Vestibulum Lacinia Arcu,
								<a className="text-danger" href="#"> Dignissim Lacinia</a>, Dapibus, Lacinia, Lacinia, and Mauris Massa.
							</p>

							<p className="text-white-50">
								Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa Vestibulum
								<a className="text-danger" href="#"> lacinia arcu</a> eget nulla!
							</p>
						</div>

					</div>
					<div className="row row-cols-1 row-cols-md-4 row-cols-sm-2 footer_2 mt-4 mx-0">
						<div className="col p-0">
							<div className="footer_2_left">
								<b className="fs-5 d-block text-white mb-3"> Matrimony Services</b>
								<ul className="mb-0 font_14">
									<li><a className="text-white-50 link" href="#">Assamese Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Gujarati Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Bengali Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Kerala Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Oriya Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Kannada Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Parsi Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Tamil Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Telugu Matrimony</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Punjabi Matrimony</a></li>
								</ul>
							</div>
						</div>
						<div className="col p-0">
							<div className="footer_2_left border-start-0">
								<b className="fs-5 d-block text-white mb-3"> Help & Support</b>
								<ul className="mb-0 font_14">
									<li><Link className="text-white-50 link" to="help">Help</Link></li>
									<li className="mt-2"><Link className="text-white-50 link" to="feedback">Feedback</Link></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">FAQs</a></li>
								</ul>
								<b className="fs-5 d-block text-white mb-3 mt-3"> Other Services</b>
								<ul className="mb-0 font_14">
									<li><a className="text-white-50 link" href="#">Info@gmail.com</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Lorem</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Porta</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Ipsum</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Dolor</a></li>
								</ul>
							</div>
						</div>
						<div className="col p-0">
							<div className="footer_2_left border-start-0">
								<b className="fs-5 d-block text-white mb-3"> Information</b>
								<ul className="mb-0 font_14">
									<li><a className="text-white-50 link" href="#">About Us</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Awards</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Milestones</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Partner</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Stories</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Payment</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Careers</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Commercials</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Terms & Conditions</a></li>
									<li className="mt-2"><a className="text-white-50 link" href="#">Privacy Policy</a></li>
								</ul>
							</div>
						</div>
						<div className="col p-0">
							<div className="footer_2_left text-center text-md-start">
								<b className="fs-5 d-block text-white mb-3 text-center">Newsletter</b>
								<p className="text-white-50 ">Subscribe Now!</p>
								<p className="text-white-50">Aliqm Lorem Ante, Dapibus In, Viverra Feugiat Phasellus.</p>

								{/* Input and Button - Mobile Responsive */}
								<div
									className="d-flex justify-content-between align-items-center"
									style={{ maxWidth: "350px", margin: "0 auto" }}
								>
									<input
										type="text"
										className="form-control font_14"
										placeholder="Your Email address..."
										onChange={(e) => setMail(e.target.value)}
										value={mail}
										style={{
											flex: "1", // Input takes full available space
											borderRadius: "0",
											height: "35px",
											minWidth: "200px", // Ensure it doesn't shrink too much
										}}
									/>
									<button
										className="btn  border-0 text-white"
										type="submit"
										onClick={submitHandler}

										style={{
											backgroundColor: "#dc3545",
											borderRadius: "0",
											height: "35px",
											minWidth: "60px", // Keep button width fixed
											marginRight: "10px", // Small gap between input and button
										}}
									>
										Send
									</button>
								</div>
							</div>
						</div>
					</div>
					<div className="footer_bottom_1 row mt-4">
						<div className="col-md-8">
							<div className="footer_bottom_1_left pt-2">
								<p className="mb-0 text-white-50">© 2024 Your Website Name. All Rights Reserved | Design by <a className="text-danger fw-bold" href="http://www.templateonweb.com">TemplateOnWeb</a></p>
							</div>
						</div>
						<div className="col-md-4">
							<div className="footer_bottom_1_right">
								<ul className="mb-0 d-flex social_brands justify-content-end">
									<li><a className="bg-primary d-inline-block text-white text-center" href="#"><i className="bi bi-facebook"></i></a></li>
									<li className="ms-2"><a className="bg-success d-inline-block text-white text-center" href="#"><i className="bi bi-instagram"></i></a></li>
									<li className="ms-2"><a className="bg-warning d-inline-block text-white text-center" href="#"><i className="bi bi-linkedin"></i></a></li>
									<li className="ms-2"><a className="bg-info d-inline-block text-white text-center" href="#"><i className="bi bi-pinterest"></i></a></li>
									<li className="ms-2"><a className="bg-danger d-inline-block text-white text-center" href="#"><i className="bi bi-youtube"></i></a></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
