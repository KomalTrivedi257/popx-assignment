import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="mobile">

        <div className="landing-content">

          <div></div>

          <div className="bottom-content">

            <h1>Welcome to PopX</h1>

            <p>
              Lorem ipsum dolor sit amet,
              <br />
              consectetur adipiscing elit.
            </p>

            <button
              className="create-btn"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>

            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Already Registered? Login
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Landing;