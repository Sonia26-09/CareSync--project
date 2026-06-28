import React from 'react'
import './ShortIntro.css'
import hos from '../../../assets/hos.jpg';
const ShortIntro = () => {
  return (
    <>
    <div className="intro-container">
        < div className="row">
        <div className="col-md-6 img-container">
         <img src={hos} alt="hospimage" className='hos-image'/>
         </div>
        <div className="col-md-6 info-container">
         <h1>CareSync</h1>
         <h6>A Super Specility Hospital</h6>
        <p>
  CareSync is a trusted healthcare provider committed to delivering quality medical care with compassion. Our experienced doctors and advanced facilities ensure personalized treatment in a comfortable and supportive environment.
</p>

<p>
  We offer a wide range of specialties and focus on patient safety, satisfaction, and well-being. Through modern technology and expert care, we strive to provide the best healthcare experience for every patient.
</p>
         <button className="btn btn-primary">Book A Appointment Now</button>
        </div>

    </div>
    </div>
    </>
  )
}

export default ShortIntro