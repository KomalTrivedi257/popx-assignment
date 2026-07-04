import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import InputField from "../components/InputField";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/profile");
  };

  return (
    <Layout>
      <div className="login-page">

        <h1>
          Signin to your <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <InputField
          label="Email Address"
          type="email"
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
        />

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>
    </Layout>
  );
}

export default Login;