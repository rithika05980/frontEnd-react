import  { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate("/form1");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="page">
      <form className="loginform" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input type="email" placeholder="Enter Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />

        <input type="password" placeholder="Enter Password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />

        <button type="submit" className="button">
          Login
        </button>
      </form>
    </div>
  );
}

