import { useState } from "react";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validateLogin = () => {
    if (email.trim() === "") {
      setMessage("Email Required");
    } else if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
    } else {
      setMessage("Login Successful");
    }
  };

  return (
    <div>
      <h2>Login Form</h2>

      <input type="email" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
      <br />
      <br />

      <button onClick={validateLogin}>Login</button>

      <p>{message}</p>
    </div>
  );
};

export default LoginForm;