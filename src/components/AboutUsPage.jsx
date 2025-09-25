import React,{useState,useEffect} from 'react'
import Navbar2 from './Navbar2'
import Footer from '../components/footer'
import axios from 'axios';


export default function AboutUsPage() {
    const [Aboutus, setAboutus] = useState({});  // Start with null to handle loading state

    useEffect(() => {
        axios.get("http://localhost:5000/aboutus")
            .then(response => {
                console.log("Fetched Data:", response.data); // Debugging
                setAboutus(response.data);
            })
            .catch(error => console.log("Error fetching data:", error));
    }, []);
  return (
       
    <>
    <Navbar2/>
          <section id="center" className="center_about pt-4 bg-danger">
              <div className="container-xl">
                  <div className="row center_price1 text-center">
                      <div className="col-md-12">
                          <b className="fs-5 d-block mb-3 text-warning">#1 WEDDING WEBSITE</b>
                          <h1 className="text-white font_50">About Us</h1>
                          <p className="mt-3 text-white mb-0 fs-5">Most Trusted and best Matrimony Service in the World.</p>
                      </div>
                  </div>
              </div>
          </section>
          <section id="about_pg" className="pb-5">
              <div className="container-xl">
                  <div className="row row-cols-1 row-cols-md-3 about_pg1  mx-auto">
                      <div className="col">
                          <div className="about_pg1_left shadow bg-white p-4 rounded-3 text-center hvr-grow mx-2">
                              <span className="text-danger fs-1 mb-3 d-block"><i className="bi bi-person-check"></i></span>
                              <b className="d-block fs-5">Genuine profiles</b>
                              <p className="mb-0 mt-3">The most trusted wedding matrimony brand</p>
                          </div>
                      </div>
                      <div className="col">
                          <div className="about_pg1_left shadow bg-white p-4 rounded-3 text-center hvr-grow  mx-2">
                              <span className="text-danger fs-1 mb-3 d-block"><i className="bi bi-shield-lock"></i></span>
                              <b className="d-block fs-5">Most trusted</b>
                              <p className="mb-0 mt-3">The most trusted wedding matrimony brand</p>
                          </div>
                      </div>
                      <div className="col">
                          <div className="about_pg1_left shadow bg-white p-4 rounded-3 text-center hvr-grow  mx-2">
                              <span className="text-danger fs-1 mb-3 d-block"><i className="bi bi-arrow-through-heart"></i></span>
                              <b className="d-block fs-5">1200+ weddings</b>
                              <p className="mb-0 mt-3">The most trusted wedding matrimony brand</p>
                          </div>
                      </div>
                  </div>
                  <div className="row row-cols-1 row-cols-md-2 about_pg2 mt-5">
                      <div className="col">
                          <div className="about_pg2_left position-relative">
                              <div className="about_pg2_left1">
                                  <img src="asset/image/32.jpg" alt="abc" className="w-75 rounded-3"/>
                              </div>
                              <div className="about_pg2_left2 position-absolute bottom-0 text-end">
                                  <img src="asset/image/33.jpg" alt="abc" className="w-75"/>
                              </div>
                          </div>
                      </div>

                   
                                  <div className="col">
                                      <div className="about_pg2_right">
                                          <h1 className="text-uppercase font_50">{Aboutus.title_h1}</h1>
                                          <h2 className="text-danger text-uppercase">{Aboutus.title_h2}</h2>
                              <p className="mt-4 mb-4" style={{ textAlign: "justify" }}>{Aboutus.description}</p>
                                          <span><a className="text-danger" href="#">{Aboutus.link_text}</a> to start your matrimony service now.</span>
                              <p className="border-top mt-4 pt-4 mb-4" style={{ textAlign: "justify" }}>
                                  {Aboutus.link_paragraph}
                              </p>


                                          <ul className="mb-0 d-flex justify-content-between flex-wrap">
                                              <li className="d-flex">
                                                  <span className="d-inline-block text-center bg_blue text-white rounded-circle cont_icon me-3">
                                                      <i className="bi bi-telephone"></i>
                                                  </span>
                                                  <span className="flex-column">
                                                      <span className="text-muted d-block">Enquiry</span>
                                                      <b className="d-block fs-5">{Aboutus.contact_number}</b>
                                                  </span>
                                              </li>
                                              <li className="d-flex">
                                                  <span className="d-inline-block text-center bg_blue text-white rounded-circle cont_icon me-3">
                                                      <i className="bi bi-envelope"></i>
                                                  </span>
                                                  <span className="flex-column">
                                                      <span className="text-muted d-block">Get Support</span>
                                                      <b className="d-block fs-5">{Aboutus.email}</b>
                                                  </span>
                                              </li>
                                          </ul>
                                      </div>
                                  </div>

                  </div>
              </div>
          </section>
    <Footer/>
    </>

  )
}
// INSERT INTO aboutus(title_h1, title_h2, description, link_text, link_paragraph, contact_number, email)
// VALUES
//     ("Welcome to", "Mani Matrimony", "Best wedding matrimony... page when looking at its layout.",
//         "Click here", "thevapatra contenta ithula write pannikkala", "+01 1234 5678", "info@gmail.com");
