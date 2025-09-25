
import React from 'react'
import { Link } from 'react-router-dom'
export default function TESTIMONIALS() {
    return (
        <div>
            <section id="testim" className="pb-5 pt-5 bg_light">
                <div className="container-xl">
                    <div className="testim_1 row text-center mb-4">
                        <div className="col-md-12">
                            <h2><span className="text-danger">CUSTOMER</span> TESTIMONIALS</h2>
                            <span className="text-uppercase">FUSCE IMPERDIET ULLAMCORPER FRINGILLA.</span>
                        </div>
                    </div>
                    <div className="testim_2 row row-cols-1 row-cols-md-3">
                        <div className="col">
                            <div className="testim_2_left">
                                <div className="testim_2_left1 bg-white py-5 px-4 rounded-3 shadow">
                                    <span className="text-warning">
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star"></i>
                                        <span className="font_14 text-muted ms-2">(50 Reviews)</span>
                                    </span>
                                    <p className="mb-0 mt-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                </div>
                                <ul className="mb-0 px-4 mt-4">
                                    <li className="d-flex mb-0">
                                        <span><Link to="/"><img className="rounded-circle" alt="abc" src="asset/image/27.jpg" /></Link></span>
                                        <span className="flex-column ms-3 lh-1">
                                            <b className="d-block fs-6"><Link className="yellow" to="/">Nulla Quis</Link></b>
                                            <span className="font_12 d-block text-uppercase mt-2">IT PROFESSION</span>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col">
                            <div className="testim_2_left">
                                <div className="testim_2_left1 bg-white py-5 px-4 rounded-3 shadow">
                                    <span className="text-warning">
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <span className="font_14 text-muted ms-2">(40 Reviews)</span>
                                    </span>
                                    <p className="mb-0 mt-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                </div>
                                <ul className="mb-0 px-4 mt-4">
                                    <li className="d-flex mb-0">
                                        <span><Link to="/"><img className="rounded-circle" alt="abc" src="asset/image/28.jpg" /></Link></span>
                                        <span className="flex-column ms-3 lh-1">
                                            <b className="d-block fs-6"><Link className="yellow" to="/">Dolor Amet</Link></b>
                                            <span className="font_12 d-block text-uppercase mt-2">GOVERNMENT STAFF</span>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col">
                            <div className="testim_2_left">
                                <div className="testim_2_left1 bg-white py-5 px-4 rounded-3 shadow">
                                    <span className="text-warning">
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-half"></i>
                                        <span className="font_14 text-muted ms-2">(55 Reviews)</span>
                                    </span>
                                    <p className="mb-0 mt-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
                                </div>
                                <ul className="mb-0 px-4 mt-4">
                                    <li className="d-flex mb-0">
                                        <span><Link to="/"><img className="rounded-circle" alt="abc" src="asset/image/29.jpg" /></Link></span>
                                        <span className="flex-column ms-3 lh-1">
                                            <b className="d-block fs-6"><Link className="yellow" to="/">Lorem Porta</Link></b>
                                            <span className="font_12 d-block text-uppercase mt-2">Teacher</span>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}