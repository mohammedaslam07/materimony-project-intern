import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function Recentlyadd() {
	const couples = [
		{ img: "asset/image/9.jpg", name: "Lorem & Porta", date: "08 March 2025" },
		{ img: "asset/image/10.jpg", name: "Ipsum & Eget", date: "11 March 2025" },
		{ img: "asset/image/11.jpg", name: "Nulla & Quis", date: "18 March 2025" },
		{ img: "asset/image/10.jpg", name: "Vestibulum & Amet", date: "25 March 2025" },
		{ img: "asset/image/9.jpg", name: "Donec & Ligula", date: "02 April 2025" },
		{ img: "asset/image/11.jpg", name: "Mauris & Felis", date: "10 April 2025" },
	];

	return (
		<section id="couple" className="pt-5 pb-5 bg_light">
			<div className="container-xl">
				<div className="row exep_1 mb-4">
					<div className="col-md-12 text-center">
						<span className="text-uppercase text-muted d-block">
							Hundreds OF HAPPY COUPLES
						</span>
						<b className="d-block fs-3 mt-2">
							Recently <span className="text-danger">Added</span>
						</b>
					</div>
				</div>

				{/* Swiper Carousel */}
				<Swiper
					spaceBetween={30}
					slidesPerView={3}
					autoplay={{ delay: 1500, disableOnInteraction: false }}
					pagination={{ clickable: true }}
					navigation={false}
					loop={true}
					modules={[Autoplay, Pagination, Navigation]}
					breakpoints={{
						320: { slidesPerView: 1 }, // Mobile
						768: { slidesPerView: 2 }, // Tablet
						1024: { slidesPerView: 3 }, // Desktop
					}}
				>
					{couples.map((couple, index) => (
						<SwiperSlide key={index}>
							<div className="card" style={{ width: "320px", height: "380px" }}>
								<img
									src={couple.img}
									className="card-img-top"
									alt={couple.name}
									style={{ width: "100%", height: "260px", objectFit: "cover" }}
								/>
								<div className="card-body text-center">
									<b className="d-block fs-4">{couple.name}</b>
									{/*<hr className="bg-dark w-75 mx-auto mt-1 mb-2" />
									 <span className="text-muted d-block">
										Marriage Date: {couple.date}
									</span>
									<a className="btn btn-danger mt-3" href="#">
										View More <i className="bi bi-arrow-right ms-2"></i>
									</a> */}
								</div>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</section>
	);
}

export default Recentlyadd;
