import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import DoctorData from "./DoctorsData.json";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes } from "date-fns";

const Appointment = () => {
  const { id } = useParams();

  const [docinfo, setdocinfo] = useState({});
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());

  // Find doctor by id
  const getDocinfo = () => {
    const doctor = DoctorData.find(
      (doc) => String(doc.id) === String(id)
    );

    setdocinfo(doctor);
    console.log(doctor);
  };

  useEffect(() => {
    getDocinfo();
  }, [id]);

  return (
    <>
      <div className="container docinfo-container">
        <div className="row m-3">
          {/* Doctor Image & Info */}
          <div className="col-md-3 d-flex flex-column justify-content-center align-items-center">
            <img
              src={docinfo?.pic}
              alt="Doctor"
              height={200}
              width={200}
            />

            <h6>{docinfo?.name}</h6>

            <h6
              className={
                docinfo?.available ? "text-success" : "text-danger"
              }
            >
              {docinfo?.available ? "Available" : "Not Available"}
            </h6>
          </div>

          {/* Doctor Details */}
          <div className="col-md-8 d-flex flex-column justify-content-center m-3">
            <h6>Experience: {docinfo?.experience} Year's</h6>

            <h6>About Doctor</h6>
            <p>{docinfo?.about}</p>

            <h5>Consultation Fee: ₹{docinfo?.fee}</h5>

            {/* Date Time Picker */}
            <div className="date-time mt-3">
            <h6 class="">Select Your Booking Date & Time :👇</h6>
              <DatePicker
                className="calender"
                minDate={new Date()}
                selected={selectedDateTime}
                onChange={(date) => setSelectedDateTime(date)}
                showTimeSelect
                timeFormat="h:mm aa"
                timeIntervals={30}
                dateFormat="d-MMM-yyyy h:mm aa"
                timeCaption="Time"
                minTime={setHours(setMinutes(new Date(), 0), 9)}
                maxTime={setHours(setMinutes(new Date(), 0), 22)}
              />

              <p className="mt-2">
                <strong>Your Selected Booking:</strong>{" "}
                {selectedDateTime
                  ? selectedDateTime.toLocaleString()
                  : "Please Select a Date & Time"}
              </p>
            </div>

            <button
              className="btn btn-primary w-50"
              disabled={!docinfo?.available}
            >
              {docinfo?.available
                ? "Book Now"
                : "Doctor Not Available"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Appointment;