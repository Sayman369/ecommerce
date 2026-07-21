import { useState, useEffect } from "react";
import api from "../../api/axios";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: "", text: "" });

  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    label: "home",
    street: "",
    city: "",
    country: "",
    isDefault: false,
  });

  const fetchProfileData = async () => {
    try {
      const response = await api.get("/api/profile");
      const data = response.data.customer;
      setProfile({
        name: data.name,
        email: data.email,
        phone: data.phone,
      });
    } catch (err) {
      console.error("Failed to load profile", err);
    }
  };

  const fetchAddresses = async () => {
    try {
      const response = await api.get("/api/addresses");
      setAddresses(response.data.addresses || []);
    } catch (err) {
      console.error("Failed to load addresses", err);
    }
  };

  useEffect(() => {
    const fetchData = () => {
      fetchProfileData();
      fetchAddresses();
    };
    fetchData();
  }, []);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage({ type: "", text: "" });

    if (profile.phone && !/^01[0125][0-9]{8}$/.test(profile.phone)) {
      setProfileMessage({
        type: "error",
        text: "Please enter a valid phone number (e.g., 01012345678).",
      });
      return;
    }

    try {
      await api.put("/api/profile", profile);
      setProfileMessage({
        type: "success",
        text: "Profile updated successfully!",
      });
      setIsEditingProfile(false);
      fetchProfileData();
      setTimeout(() => setProfileMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setProfileMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to update profile.",
      });
    }
  };

  const handleCancelProfileEdit = () => {
    setIsEditingProfile(false);
    fetchProfileData();
    setProfileMessage({ type: "", text: "" });
  };

  const handleAddressChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddressForm({
      ...addressForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const openAddAddress = () => {
    setEditingAddressId(null);
    setAddressForm({
      label: "home",
      street: "",
      city: "",
      country: "",
      isDefault: false,
    });
    setShowAddressForm(true);
  };

  const openEditAddress = (address) => {
    setEditingAddressId(address._id);
    setAddressForm({
      label: address.label,
      street: address.street,
      city: address.city,
      country: address.country,
      isDefault: address.isDefault,
    });
    setShowAddressForm(true);
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAddressId) {
        await api.put(`/api/addresses/${editingAddressId}`, addressForm);
      } else {
        await api.post("/api/addresses", addressForm);
      }
      setShowAddressForm(false);
      fetchAddresses();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving address.");
    }
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        await api.delete(`/api/addresses/${id}`);
        fetchAddresses();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await api.patch(`/api/addresses/${id}/default`);
      fetchAddresses();
    } catch (err) {
      console.error("Failed to set default address", err);
    }
  };

  return (
    <>
    <title>Profile</title>
      <div className="profile-page-container">
        <div className="profile-layout-grid">
          <div className="profile-card">
            <div className="profile-card-header">
              <div>
                <h2>Personal Profile</h2>
                <p className="card-subtitle">
                  Manage your primary contact and login settings.
                </p>
              </div>
              {!isEditingProfile && (
                <button
                  className="edit-profile-btn"
                  onClick={() => setIsEditingProfile(true)}
                >
                  Edit Profile
                </button>
              )}
            </div>

            {profileMessage.text && (
              <div className={`form-alert ${profileMessage.type}`}>
                {profileMessage.text}
              </div>
            )}

            {isEditingProfile ? (
              <form onSubmit={handleProfileSubmit} className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                    placeholder="name@example.com"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    placeholder="01xxxxxxxxx"
                  />
                  <span className="input-tip">
                    Must match pattern starting with 010, 011, 012, or 015.
                  </span>
                </div>

                <div className="form-actions">
                  <button type="submit" className="save-btn">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="cancel-profile-btn"
                    onClick={handleCancelProfileEdit}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-static-view">
                <div className="info-item">
                  <span className="info-label">Full Name</span>
                  <p className="info-value">{profile.name || "—"}</p>
                </div>

                <div className="info-item">
                  <span className="info-label">Email Address</span>
                  <p className="info-value">{profile.email || "—"}</p>
                </div>

                <div className="info-item">
                  <span className="info-label">Phone Number</span>
                  <p className="info-value">{profile.phone || "—"}</p>
                </div>
              </div>
            )}
          </div>

          <div className="profile-card">
            <div className="address-card-header">
              <div>
                <h2>Saved Addresses</h2>
                <p className="card-subtitle">Your saved delivery locations.</p>
              </div>
              {!showAddressForm && (
                <button className="add-address-btn" onClick={openAddAddress}>
                  + Add New
                </button>
              )}
            </div>

            {showAddressForm ? (
              <div className="address-form-box">
                <h3>{editingAddressId ? "Edit Address" : "Add New Address"}</h3>
                <form
                  onSubmit={handleAddressSubmit}
                  className="inline-address-form"
                >
                  <div className="form-group">
                    <label>Label</label>
                    <select
                      name="label"
                      value={addressForm.label}
                      onChange={handleAddressChange}
                    >
                      <option value="home">Home</option>
                      <option value="work">Work</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Street Address</label>
                    <input
                      type="text"
                      name="street"
                      value={addressForm.street}
                      onChange={handleAddressChange}
                      required
                      placeholder="12 El Nasr St"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        name="city"
                        value={addressForm.city}
                        onChange={handleAddressChange}
                        required
                        placeholder="e.g. Cairo"
                      />
                    </div>
                    <div className="form-group">
                      <label>Country</label>
                      <input
                        type="text"
                        name="country"
                        value={addressForm.country}
                        onChange={handleAddressChange}
                        required
                        placeholder="e.g. Egypt"
                      />
                    </div>
                  </div>

                  <div className="checkbox-group">
                    <input
                      type="checkbox"
                      id="isDefault"
                      name="isDefault"
                      checked={addressForm.isDefault}
                      onChange={handleAddressChange}
                    />
                    <label htmlFor="isDefault">
                      Set as default delivery address
                    </label>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="submit-address-btn">
                      {editingAddressId ? "Save Changes" : "Add Address"}
                    </button>
                    <button
                      type="button"
                      className="cancel-address-btn"
                      onClick={() => setShowAddressForm(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="address-list">
                {addresses.length === 0 ? (
                  <div className="empty-addresses">
                    <p>You have no saved delivery addresses yet.</p>
                  </div>
                ) : (
                  addresses.map((addr) => (
                    <div
                      key={addr._id}
                      className={`address-item ${addr.isDefault ? "default-active" : ""}`}
                    >
                      <div className="address-meta">
                        <span className={`label-badge label-${addr.label}`}>
                          {addr.label === "home" ? "Home" : "Work"}
                        </span>
                        {addr.isDefault && (
                          <span className="default-badge">✓ Default</span>
                        )}
                      </div>
                      <p className="address-text">
                        {addr.street} <br />
                        {addr.city}, {addr.country}
                      </p>
                      <div className="address-actions">
                        {!addr.isDefault && (
                          <button
                            className="action-btn text-blue"
                            onClick={() => handleSetDefault(addr._id)}
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          className="action-btn text-dark"
                          onClick={() => openEditAddress(addr)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn text-red"
                          onClick={() => handleDeleteAddress(addr._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
