import React, { useEffect } from 'react'
import Layout from '../../components/Layout/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { getAllAppointments } from '../../redux/actions/appointment'
import { Link, useNavigate } from 'react-router-dom'

const AllAppointments = () => {
  const dispatch=useDispatch()
  const navigate=useNavigate()

  useEffect(() =>{
    dispatch(getAllAppointments())
  },[dispatch])

  const {appointments} =useSelector(state  => state.appointments)
  return (
    <Layout>
      <h1>All Appointments</h1>
      <table className="table">
  <thead>
    <tr>
      <th>SNO</th>
      <th>ID</th>
      <th>DATE</th>
      <th>AMOUNT</th>
      <th>STATUS</th>
      <th>PAYMENT</th>
      <th>Details/Edits</th>
    </tr>
  </thead>
  <tbody>

  </tbody><tbody>
  {appointments?.map((a, i) => (
    <tr key={i + 1}>
      <td>{i + 1}</td>
      <td>{a?._id}</td>
      <td>{a?.slotDate}</td>
       <td>{a?.amount}/-Rs</td>
        <td>{a?.status}</td>
         <td>
          <Link to={`/appointment-details/${a?._id}`}>
    More Details
  </Link>
         </td>
        
    </tr>
  ))}
</tbody>
</table>
    </Layout>
  )
}

export default AllAppointments