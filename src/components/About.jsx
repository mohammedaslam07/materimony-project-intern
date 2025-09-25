import React from 'react'

 function About() {
    return (
        <div>
            <section id="meet" className="pt-5 pb-5 bg_light">
                <div className=
                    "container-xl">
                    <div className=
                        "row exep_1 mb-4">
                        <div className=
                            "col-md-12">
                            <span className=
                                "text-uppercase text-muted d-block">Meet from home</span>
                            <b className=
                                "d-block fs-3 mt-2">Impress them Over the  <span className=
                                    "text-danger">Distance</span></b>
                        </div>
                    </div>
                    <div className= "row  meet_1">
                        <div className="col-md-7">
                            <div className= "meet_1_left">
                                <b className="d-block fs-5">Jeevansathi Match Hour</b>
                                <hr className="line" />
                                <p className="mb-0 w-75">Ne Mei Sanctus Laoreet, Mel Ne Tollit Nominavi, Graece Utamur Ea Has. Cu Inani Intellegam Mel, Ne Pri Audiam Urbanitas Accommodare.Per Ex Facer Ornatus Delenit.  </p>
                                <b className="d-block fs-5 mt-4">Voice & Video Calling</b>
                                <hr className="line" />
                                <p className="mb-0 w-75">Ne Mei Sanctus Laoreet, Mel Ne Tollit Nominavi, Graece Utamur Ea Has. Cu Inani Intellegam Mel, Ne Pri Audiam Urbanitas Accommodare.Per Ex Facer Ornatus Delenit.  </p>
                                <b className="d-block fs-5 mt-4">Introducing Video Profiles</b>
                                <hr className="line" />
                                <p className="mb-0 w-75">Ne Mei Sanctus Laoreet, Mel Ne Tollit Nominavi, Graece Utamur Ea Has. Cu Inani Intellegam Mel, Ne Pri Audiam Urbanitas Accommodare.Per Ex Facer Ornatus Delenit.  </p>
                            </div>
                        </div>
                        <div className="col-md-5">
                            <div className="meet_1_right">
                                <div id="carouselExampleCaptions1" className="carousel slide" data-bs-ride="carousel">
                                    <div className="carousel-indicators">
                                        <button type="button" data-bs-target="#carouselExampleCaptions1" data-bs-slide-to="0" className="active" aria-label="Slide 1" aria-current="true"></button>
                                        <button type="button" data-bs-target="#carouselExampleCaptions1" data-bs-slide-to="1" aria-label="Slide 2" className=""></button>
                                        <button type="button" data-bs-target="#carouselExampleCaptions1" data-bs-slide-to="1" aria-label="Slide 3" className=""></button>
                                    </div>
                                    <div className="carousel-inner">
                                        <div className="carousel-item active">
                                            <img src="asset/image/2.jpg" className="img-fluid" alt="abc" />
                                        </div>
                                        <div className= "carousel-item">
                                            <img src="asset/image/3.jpg" className="img-fluid" alt="abc" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="asset/image/4.jpg" className="img-fluid" alt="abc" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default About