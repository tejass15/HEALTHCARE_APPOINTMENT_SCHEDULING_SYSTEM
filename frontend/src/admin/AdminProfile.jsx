import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminLayout";
import "../css/adminProfile.css";

const AdminProfile = () => {

  const [admin, setAdmin] =
    useState({

      fullName: "",
      email: "",
      password: ""
    });

  const [loading, setLoading] =
    useState(true);

  const adminId =
    sessionStorage.getItem("userId");

  const token =
    sessionStorage.getItem("token");

  // LOAD ADMIN

  useEffect(() => {

    // eslint-disable-next-line react-hooks/immutability
    loadAdmin();

  }, []);

  const loadAdmin =
    async () => {

      try {

        const response =
          await axios.get(

            `http://localhost:8080/api/admin/profile/${adminId}`,

            {
              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );

        setAdmin({

          fullName:
            response.data.fullName,

          email:
            response.data.email,

          password: ""
        });

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

  // HANDLE CHANGE

  const handleChange =
    (e) => {

      setAdmin({

        ...admin,

        [e.target.name]:
          e.target.value
      });
    };

  // UPDATE PROFILE

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.put(

          `http://localhost:8080/api/admin/profile/${adminId}`,

          admin,

          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        alert(
          "Profile Updated Successfully"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Update Failed"
        );
      }
    };

  return (

    <div className="admin-profile-page">

      <AdminSidebar />

      <div className="admin-profile-container">

        <h1 className="profile-title">
          Admin Profile
        </h1>

        {
          loading ? (

            <h3>
              Loading...
            </h3>

          ) : (

            <div className="profile-card">

              <div className="profile-avatar">

                {
                  admin.fullName
                  ?.charAt(0)
                }

              </div>

              <h2>
                {admin.fullName}
              </h2>

              <p>
                Administrator
              </p>

              <form
                onSubmit={handleSubmit}
              >

                <div className="form-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={admin.fullName}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={admin.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label>
                    New Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={admin.password}
                    onChange={handleChange}
                    placeholder="Enter new password"
                  />

                </div>

                <button type="submit">

                  Update Profile

                </button>

              </form>

            </div>
          )
        }

      </div>

    </div>
  );
};

export default AdminProfile;