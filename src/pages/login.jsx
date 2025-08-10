import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [prvEmail, setPrvEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (login(email, password)) {
      navigate("/");
    } else {
      e.target.email.value = "";
      e.target.password.value = "";
      setPrvEmail(email);
      setError("Invalid email or password");
      setTimeout(() => {
        setError("");
      }, 3000);
    }
  };

  return (
    <div className="login">
      <div className="login-container">
        <h2>Login</h2>
        {error && <p className="danger mb-2">{error}</p>}
        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Email" required value={prvEmail} onChange={(e) => setPrvEmail(e.target.value)}/>
          <input type="password" name="password" placeholder="Password" required />
          <button className="button" type="submit">Login</button>
        </form>
        
      </div>
    </div>
  );
};

export default Login;
