import React from 'react'
import './PatientReviews.css'
import ReviewsData from './PatientReviews.json'

const PatitentReviews = () => {
  return (
    <>
      <div className="review-container">
        <div className="heading-container">
          <p>Testimonial</p>
          <h1>What Our Patients</h1>
          <h1>Says About Us</h1>
        </div>

        <div className="row why-container justify-content-center">
          {ReviewsData.map((d) => (
            <div className="col-md-3 review-card" key={d.id}>
              <img
                src={d.pic}
                alt="userpic"
                width="100px"
                className="review-img"
              />

              <p className="user-details">
                {d.name}
                <br />
                {d.address}
              </p>

              <div className="icon">
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star active-star"></span>
                <span className="fas fa-star-half-alt active-star"></span>
              </div>

              <h3>{d.commentTitle}</h3>

              <p>{d.commentDescription}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default PatitentReviews