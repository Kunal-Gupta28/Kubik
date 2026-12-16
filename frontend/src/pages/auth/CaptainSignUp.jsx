import { useContext, useRef, useState } from "react";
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
import { Car } from "lucide-react";

const MAX_PLATE_LENGTH = 10;
const vehiclePlateRegex = /^[A-Za-z0-9-]+$/;

const CaptainSignUp = () => {
  const navigate = useNavigate();
  const { setCaptain } = useContext(CaptainDataContext);
  // Text inputs — uncontrolled refs, no re-render on typing
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const plateRef = useRef(null);
  // Select inputs stay controlled (dropdowns don't trigger rapid re-renders)
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  // Only these cause re-renders
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const firstName = firstNameRef.current?.value || "";
    const email = emailRef.current?.value || "";
    const password = passwordRef.current?.value || "";
    const plate = plateRef.current?.value || "";
    const newErrors = {};
    if (!firstName.trim()) newErrors.firstName = "First name required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!EMAIL_REGEX.test(email)) newErrors.email = "Invalid email format.";
    if (!password) newErrors.password = "Password required.";
    else if (password.length < 6) newErrors.password = "Min 6 characters.";
    if (!vehicleColor) newErrors.vehicleColor = "Select color.";
    if (!plate.trim()) newErrors.vehiclePlate = "Plate required.";
    else if (!vehiclePlateRegex.test(plate)) newErrors.vehiclePlate = "Alphanumerics only.";
    if (!vehicleCapacity) newErrors.vehicleCapacity = "Select capacity.";
    if (!vehicleType) newErrors.vehicleType = "Select type.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await axios.post(apiUrl("/captains/register"), {
        fullname: {
          firstname: firstNameRef.current?.value || "",
          lastname: lastNameRef.current?.value || "",
        },
        email: emailRef.current?.value || "",
        password: passwordRef.current?.value || "",
        vehicle: {
          color: vehicleColor,
          plate: plateRef.current?.value || "",
          capacity: Number(vehicleCapacity),
          vehicleType,
        },
      });
      if (res.status === 201) {
        setCaptain(res.data.captain);
        navigate("/captains/home");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      setErrors({ general: error.response?.data?.message || "Registration failed. Please try again." });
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
        <div>
          <FieldLabel>Personal Name</FieldLabel>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel>Email Address</FieldLabel>
            <TextInput
              ref={emailRef}
              type="email"
              defaultValue=""
              placeholder="captain@kubik.com"
              error={errors.email}
            />
          </div>
          <div>
            <FieldLabel>Password</FieldLabel>
            <TextInput
              ref={passwordRef}
              type="password"
              defaultValue=""
              placeholder="Min 6 chars"
              error={errors.password}
            />
          </div>
        </div>

        <div className="pt-3.5 border-t border-zinc-800/80">
          <div className="flex items-center space-x-1.5 mb-3 text-xs font-extrabold text-amber-500 uppercase tracking-wider">
            <Car size={14} />
            <span>Vehicle Registration</span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <FieldLabel compact>Color</FieldLabel>
              <SelectInput
                value={vehicleColor}
                onChange={(e) => setVehicleColor(e.target.value)}
                error={errors.vehicleColor}
                aria-label="Vehicle color"
                placeholder="Select Color"
                options={[
                  ["Black", "Black"], ["White", "White"], ["Silver", "Silver"],
                  ["Red", "Red"], ["Blue", "Blue"], ["Yellow", "Yellow"],
                ]}
              />
            </div>
            <div>
              <FieldLabel compact>License Plate</FieldLabel>
              <TextInput
                ref={plateRef}
                type="text"
                defaultValue=""
                placeholder="KA-01-AB-1234"
                maxLength={MAX_PLATE_LENGTH}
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
                value={vehicleCapacity}
                onChange={(e) => setVehicleCapacity(e.target.value)}
                error={errors.vehicleCapacity}
                aria-label="Vehicle seating capacity"
                placeholder="Select Seats"
                options={[
                  ["1", "1 Person (Moto)"], ["3", "3 Persons (Auto)"],
                  ["4", "4 Persons (Car)"], ["6", "6 Persons (SUV)"],
                ]}
              />
            </div>
            <div>
              <FieldLabel compact>Type</FieldLabel>
              <SelectInput
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                error={errors.vehicleType}
                aria-label="Vehicle type"
                showError={false}
                placeholder="Select Category"
                options={[
                  ["car", "Car (Sedan/SUV)"], ["auto", "Auto (3-Wheeler)"],
                  ["moto", "Moto (Motorcycle)"],
                ]}
              />
            </div>
          </div>
        </div>

        <SubmitButton loading={loading} loadingText="Registering..." className="mt-3">
          Complete Registration
        </SubmitButton>
      </form>
    </AuthLayout>
  );
};

export default CaptainSignUp;
