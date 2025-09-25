import React from 'react'
 function Banner() {
  return (
    <div>
          <section id="center" class="center_home">
              <div class="center_m bg_back">
                  <div class="container-xl">
                      <div class="row center_home1">
                          <div class="col-md-8">
                              <div class="center_home1_left text-center">
                                  <h1 class="font_50 text-white">Now chat for free</h1>
                                  <b class="text-white">Finding your perfect match just became easier</b>
                              </div>
                          </div>
                          <div class="col-md-4">
                              <div class="center_home1_right p-3 bg-white rounded-3">
                                  <b class="text-capitalize d-block font_13  mb-2">Create profile for</b>
                                  <select class="form-select" aria-label="Default select example">
                                      <option selected="">Select</option>
                                      <option value="1">Self</option>
                                      <option value="2">Son</option>
                                      <option value="3">Daughter</option>
                                      <option value="4">Brother</option>
                                      <option value="5">Sister</option>
                                  </select>
                                  <b class="text-capitalize d-block font_13 mb-2 mt-3">Email Address</b>
                                  <input class="form-control" placeholder="info@gmail.com" type="text" />
                                  <b class="text-capitalize d-block font_13  mb-2 mt-3">Mobile No.</b>
                                  <input class="form-control" placeholder="+91" type="text" />
                                  <b class="text-capitalize d-block font_13 mb-2 mt-3">Create Password</b>
                                  <div class="input-group border_light">
                                      <input type="password" class="form-control bg-transparent border-0" placeholder="Type Password" />
                                      <span class="input-group-btn">
                                          <button class="btn btn-primary bg-transparent border-0 rounded-0 text-black" type="button">
                                              <i class="bi bi-eye"></i> </button>
                                      </span>
                                  </div>
                                  <div class="form-check font_13 mt-3">
                                      <input class="form-check-input" type="checkbox" value="" id="invalidCheck" required="" />
                                      <label class="form-check-label " for="invalidCheck">
                                          I agree to the <a class="text-danger" href="#">Terms & Conditions</a>  and <a class="text-danger" href="#">Privacy Policy</a>
                                      </label>
                                  </div>
                                  <div class="form-check font_13 mt-2">
                                      <input class="form-check-input" type="checkbox" value="" id="invalidCheck" required="" />
                                      <label class="form-check-label" for="invalidCheck">
                                          Receive emails on latest offers & membership perks
                                      </label>
                                  </div>
                                  <span class="d-block mt-3 text-center"><a class="d-block button" href="#">Register For Free</a></span>
                                  <span class="d-block mt-2 text-center font_13">Manage your contact & profile privacy settings, anytime!</span>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>

    </div>
  )
}

export default Banner