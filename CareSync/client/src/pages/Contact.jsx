import React from 'react'
import ContactMessage from '../components/Static/ContactMessage/ContactMessage'

const Contact = () => {
  return (
    <>
    <div className='d-flex mt-3 justify-content-center'>
      <h6> 
        {" "}
        <i className="fa-solid fa-phone ms-4"></i> Emergency Call :1234678876</h6>
      <h6> 
        {" "}
        <i className="fa-solid fa-clock ms-4"></i> 10:00am to 10:00pm</h6>
      <h6> 
        {" "}
        <i className="fa-solid fa-envelope ms-4"></i> help@caresync.com
        </h6>
    </div>
    <ContactMessage/>
    </>
  )
}

export default Contact
