import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar2 from "./Navbar2";
import Footer from './footer';

export default function Membership() {
	const [userList, setUserList] = useState([]);
	const [expiredUsers, setExpiredUsers] = useState([]);
	const userId = localStorage.getItem("user_id");
	console.log("Retrieved User ID:", userId);
	useEffect(() => {
		axios.get("http://localhost:5000/viewuser3")
			.then((response) => {
				setUserList(response.data);
			})
			.catch((error) => {
				console.error("Error fetching data", error);
			});
	}, []);


	// Check for expired memberships today
	axios.get("http://localhost:5000/expiredToday")
		.then((response) => {
			setExpiredUsers(response.data);
		})
		.catch((error) => {
			console.error("Error fetching expired memberships", error);
		});


	// Show alert if any memberships expired today
	useEffect(() => {
		if (expiredUsers.length > 0) {
			alert(`⚠ ${ expiredUsers.length } membership(s) expired today!`);
		}
	}, [expiredUsers]);

	// Subscribe user to a membership
	const handleSubscribe = (user) => {
		const today = new Date();
		const nextMonth = new Date(today);
		nextMonth.setMonth(today.getMonth() + 1);

		const membershipData = {
			user_id: userId,
			package_name: user.package_name,
			package_amount: user.package_amount,
			exp_date: nextMonth.toISOString().split("T")[0],
			created_at: new Date().toISOString().split("T")[0],
			status: "Active"
		};

		axios.post("http://localhost:5000/addmembership", membershipData)
			.then(() => {
				alert("🎉 Subscription successful!");
			})
			.catch((error) => {
				console.error("Error subscribing", error);
				alert("❌ Subscription failed.");
			});
	};

	return (
		<>

			<Navbar2 />
			<section id="pricing-section" className="pb-5">
				<div className="container-xl">
					{/* Heading Section */}
					<div className="text-center py-2 mt-5">
						<b className="d-block fs-3 mt-2">
							Get Started Success <span className="text-danger">Pick your Plan Now</span>
						</b>
						<p className="mt-3 text-muted">
							Lorem Ipsum is simply dummy text of the printing and typesetting industry.
						</p>
					</div>

					{/* Pricing Cards Section */}
					<div className="row row-cols-1 row-cols-md-3">
						{userList.map((user, index) => {
							const descriptionLines = user.description.split(/[,.]/).slice(0, 5);

							return (
								<div className="col" key={index}>
									<div
										className="price-card text-center mt-5 p-3"
										style={{
											boxShadow: "2px 8px 8px rgba(255, 0, 0, 0.4), 0px 0px 8px rgba(255, 0, 0, 0.4)",
											borderRadius: "20px"
										}}

									>
										<b className="d-block fs-4">{user.package_name}</b>
										<span className="d-block text-center">
											<p>Printer took a type and scrambled</p>
										</span>
										<span className="d-block text-center">
											<a className="button w-75 mx-auto" onClick={() => handleSubscribe(user)}>Get Started</a>
										</span>
										<b className="fs-3 d-block mt-3">${user.package_amount}<span className="text-muted fw-normal">/mo</span></b>

										{/* Description with icons */}
										<ul className="mt-3 list-unstyled text-start">
											{descriptionLines.map((line, i) => (
												<li key={i} className="d-flex align-items-center mt-3">
													<span className={line.toLowerCase().includes("no") ? "text-danger" : "text-success"}>
														{line.toLowerCase().includes("no") ? "❌" : "✅"}
													</span>
													<span className="ms-2">{line.trim()}</span>
												</li>
											))}
										</ul>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>
			<Footer />
		</>
	);
}
