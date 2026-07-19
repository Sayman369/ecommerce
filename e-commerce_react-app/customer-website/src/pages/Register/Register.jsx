import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Register.css";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const initialForm = {
    name: "",
    email: "",
    password: "",
    phone: "",
  };

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatus(null);

    try {
      await register(form);

      setStatus({
        type: "success",
        message: "Account created successfully!",
      });

      setForm(initialForm);

      navigate("/");
    } catch (error) {
      const backendMessage = error.response?.data?.message;
      setStatus({
        type: "error",
        message: backendMessage,
      });
      console.error("Registration error:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  return (
    <>
      <title>Register</title>

      <div className="register-container">
        <h1>Create Account</h1>

        <form className="register-form" onSubmit={handleRegister}>
          {status && (
            <div className={`status-alert alert-${status.type}`}>
              {`${status.type}: ${status.message}`}
            </div>
          )}

          <div className="name-field register-form-field">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="phone-field register-form-field">
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="email-field register-form-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="password-field register-form-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-form-button">
            <button type="submit" className="register-button">
              Register
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Register;
