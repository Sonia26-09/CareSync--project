import React from 'react'
import './WhyChoose.css'

import image1 from '../../../assets/personalize.png'
import image2 from '../../../assets/trustcare.png'
import image3 from '../../../assets/empower.png'

const WhyChoose = () => {
  return (
    <div className="container">
      <h1 className="text-center why-heading">Why Choose Us</h1>

      <div className="row">

        <div className="col-lg-4 col-md-6 mb-4">
          <div className="why-card">
            <img src={image1} alt="Personalized Excellence" />

            <h2>Personalized Excellence</h2>

            <p>
              CareSync provides personalized healthcare with compassion
              and excellence. Our experienced doctors deliver expert
              care and accurate diagnosis.
            </p>
          </div>
        </div>

        <div className="col-lg-4 col-md-6 mb-4">
          <div className="why-card">
            <img src={image2} alt="Trust and Care" />

            <h2>Trust and Care</h2>

            <p>
              CareSync is built on the foundation of trust and care,
              ensuring every patient receives compassionate and
              reliable healthcare.
            </p>
          </div>
        </div>

        <div className="col-lg-4 col-md-6 mb-4">
          <div className="why-card">
            <img src={image3} alt="Empowering Wellness Journey" />

            <h2>Empowering Wellness Journey</h2>

            <p>
              CareSync empowers patients to take control of their
              health and wellness journey through education,
              support, and guidance.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default WhyChoose