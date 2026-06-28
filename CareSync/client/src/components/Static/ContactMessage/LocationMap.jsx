import React from 'react'

const LocationMap = () => {
  return (
    <>
    <div className="location-map">
    <iframe
  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13935.827163720141!2d75.70225624999999!3d29.165945524195628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1782098729982!5m2!1sen!2sin"
  width="100%"
  height="400"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
</div>
    </>
  )
}

export default LocationMap
