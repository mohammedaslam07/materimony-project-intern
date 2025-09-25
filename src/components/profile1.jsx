import React from 'react'

import Footer from './footer'
import Navbar2 from './Navbar2'
import { Link } from 'react-router-dom'

export default function Profile1() {
    return (
        <>
            <Navbar2 />

            <section id="center" className="list  pt-5 pb-5">
                <div className="container-xl">
                    <div className="row list_1">
                        <div className="col-lg-3 col-md-4">
                            <div className="list_1_left">
                                <div className="list_1_left1">
                                    <h3>Filter Profiles</h3>
                                    <hr className="line mb-4" />
                                    <div className="accordion" id="accordionExample">
                                        <div className="accordion-item">
                                            <h2 className="accordion-header" id="headingOne">
                                                <button className="accordion-button" type="button" data-bs-toggle="collapse"
                                                    data-bs-target="#collapseOne" aria-expanded="true"
                                                    aria-controls="collapseOne">
                                                    <i className="bi bi-check-circle me-2 align-middle"></i> Country
                                                </button>
                                            </h2>
                                            <div id="collapseOne" className="accordion-collapse collapse show"
                                                aria-labelledby="headingOne" data-bs-parent="#accordionExample" style={{}}>
                                                <div className="accordion-body">
                                                    <ul>
                                                        <li><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            India Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            China Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Nepali Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Germany Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Pakistan Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Bangladesh Matrimony</Link></li>
                                                    </ul>
                                                    <span className="d-block mt-3"><Link className="button" href="/"> More
                                                        Countries <i
                                                            className="bi bi-chevron-right ms-1 align-middle"></i></Link></span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="accordion-item">
                                            <h2 className="accordion-header" id="headingTwo">
                                                <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse" data-bs-target="#collapseTwo"
                                                    aria-expanded="false" aria-controls="collapseTwo">
                                                    <i className="bi bi-check-circle me-2 align-middle"></i> Marrital Status
                                                </button>
                                            </h2>
                                            <div id="collapseTwo" className="accordion-collapse collapse"
                                                aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                                                <div className="accordion-body">
                                                    <ul>
                                                        <li><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Widow Matrimony</Link></li>
                                                        <li className="mt-2"><Link href="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Divorcee matrimony</Link></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Marriage Matrimony</a></li>
                                                    </ul>
                                                    <span className="d-block mt-3"><a className="button" to="/"> More
                                                        Marital <i
                                                            className="bi bi-chevron-right ms-1 align-middle"></i></a></span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="accordion-item">
                                            <h2 className="accordion-header" id="headingThree">
                                                <button className="accordion-button collapsed" type="button"
                                                    data-bs-toggle="collapse" data-bs-target="#collapseThree"
                                                    aria-expanded="false" aria-controls="collapseThree">
                                                    <i className="bi bi-check-circle me-2 align-middle"></i> Religion
                                                </button>
                                            </h2>
                                            <div id="collapseThree" className="accordion-collapse collapse"
                                                aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                                                <div className="accordion-body">
                                                    <ul>
                                                        <li><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Christian Matrimony</a></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Hindu Matrimony</a></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Muslim Matrimony</a></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Buddhist Matrimony</a></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Sikh Matrimony</a></li>
                                                        <li className="mt-2"><a to="/"><i
                                                            className="bi bi-chevron-right text-danger me-1 align-middle"></i>
                                                            Jain Matrimony</a></li>
                                                    </ul>
                                                    <span className="d-block mt-3"><a className="button" to="/"> More
                                                        Religions <i
                                                            className="bi bi-chevron-right ms-1 align-middle"></i></a></span>
                                                </div>
                                            </div>
                                        </div>


                                    </div>
                                </div>
                                <h3 className="mt-4">Horoscope</h3>
                                <hr className="line mb-4" />
                                <div className="list_1_left2 mt-4 border_light list_1_left2o">

                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Kundali Matching</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3"> Tamil Kundali </span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3"> Telugu Kundali</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Malayalam Kundali</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Marathi Kundali</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Gujarati Kundali</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Kannada Kundali</span></a></h6>
                                    <h6 className="mb-0 border-bottom"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3"> Bihari Kundali</span></a></h6>
                                    <h6 className="mb-0"><a className="d-block" to="/"><i
                                        className="bi bi-caret-right d-inline-block p-3 px-4 bg_light"></i> <span
                                            className="d-inline-block px-3">Bengali Kundali</span></a></h6>
                                </div>
                                <div className="list_1_left2 mt-4">
                                    <h3>Our Services</h3>
                                    <hr className="line mb-4" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Marathi Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(09)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Assamese Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(07)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Bengali Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(13)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Hindi Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(11)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a to="/">Jain
                                        Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(17)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Kannada Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(19)</span></a>
                                    </h6>
                                    <hr className="mb-3 mt-3" />
                                    <h6 className="mb-0"><i className="bi bi-star-fill text-danger me-1"></i> <a
                                        to="/">Telugu Shaadi <span
                                            className="float-end bg_blue text-white p-1 d-inline-block px-2 lh-1">(08)</span></a>
                                    </h6>
                                </div>
                                <div className="list_1_left2 mt-4">
                                    <h3>Tags</h3>
                                    <hr className="line mb-4" />
                                    <ul className="mb-0 d-flex flex-wrap font_14 tags">
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Wedding</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Matrimony</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Client</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Hindu</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Event</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Lorem</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Porta</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Bengali</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Eget</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Nulla</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Marathi</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Quis</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Popular</a></li>
                                        <li className="mx-1 mt-1 mb-1"><a className="d-block border p-2 px-3"
                                            to="/">Tamil</a></li>
                                    </ul>
                                </div>
                                <div className="list_1_left2 mt-4">
                                    <h3>Newsletter</h3>
                                    <hr className="line mb-4" />
                                    <b className="text-uppercase font_13 border-top pt-3 d-block">Subscribe Now!</b>
                                    <p className="mt-2 mb-3">Aliqm Lorem Ante, Dapibus In, Viverra Feugiat Phasellus.</p>
                                    <div className="input-group">
                                        <input type="text" className="form-control font_14" placeholder="Your Email address..." />
                                        <span className="input-group-btn">
                                            <button className="btn btn-primary bg-danger border-0 rounded-0 p-3 px-4 font_13"
                                                type="button">
                                                SEND </button>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-8">
                            <div className="list_1_right shadow p-3">
                                <div className="list_1_right1">
                                    <ul className="d-flex font_14">
                                        <li><a to="/">Home</a></li>
                                        <li className="mx-3">|</li>
                                        <li><a to="/">Latest</a></li>
                                        <li className="mx-3">|</li>
                                        <li><a to="/">Popular</a></li>
                                    </ul>
                                    <span className="d-block font_14">Sed Dignissim Lacinia Nunc <span
                                        className="font_13 text-muted">(Fusce tellus sed augue semper porta)</span></span>
                                </div>
                                <div className="list_1_right2 mt-4">
                                    <ul className="nav nav-tabs mb-0  flex-wrap  border-0 tab_click">
                                        <li className="nav-item">
                                            <a href="#profile1" data-bs-toggle="tab" aria-expanded="true"
                                                className="nav-link active">
                                                <span className="d-md-block">Latest</span>
                                            </a>
                                        </li>

                                        <li className="nav-item">
                                            <a href="#profile2" data-bs-toggle="tab" aria-expanded="true" className="nav-link">
                                                <span className="d-md-block">Popular</span>
                                            </a>
                                        </li>

                                    </ul>
                                    <div className="tab-content mt-4">

                                        <div className="tab-pane active" id="profile1">

                                            <div className="list_1_right2_inner row border-top mt-4 pt-4 mx-0">
                                                <div className="col-md-4 col-sm-4 ps-0">
                                                    <div className="list_1_right2_inner_left">
                                                        <a to="/"><img src="asset/image/13.jpg" className="img-fluid"
                                                            alt="abc" /></a>
                                                    </div>
                                                </div>
                                                <div className="col-md-8 col-sm-8">
                                                    <div
                                                        className="row row-cols-1 row-cols-lg-2 row-cols-md-1 list_1_right2_inner_right_inner">
                                                        <div className="col">
                                                            <div className="list_1_right2_inner_right">
                                                                <b className="d-block mb-3 fs-5"><a to="/"><i
                                                                    className="bi bi-heart text-danger me-2 align-middle"></i>
                                                                    Sed Cursus </a></b>
                                                                <ul className="font_15 mb-0">
                                                                    <li className="d-flex"><b className="me-2"> Age:</b> <span>26 Yrs
                                                                        Height: 5 Ft 5 In</span></li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Religion:</b>
                                                                        <span> Christian</span>
                                                                    </li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Caste:</b> <span>
                                                                        English</span></li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Location:</b>
                                                                        <span> India/ Maharastra / Mumbai</span>
                                                                    </li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Education:</b>
                                                                        <span> BBA</span>
                                                                    </li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Profession:</b>
                                                                        <span> Clerk</span>
                                                                    </li>
                                                                    <li className="d-flex mt-2"><b className="me-2"> Annual Income:</b>
                                                                        <span> 3 - 5 Lakhs</span>
                                                                    </li>
                                                                </ul>
                                                                <span className="d-block mt-3"><Link className="button"
                                                                    to="/"><i
                                                                        className="bi bi-person-fill me-1 align-middle"></i>
                                                                    View Full Profile</Link></span>
                                                            </div>
                                                        </div>
                                                        <div className="col">
                                                            <div className="list_1_right2_inner_right">
                                                                <p className="mt-1">Integer non nisl elit in ac tempor ante, eget
                                                                    iaculis augue. Nuncekon dolor mi, accumsan quis ante id,
                                                                    eleifend suscipit purus. Praesent augue eros, consectetur eu
                                                                    eleifend inno, eget condimentum auctor, libero ipsum viverra
                                                                    nisi, at vulputate ex mi suscipit nunc ut dui malesuada
                                                                    ornare ut id tellus.</p>
                                                                <ul className="mb-0 d-flex social_brands">
                                                                    <li><Link className="bg-primary d-inline-block text-white text-center"
                                                                        to="/"><i
                                                                            className="bi bi-facebook"></i></Link></li>
                                                                    <li className="ms-2"><Link
                                                                        className="bg-success d-inline-block text-white text-center"
                                                                        to="/"><i
                                                                            className="bi bi-instagram"></i></Link></li>
                                                                    <li className="ms-2"><Link
                                                                        className="bg-warning d-inline-block text-white text-center"
                                                                        to="/"><i
                                                                            className="bi bi-linkedin"></i></Link></li>
                                                                    <li className="ms-2"><Link
                                                                        className="bg-info d-inline-block text-white text-center"
                                                                        to="/"><i
                                                                            className="bi bi-pinterest"></i></Link></li>
                                                                    <li className="ms-2"><Link
                                                                        className="bg-danger d-inline-block text-white text-center"
                                                                        to="/"><i className="bi bi-youtube"></i></Link>
                                                                    </li>
                                                                </ul>
                                                                <span className="d-block mt-3"><Link className="button button_1"
                                                                    to="/"><i
                                                                        className="bi bi-person-fill me-1 align-middle"></i>
                                                                    View Detail</Link></span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                                <div className="paging">
                                    <ul className="mb-0  paginate text-center  mt-4">
                                        <li className="d-inline-block mt-1 mb-1"><a className="border d-block" to="/"><i
                                            className="bi bi-chevron-left"></i> </a></li>
                                        <li className="d-inline-block mt-1 mb-1"><a className="border d-block active"
                                            to="/">1</a></li>
                                        <li className="d-inline-block mt-1 mb-1"><a className="border d-block" to="/">2</a>
                                        </li>

                                        <li className="d-inline-block mt-1 mb-1"><a className="border d-block" to="/"><i
                                            className="bi bi-chevron-right"></i></a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
