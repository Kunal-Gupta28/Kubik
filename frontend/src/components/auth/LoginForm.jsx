import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthLayout from "./AuthLayout";
import SubmitButton from "./SubmitButton";
import FieldLabel from "../common/FieldLabel";
import TextInput from "../common/TextInput";
import { DEMO_ACCOUNTS, EMAIL_REGEX, getPasswordError } from "../../lib/auth";
import { apiUrl } from "../../lib/api";

// Login screen used by both riders and captains; the pages pass in what differs
const LoginForm = ({
  role,
  endpoint,
  redirectTo,
  onSuccess,
  title,
  subtitle,
  emailLabel,
  emailPlaceholder,
  submitText,
  footer,
}) => {
  const navigate = useNavigate();

  // states variables
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // form validation
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_REGEX.test(email))
      newErrors.email = "Invalid email address.";

    const passwordError = getPasswordError(password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // login logic
  const login = async (credentials) => {
    const response = await axios.post(
      apiUrl(endpoint),
      credentials
    );

    if (response.status === 200) {
      onSuccess(response.data);
      navigate(redirectTo);
    }
  };

  // form submit handler
  const formHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      await login({ email, password });
    } catch (error) {
      console.error("Login failed:", error.response);
      if (error.response?.data?.message === "Invalid username or password") {
        setErrors({
          general: "Invalid email or password.",
        });
      } else {
        setErrors({ general: error.response?.data?.message || "Invalid credentials or network error." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setEmail(DEMO_ACCOUNTS[role].email);
    setPassword(DEMO_ACCOUNTS[role].password);
  };

  const handleDemoLogin = async (e) => {
    if (e) e.preventDefault();
    handleFillDemo();
    setLoading(true);

    try {
      await login(DEMO_ACCOUNTS[role]);
    } catch (error) {
      console.error("Demo login failed:", error.response);
      setErrors({ general: "Demo login failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={title}
      subtitle={subtitle}
      role={role}
      mode="login"
      error={errors.general}
      footer={footer}
      heroProps={{ role, onDemoLogin: handleDemoLogin, onFillDemo: handleFillDemo }}
    >
      <form onSubmit={formHandler} className="space-y-4">
        <div>
          <FieldLabel htmlFor="email">{emailLabel}</FieldLabel>
          <TextInput
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={emailPlaceholder}
            error={errors.email}
          />
        </div>

        <div>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <TextInput
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            error={errors.password}
          />
        </div>

        <SubmitButton loading={loading} loadingText="Signing in...">
          {submitText}
        </SubmitButton>
      </form>
    </AuthLayout>
  );
};

export default LoginForm;
