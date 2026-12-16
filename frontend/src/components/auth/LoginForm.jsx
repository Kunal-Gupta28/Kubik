import { useCallback, useMemo, useRef, useState } from "react";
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
  // Uncontrolled refs — no re-render on typing
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  // Only loading + errors cause re-renders (on submit only)
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_REGEX.test(email)) newErrors.email = "Invalid email address.";
    const passwordError = getPasswordError(password);
    if (passwordError) newErrors.password = passwordError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const login = async (credentials) => {
    const response = await axios.post(apiUrl(endpoint), credentials);
    if (response.status === 200) {
      onSuccess(response.data);
      navigate(redirectTo);
    }
  };

  const formHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";
    setLoading(true);
    try {
      await login({ email, password });
    } catch (error) {
      console.error("Login failed:", error.response);
      setErrors({
        general: error.response?.data?.message === "Invalid username or password"
          ? "Invalid email or password."
          : error.response?.data?.message || "Invalid credentials or network error.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = useCallback(() => {
    if (emailRef.current) emailRef.current.value = DEMO_ACCOUNTS[role].email;
    if (passwordRef.current) passwordRef.current.value = DEMO_ACCOUNTS[role].password;
  }, [role]);

  const handleDemoLogin = useCallback(async (e) => {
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
  }, [role, handleFillDemo]);

  const heroProps = useMemo(
    () => ({ role, onDemoLogin: handleDemoLogin, onFillDemo: handleFillDemo }),
    [role, handleDemoLogin, handleFillDemo]
  );

  return (
    <AuthLayout
      title={title}
      subtitle={subtitle}
      role={role}
      mode="login"
      error={errors.general}
      footer={footer}
      heroProps={heroProps}
    >
      <form onSubmit={formHandler} className="space-y-4">
        <div>
          <FieldLabel htmlFor="email">{emailLabel}</FieldLabel>
          <TextInput
            id="email"
            ref={emailRef}
            type="email"
            defaultValue=""
            placeholder={emailPlaceholder}
            error={errors.email}
          />
        </div>

        <div>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <TextInput
            id="password"
            ref={passwordRef}
            type="password"
            defaultValue=""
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
