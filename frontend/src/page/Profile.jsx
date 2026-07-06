import { useState, useEffect } from "react";
import axios from "axios";
import "../css/profile.css";
import PatientLayout from "../components/PatientLayout";

const Profile = () => {

  const token = sessionStorage.getItem("token");

  const userId = sessionStorage.getItem("userId");

  const [isEditing, setIsEditing] = useState(false);

  const [loading, setLoading] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    address: ""
  });

  // LOAD PATIENT PROFILE
  useEffect(() => {

    // eslint-disable-next-line react-hooks/immutability
    loadProfile();

  }, []);

  const loadProfile = async () => {

    try {

      const response = await axios.get(

        `http://localhost:8080/api/patients/${userId}`,

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("FULL PATIENT:", response.data);

      setProfile({

        fullName: response.data.fullName || "",

        email: response.data.email || "",

        phone: response.data.phone || "",

        age: response.data.age || "",

        gender: response.data.gender || "",

        address: response.data.address || ""

      });

    } catch (error) {

      console.log(error);
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setProfile({

      ...profile,

      [e.target.name]: e.target.value

    });
  };

  // UPDATE PROFILE
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await axios.put(

        `http://localhost:8080/api/patients/${userId}`,

        profile,

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(response.data);

      alert("🎉 Profile Updated Successfully!");

      setIsEditing(false);

      loadProfile();

    } catch (error) {

      console.error(error);

      alert("Failed to update profile");
    }

    finally {

      setLoading(false);
    }
  };

  return (

    <div className="profile-page-container">

      <PatientLayout />

      <div className="profile-workspace">

        <div className="profile-card shadow-sm animate__animated animate__fadeIn">

          {/* HEADER */}
          <div className="profile-header text-center text-white p-4">

            <div className="profile-avatar-wrapper mb-2">

              <i className="bi bi-person-circle display-3"></i>

            </div>

            <h2 className="fw-bold m-0">

              {profile.fullName || "Patient Profile"}

            </h2>

            <span className="badge bg-white text-primary mt-2 rounded-pill px-3 fw-bold">

              PATIENT

            </span>

          </div>

          {/* BODY */}
          <div className="profile-body p-4 bg-white">

            <form onSubmit={handleSubmit}>

              <div className="row g-3">

                {/* FULL NAME */}
                <div className="col-md-6">

                  <label className="form-label-custom">

                    Full Name

                  </label>

                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    required
                  />

                </div>

                {/* EMAIL */}
                <div className="col-md-6">

                  <label className="form-label-custom">

                    Email Address

                  </label>

                  <input
                    type="email"
                    className="form-control form-input-custom"
                    name="email"
                    value={profile.email}
                    disabled
                  />

                </div>

                {/* PHONE */}
                <div className="col-md-6">

                  <label className="form-label-custom">

                    Phone Number

                  </label>

                  <input
                    type="text"
                    className="form-control form-input-custom"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                </div>

                {/* AGE */}
                <div className="col-md-3">

                  <label className="form-label-custom">

                    Age

                  </label>

                  <input
                    type="number"
                    className="form-control form-input-custom"
                    name="age"
                    value={profile.age}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                </div>

                {/* GENDER */}
                <div className="col-md-3">

                  <label className="form-label-custom">

                    Gender

                  </label>

                  <select
                    className="form-select form-input-custom"
                    name="gender"
                    value={profile.gender}
                    onChange={handleChange}
                    disabled={!isEditing}
                  >

                    <option value="">Select</option>

                    <option value="Male">
                      Male
                    </option>

                    <option value="Female">
                      Female
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>

                {/* ADDRESS */}
                <div className="col-12">

                  <label className="form-label-custom">

                    Address

                  </label>

                  <textarea
                    className="form-control form-input-custom"
                    name="address"
                    rows="3"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                  ></textarea>

                </div>

              </div>

              {/* BUTTONS */}
              <div className="profile-actions text-end mt-4">

                {!isEditing ? (

                  <button
                    type="button"
                    className="btn btn-primary px-4 rounded-pill fw-bold shadow-sm"
                    onClick={() => setIsEditing(true)}
                  >

                    <i className="bi bi-pencil-square me-2"></i>

                    Edit Profile

                  </button>

                ) : (

                  <div className="d-flex justify-content-end gap-2">

                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4 rounded-pill fw-bold"
                      onClick={() => setIsEditing(false)}
                    >

                      Cancel

                    </button>

                    <button
                      type="submit"
                      className="btn btn-success px-4 rounded-pill fw-bold shadow-sm"
                      disabled={loading}
                    >

                      {loading
                        ? "Saving Changes..."
                        : "Save Changes"}

                    </button>

                  </div>

                )}

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;