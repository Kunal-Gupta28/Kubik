import { toast } from "react-hot-toast";
import { useState } from "react";
import { useCaptainContext } from "../../context/CaptainContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProfileLayout from "../../components/profile/ProfileLayout";
import ProfileLoading from "../../components/profile/ProfileLoading";
import StatCard from "../../components/profile/StatCard";
import EditableCard from "../../components/profile/EditableCard";
import PersonalDetailsCard from "../../components/profile/PersonalDetailsCard";
import FieldCaption from "../../components/profile/FieldCaption";
import { EDIT_INPUT } from "../../components/profile/editInput";
import { uploadProfileImage } from "../../lib/uploadProfileImage";
import { useProfileForm } from "../../hooks/useProfileForm";
import { apiUrl, logout } from "../../lib/api";
import { Car, Star, SteeringWheel } from "lucide-react";

const toFormData = (captain) => ({
  firstname: captain?.fullname?.firstname || "",
  lastname: captain?.fullname?.lastname || "",
  email: captain?.email || "",
  phone: captain?.phone || "",
  vehiclePlate: captain?.vehicle?.plate || captain?.vehicleNumber || "",
  vehicleType: captain?.vehicle?.vehicleType || "",
  vehicleModel: captain?.vehicle?.model || captain?.vehicleModel || "",
  vehicleCapacity: captain?.vehicle?.capacity || "",
  vehicleColor: captain?.vehicle?.color || "",
});

const CaptainProfile = () => {
  const { captain, setCaptain } = useCaptainContext();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const { formData, handleChange } = useProfileForm(captain, toFormData);

  const handleSubmit = async (section) => {
    setIsLoading(true);
    try {
      const response = await axios.put(
        apiUrl("/captains/update-profile"),
        {
          fullname: { firstname: formData.firstname, lastname: formData.lastname },
          phone: formData.phone,
          vehicle: {
            model: formData.vehicleModel,
            capacity: Number(formData.vehicleCapacity),
            plate: formData.vehiclePlate,
            vehicleType: formData.vehicleType,
            color: formData.vehicleColor,
          },
        }
      );

      setCaptain(response.data);
      toast.success("Profile updated");
      setEditingField(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (event) =>
    uploadProfileImage({
      event,
      endpoint: "/captains/upload-profile-image",
      setIsLoading,
      onUploaded: (data) => setCaptain((prev) => ({ ...prev, image: data.image || data.url })),
    });

  const handleLogout = async () => {
    if (!(await logout("captain"))) return;
    setCaptain(null);
    navigate("/captains/login");
  };

  if (isLoading) return <ProfileLoading />;

  const initials = `${captain?.fullname?.firstname?.[0] || "C"}${captain?.fullname?.lastname?.[0] || "P"}`.toUpperCase();

  return (
    <ProfileLayout
      bannerGradient="from-amber-400 via-yellow-500 to-amber-500"
      backLabel="Captain Dashboard"
      backTo="/captains/home"
      image={captain?.image}
      initials={initials}
      uploadId="captainImageUpload"
      onImageUpload={handleImageUpload}
      name={<>{captain?.fullname?.firstname} {captain?.fullname?.lastname}</>}
      badge={
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-black shadow-sm">
          <SteeringWheel size={18} /> Captain Partner
        </span>
      }
      email={captain?.email}
      onLogout={handleLogout}
      stats={
        <>
          <StatCard
            icon="₹"
            iconClassName="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold"
            label="Earnings"
            valueClassName="text-lg sm:text-xl font-bold mt-0.5 text-emerald-600 dark:text-emerald-400"
          >
            ₹{captain?.totalEarnings ?? "—"}
          </StatCard>
          <StatCard icon={<Star size={18} />} label="Rating">
            {captain?.averageRating ?? "—"} ★
          </StatCard>
          <StatCard icon={<Car size={18} />} label="Trips Completed">
            {captain?.totalTrips ?? "—"}
          </StatCard>
        </>
      }
    >
      <PersonalDetailsCard
        title="Driver Details"
        phoneLabel="Contact Number"
        fullname={captain?.fullname}
        formData={formData}
        onChange={handleChange}
        editing={editingField === "personal"}
        onEdit={() => setEditingField("personal")}
        onSave={() => handleSubmit("personal")}
        onCancel={() => setEditingField(null)}
      />

      <EditableCard
        icon={Car}
        title="Registered Vehicle"
        editing={editingField === "vehicle"}
        onEdit={() => setEditingField("vehicle")}
        onSave={() => handleSubmit("vehicle")}
        onCancel={() => setEditingField(null)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            ["vehicleModel", "Vehicle model", "e.g. Maruti Suzuki Dzire"],
            ["vehicleCapacity", "Passenger capacity", "e.g. 4"],
          ].map(([field, label, placeholder]) => (
            <div key={field}>
              <label htmlFor={field} className="block text-xs text-slate-500 dark:text-zinc-400 mb-1">{label}</label>
              {editingField === "vehicle" ? (
                <input id={field} name={field} type={field === "vehicleCapacity" ? "number" : "text"} min="1" maxLength={80}
                  value={formData[field]} onChange={handleChange} placeholder={placeholder} className={`w-full px-3 py-2 ${EDIT_INPUT}`} />
              ) : <p className="font-semibold">{formData[field] || "Not added"}</p>}
            </div>
          ))}
        </div>
        {/* License plate graphic */}
        <div>
          <FieldCaption className="mb-1">License Plate</FieldCaption>
          {editingField === "vehicle" ? (
            <input
              type="text"
              name="vehiclePlate"
              value={formData.vehiclePlate}
              onChange={handleChange}
              className={`w-full px-3 py-2 font-mono font-bold uppercase ${EDIT_INPUT}`}
            />
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-400 text-black border-2 border-black font-mono font-black tracking-widest text-sm shadow-sm">
              <span className="text-[10px] px-1 bg-black text-amber-400 rounded">IND</span>
              <span>{formData.vehiclePlate}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <FieldCaption>Vehicle Category</FieldCaption>
            {editingField === "vehicle" ? (
              <select
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className={`w-full mt-1 px-2.5 py-1.5 ${EDIT_INPUT}`}
              >
                <option value="Premier">Premier Sedan</option>
                <option value="KUberGo">KUberGo Hatchback</option>
                <option value="KUberAuto">KUberAuto 3-Wheeler</option>
                <option value="MOTO">MOTO Bike</option>
              </select>
            ) : (
              <p className="font-semibold mt-0.5">{formData.vehicleType}</p>
            )}
          </div>

          <div>
            <FieldCaption>Vehicle Color</FieldCaption>
            {editingField === "vehicle" ? (
              <input
                type="text"
                name="vehicleColor"
                value={formData.vehicleColor}
                onChange={handleChange}
                className={`w-full mt-1 px-2.5 py-1.5 ${EDIT_INPUT}`}
              />
            ) : (
              <p className="font-semibold mt-0.5">{formData.vehicleColor}</p>
            )}
          </div>
        </div>
      </EditableCard>
    </ProfileLayout>
  );
};

export default CaptainProfile;
