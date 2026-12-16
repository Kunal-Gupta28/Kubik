import { useContext, useRef, useState } from "react";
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
  const navigate = useNavigate();
  const { setUser } = useContext(UserDataContext);
  // Uncontrolled refs — no re-render on typing
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  // Only these two cause re-renders (on submit only)
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const firstName = firstNameRef.current?.value || "";
    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";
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
    try {
      const response = await axios.post(
        apiUrl("/users/register"),
        {
          fullname: {
            firstname: firstNameRef.current?.value || "",
            lastname: lastNameRef.current?.value || "",
          },
          email: emailRef.current?.value || "",
          password: passwordRef.current?.value || "",
        },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status === 201) {
        setUser(response.data.user);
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
            <TextInput
              ref={firstNameRef}
              type="text"
              defaultValue=""
              placeholder="First Name"
              error={errors.firstName}
            />
            <TextInput
              ref={lastNameRef}
              type="text"
              defaultValue=""
              placeholder="Last Name"
            />
          </div>
        </div>

        <div>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <TextInput
            ref={emailRef}
            id="email"
            type="email"
            defaultValue=""
            placeholder="rider@kubik.com"
            error={errors.email}
          />
        </div>

        <div>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <TextInput
            ref={passwordRef}
            id="password"
            type="password"
            defaultValue=""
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
