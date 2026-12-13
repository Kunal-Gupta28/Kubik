import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserDataContext } from "../../context/UserContext";
import AuthLayout from "../../components/auth/AuthLayout";
import SubmitButton from "../../components/auth/SubmitButton";
import FieldLabel from "../../components/common/FieldLabel";
import TextInput from "../../components/common/TextInput";
import { EMAIL_REGEX, getPasswordError } from "../../lib/auth";
import { apiUrl } from "../../lib/api";

const UserSignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);

  const validate = () => {
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_REGEX.test(email)) newErrors.email = "Invalid email address.";

    const passwordError = getPasswordError(password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formHandler = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const newUserData = {
      fullname: { firstname: firstName, lastname },
      email,
      password,
    };

    try {
      const response = await axios.post(
        apiUrl("/users/register"),
        newUserData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 201) {
        const data = response.data;
        setUser(data.user);
        localStorage.setItem("token", data.token);
        navigate("/home");
      }
    } catch (error) {
      console.error("Registration error:", error.response?.data || error);
      if (error.response?.data?.message === "User already exists") {
        setErrors({ email: "An account with this email already exists." });
      } else {
        setErrors({ general: "Registration failed. Please try again later." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Rider Account"
      subtitle="Sign up to start booking rides instantly"
      role="rider"
      mode="register"
      error={errors.general}
      footer={{ text: "Already have a rider account?", to: "/users/login", label: "Sign in" }}
    >
      <form onSubmit={formHandler} className="space-y-4">
        <div>
          <FieldLabel>Full Name</FieldLabel>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <TextInput
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                error={errors.firstName}
              />
            </div>

            <div>
              <TextInput
                type="text"
                placeholder="Last Name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <TextInput
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rider@kubik.com"
            error={errors.email}
          />
        </div>

        <div>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <TextInput
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
            error={errors.password}
          />
        </div>

        <SubmitButton loading={loading} loadingText="Creating account...">
          Create Account & Ride
        </SubmitButton>
      </form>
    </AuthLayout>
  );
};

export default UserSignUp;
