import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

function SuccessStry() {
    const couples = [
        { img: "asset/image/9.jpg", name: "Lorem & Porta", id: "M12345 / F67890", date: "08 March 2025", location: "New York, USA" },
        { img: "asset/image/10.jpg", name: "Ipsum & Eget", id: "M54321 / F09876", date: "11 March 2025", location: "Los Angeles, USA" },
        { img: "asset/image/11.jpg", name: "Nulla & Quis", id: "M11122 / F33344", date: "18 March 2025", location: "Chicago, USA" },
        { img: "asset/image/10.jpg", name: "Vestibulum & Amet", id: "M55566 / F77788", date: "25 March 2025", location: "Houston, USA" },
        { img: "asset/image/9.jpg", name: "Donec & Ligula", id: "M99900 / F11223", date: "02 April 2025", location: "San Francisco, USA" },
        { img: "asset/image/11.jpg", name: "Mauris & Felis", id: "M22445 / F66778", date: "10 April 2025", location: "Miami, USA" },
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
                    spaceBetween={20}
                    slidesPerView={3}
                    autoplay={{ delay: 1500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation={false}
                    loop={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    breakpoints={{
                        320: { slidesPerView: 1, spaceBetween: 10 }, // Mobile
                        768: { slidesPerView: 2, spaceBetween: 15 }, // Tablet
                        1024: { slidesPerView: 3, spaceBetween: 20 }, // Desktop
                    }}
                >
                    {couples.map((couple, index) => (
                        <SwiperSlide key={index} className="d-flex justify-content-center">
                            <div className="card" style={{ maxWidth: "360px", height: "480px", width: "100%" }}>
                                <img
                                    src={couple.img}
                                    className="card-img-top"
                                    alt={couple.name}
                                    style={{ width: "100%", height: "280px", objectFit: "cover" }}
                                />
                                <div className="card-body text-center">
                                    <b className="d-block fs-4">{couple.name}</b>
                                    <span className="text-muted d-block">Membership ID: {couple.id}</span>
                                    <hr className="bg-dark w-75 mx-auto mt-1 mb-2" />
                                    <span className="text-muted d-block">Marriage Date: {couple.date}</span>
                                    <span className="text-muted d-block">Location: {couple.location}</span>
                                    <a className="btn btn-danger mt-3" href="#">
                                        View More <i className="bi bi-arrow-right ms-2"></i>
                                    </a>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}

export default SuccessStry;
