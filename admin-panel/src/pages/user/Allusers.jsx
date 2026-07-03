import React, { useEffect } from "react";
import Layout from "../../components/Layout/Layout";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../redux/actions/userAction";
import { Link } from "react-router-dom";

const Allusers = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const { users } = useSelector((state) => state.user);

  return (
    <Layout>
      <h4 className="text-center my-3">All Users</h4>

      <table className="table table-bordered table-striped mt-3">
        <thead>
          <tr>
            <th>SNo</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>PHONE</th>
            <th>DETAILS</th>
          </tr>
        </thead>

        <tbody>
          {users && users.length > 0 ? (
            users.map((user, i) => (
              <tr key={user._id}>
                <td>{i + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || "NA"}</td>
                <td>
                  <Link
                    to={`/user-details/${user._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    MORE DETAILS
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
};

export default Allusers;