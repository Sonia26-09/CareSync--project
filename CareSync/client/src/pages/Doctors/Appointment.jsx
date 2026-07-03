import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import DoctorData from "./DoctorsData.json";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes } from "date-fns";
import { useDispatch,useSelector } from "react-redux";
import { getDoctorDetails } from "../../redux/actions/doctorAction";
import { bookAppointment } from "../../redux/actions/authActions";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { reset } from "../../redux/slice/authSlice";
const Appointment = () => {
  const { id } = useParams();
  const [docinfo, setdocinfo] = useState(null);
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());
   const dispatch = useDispatch();
   const navigate=useNavigate();

useEffect(() => {
  dispatch(getDoctorDetails(id));
}, [dispatch, id]);

const { doctor } = useSelector((state) => state.doctor);
  // Find doctor by id
  

  useEffect(() => {
    if(doctor){
      setdocinfo(doctor);
    }

  }, [doctor]);

  //get date and time
  const extractDate = (dateObj) => {
  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const year = dateObj.getFullYear();
  return `${day}-${month}-${year}`;
};

const extractTime = (ObjectTime) => {
  let hours = ObjectTime.getHours();
  const minutes = ObjectTime.getMinutes();
  const second = ObjectTime.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours ? hours : 12;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
    2,
    "0"
  )}:${String(second).padStart(2, "0")} ${ampm}`;
};
 const {success,error,user}=useSelector(state =>state.auth)
  const handleBooking = () => {
    const bookingData = {
    userId:user?._id,
    doctorId:id,
    amount:docinfo?.fees,
     slotDate:extractDate(selectedDateTime),
     slotTime:extractTime(selectedDateTime),
  }
  dispatch(bookAppointment(bookingData));

  if(success)
  {
    toast.success("Booking Successful");
    navigate('/user/appointments')
    dispatch(reset());
  }

  if(error){
    toast.error(error);
    dispatch(reset());
  }
}
  return (
    <>
      <div className="container docinfo-container">
        <div className="row m-3">
          {/* Doctor Image & Info */}
          <div className="col-md-3 d-flex flex-column justify-content-center align-items-center">
            <img
             src={`data:image/jpeg;base64,${docinfo?.image}`}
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

            <h5>Consultation Fee: ₹{docinfo?.fees}</h5>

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
               onClick={handleBooking}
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