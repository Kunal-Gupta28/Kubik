import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../../context/CaptainContext";
import AuthLayout from "../../components/auth/AuthLayout";
import SubmitButton from "../../components/auth/SubmitButton";
import FieldLabel from "../../components/common/FieldLabel";
import TextInput from "../../components/common/TextInput";
import SelectInput from "../../components/common/SelectInput";
import { EMAIL_REGEX } from "../../lib/auth";
import { apiUrl } from "../../lib/api";

const CaptainSignUp = () => {
  const navigate = useNavigate();
  const { setCaptain } = useContext(CaptainDataContext);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    vehicleColor: "",
    vehiclePlate: "",
    vehicleCapacity: "",
    vehicleType: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const MAX_PLATE_LENGTH = 10;
  const vehiclePlateRegex = /^[A-Za-z0-9-]+$/;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_REGEX.test(form.email)) newErrors.email = "Invalid email format.";
    if (!form.password) newErrors.password = "Password required.";
    else if (form.password.length < 6) newErrors.password = "Min 6 characters.";
    if (!form.vehicleColor) newErrors.vehicleColor = "Select color.";
    if (!form.vehiclePlate.trim()) newErrors.vehiclePlate = "Plate required.";
    else if (!vehiclePlateRegex.test(form.vehiclePlate)) newErrors.vehiclePlate = "Alphanumerics only.";
    if (!form.vehicleCapacity) newErrors.vehicleCapacity = "Select capacity.";
    if (!form.vehicleType) newErrors.vehicleType = "Select type.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const data = {
      fullname: {
        firstname: form.firstName,
        lastname: form.lastName,
      },
      email: form.email,
      password: form.password,
      vehicle: {
        color: form.vehicleColor,
        plate: form.vehiclePlate,
        capacity: Number(form.vehicleCapacity),
        vehicleType: form.vehicleType,
      },
    };

    try {
      const res = await axios.post(
        apiUrl("/captains/register"),
        data
      );
      if (res.status === 201) {
        setCaptain(res.data.captain);
        localStorage.setItem("token", res.data.token);
        navigate("/captains/home");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      if (error.response?.data?.message) {
        setErrors({ general: error.response.data.message });
      } else {
        setErrors({ general: "Registration failed. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Register as Captain"
      subtitle="Enter your personal and vehicle details to get started"
      role="captain"
      mode="register"
      error={errors.general}
      footer={{ text: "Already registered as Captain?", to: "/captains/login", label: "Sign in" }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Personal Info Grid */}
        <div>
          <FieldLabel>Personal Name</FieldLabel>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <TextInput
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                error={errors.firstName}
              />
            </div>

            <div>
              <TextInput
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Email & Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel>Email Address</FieldLabel>
            <TextInput
              type="email"
              name="email"
              placeholder="captain@kubik.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />
          </div>

          <div>
            <FieldLabel>Password</FieldLabel>
            <TextInput
              type="password"
              name="password"
              placeholder="Min 6 chars"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
          </div>
        </div>

        {/* Vehicle Section */}
        <div className="pt-3.5 border-t border-zinc-800/80">
          <div className="flex items-center space-x-1.5 mb-3 text-xs font-extrabold text-amber-500 uppercase tracking-wider">
            <i className="ri-car-fill text-sm"></i>
            <span>Vehicle Registration</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <FieldLabel compact>Color</FieldLabel>
              <SelectInput
                name="vehicleColor"
                value={form.vehicleColor}
                onChange={handleChange}
                error={errors.vehicleColor}
                placeholder="Select Color"
                options={[
                  ["Black", "Black"],
                  ["White", "White"],
                  ["Silver", "Silver"],
                  ["Red", "Red"],
                  ["Blue", "Blue"],
                  ["Yellow", "Yellow"],
                ]}
              />
            </div>

            <div>
              <FieldLabel compact>License Plate</FieldLabel>
              <TextInput
                type="text"
                name="vehiclePlate"
                placeholder="KA-01-AB-1234"
                maxLength={MAX_PLATE_LENGTH}
                value={form.vehiclePlate}
                onChange={handleChange}
                error={errors.vehiclePlate}
                className="uppercase font-mono"
                errorClassName="text-[10px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <FieldLabel compact>Capacity</FieldLabel>
              <SelectInput
                name="vehicleCapacity"
                value={form.vehicleCapacity}
                onChange={handleChange}
                error={errors.vehicleCapacity}
                placeholder="Select Seats"
                options={[
                  ["1", "1 Person (Moto)"],
                  ["3", "3 Persons (Auto)"],
                  ["4", "4 Persons (Car)"],
                  ["6", "6 Persons (SUV)"],
                ]}
              />
            </div>

            <div>
              <FieldLabel compact>Type</FieldLabel>
              <SelectInput
                name="vehicleType"
                value={form.vehicleType}
                onChange={handleChange}
                error={errors.vehicleType}
                showError={false}
                placeholder="Select Category"
                options={[
                  ["car", "Car (Sedan/SUV)"],
                  ["auto", "Auto (3-Wheeler)"],
                  ["moto", "Moto (Motorcycle)"],
                ]}
              />
            </div>
          </div>
        </div>

        {/* Submit CTA */}
        <SubmitButton loading={loading} loadingText="Registering..." className="mt-3">
          Complete Registration
        </SubmitButton>
      </form>
    </AuthLayout>
  );
};

export default CaptainSignUp;
