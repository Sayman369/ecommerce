import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const initialForm = {
    email: "",
    password: "",
  };

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus(null);

    try {
      await login(form.email, form.password);
      
      setStatus({
        type: "success",
        message: "Logged in successfully!",
      });
      setForm(initialForm);
      
      navigate("/");
    } catch (error) {
      const backendMessage = error.response?.data?.message || error.message || "Invalid email or password.";
      
      setStatus({
        type: "error",
        message: backendMessage,
      });
      console.error("Login error:", error);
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
      <title>Login</title>

      <div className="login-container">
        <h1>Welcome Back</h1>

        <form className="login-form" onSubmit={handleLogin}>
          {status && (
            <div className={`status-alert alert-${status.type}`}>
              {status.message}
            </div>
          )}

          <div className="email-field login-form-field">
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

          <div className="password-field login-form-field">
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

          <div className="login-form-button">
            <button type="submit" className="login-button">
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;