import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { getAllAppointments } from '../../redux/actions/authActions'
import { Link } from 'react-router'
import { cancelStatus } from "../../redux/actions/authActions";
import toast from "react-hot-toast";
import { reset } from "../../redux/slice/authSlice";
import { useNavigate } from 'react-router';
const MyAppointments = () => {
  const dispatch = useDispatch();
 const navigate = useNavigate();
  const { appointments, success, error, user } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    const localData = localStorage.getItem('appData');

    if (!localData) return;

    const appData = JSON.parse(localData);

    if (appData?.user?._id) {
      dispatch(getAllAppointments(appData.user._id));
    }
  }, [dispatch]);

  const handleCancel = async (id) => {
    const result = await dispatch(cancelStatus(id));

    if (cancelStatus.fulfilled.match(result)) {
      toast.success("Cancel Successfully");
      window.location.reload();
    } else {
      toast.error(result.payload);
    }
  };

  useEffect(() => {
  if (success) {
    toast.success("Booking Successful");
    navigate("/user/appointments");
    dispatch(reset());
  }

  if (error) {
    toast.error(error);
    dispatch(reset());
  }
}, [success, error, dispatch, navigate]);
  return (
    <>
      <h1>MyAppointments</h1>

      <table className="table">
        <thead>
          <tr>
            <th>SNO</th>
            <th>Booking Date</th>
            <th>Fees</th>
            <th>Status</th>
            <th>Details</th>
            <th>Update Booking</th>
          </tr>
        </thead>

        <tbody>
          {appointments?.length > 0 &&
            appointments?.map((a, i) => (
              <tr key={i + 1}>
                <td>{i + 1}</td>
                <td>{a?.slotDate}</td>
                <td>{a?.amount}</td>
                <td>{a?.status}</td>

                <td>
                  <Link to={`/user/appointments/${a._id}`}>
                    View Details
                  </Link>
                </td>

                <td>
                  {a?.status == 'pending' ? (
                    <button
                      className="btn btn-danger"
                      onClick={() => handleCancel(a?._id)}   
                    >
                      Cancel
                    </button>
                  ) : (
                    "NA"
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </>
  )
}

export default MyAppointments