import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import InputField from "../components/InputField";
import "../styles/register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      alert("Please fill all required fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));

    navigate("/profile");
  };

  return (
    <Layout>
      <form className="register-page" onSubmit={handleSubmit}>

        <h1>
          Create your <br />
          PopX account
        </h1>

        <InputField
          label="Full Name"
          type="text"
          placeholder="Marry Doe"
          required
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />

        <InputField
          label="Phone Number"
          type="text"
          placeholder="9876543210"
          required
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <InputField
          label="Email Address"
          type="email"
          placeholder="marry@gmail.com"
          required
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <InputField
          label="Password"
          type="password"
          placeholder="********"
          required
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <InputField
          label="Company Name"
          type="text"
          placeholder="PopX"
          name="company"
          value={formData.company}
          onChange={handleChange}
        />

        <div className="agency">
          <p>
            Are you an Agency? <span>*</span>
          </p>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={formData.agency === "Yes"}
                onChange={handleChange}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
                value="No"
                checked={formData.agency === "No"}
                onChange={handleChange}
              />
              No
            </label>

          </div>
        </div>

        <button type="submit" className="create-btn">
          Create Account
        </button>

      </form>
    </Layout>
  );
}

export default Register;