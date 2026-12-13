import { useState } from "react";
import { useUserContext } from "../../context/UserContext";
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
import { apiUrl, authHeader } from "../../lib/api";

const toFormData = (user) => ({
  firstname: user?.fullname?.firstname || "",
  lastname: user?.fullname?.lastname || "",
  email: user?.email || "",
  phone: user?.phone || "+91 98765 43210",
  preferredPayment: user?.preferredPayment || "Kubik Cash",
});

const UserProfile = () => {
  const { user, setUser } = useUserContext();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const { formData, handleChange } = useProfileForm(user, toFormData);

  const handleSubmit = async (section) => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await axios.put(
          apiUrl("/users/update-profile"),
          {
            name: { firstname: formData.firstname, lastname: formData.lastname },
            phone: formData.phone,
            preferredPayment: formData.preferredPayment,
          },
          { headers: authHeader(token) }
        ).catch(() => {});
      }

      setUser((prev) => ({
        ...prev,
        fullname: {
          firstname: formData.firstname,
          lastname: formData.lastname,
        },
        phone: formData.phone,
        preferredPayment: formData.preferredPayment,
      }));
      setEditingField(null);
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (event) =>
    uploadProfileImage({
      event,
      endpoint: "/users/upload-profile-image",
      setIsLoading,
      onUploaded: (data) => setUser((prev) => ({ ...prev, image: data.url })),
    });

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  if (isLoading) return <ProfileLoading />;

  const initials = `${user?.fullname?.firstname?.[0] || "R"}${user?.fullname?.lastname?.[0] || "U"}`.toUpperCase();

  return (
    <ProfileLayout
      bannerGradient="from-amber-400 via-amber-500 to-yellow-500"
      backLabel="Back to Rides"
      backTo="/home"
      image={user?.image}
      initials={initials}
      uploadId="profileImageUpload"
      onImageUpload={handleImageUpload}
      name={<>{user?.fullname?.firstname} {user?.fullname?.lastname}</>}
      badge={
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-600 dark:text-amber-400 border border-amber-400/30">
          <i className="ri-taxi-fill"></i> Kubik Rider
        </span>
      }
      email={user?.email}
      onLogout={handleLogout}
      stats={
        <>
          <StatCard icon={<i className="ri-taxi-line"></i>} label="Total Rides">
            {user?.totalRides || 0}
          </StatCard>
          <StatCard icon={<i className="ri-star-fill"></i>} label="Rider Rating">
            4.9 ★
          </StatCard>
          <StatCard
            icon={<i className="ri-wallet-3-fill"></i>}
            label="Payment"
            valueClassName="text-xs sm:text-sm font-bold mt-1 truncate"
          >
            {formData.preferredPayment}
          </StatCard>
        </>
      }
    >
      <PersonalDetailsCard
        title="Personal Details"
        phoneLabel="Phone Number"
        fullname={user?.fullname}
        formData={formData}
        onChange={handleChange}
        editing={editingField === "personal"}
        onEdit={() => setEditingField("personal")}
        onSave={() => handleSubmit("personal")}
        onCancel={() => setEditingField(null)}
      />

      <EditableCard
        icon="ri-settings-4-line"
        title="Ride Preferences"
        editing={editingField === "preference"}
        onEdit={() => setEditingField("preference")}
        onSave={() => handleSubmit("preference")}
        onCancel={() => setEditingField(null)}
      >
        <div>
          <FieldCaption>Default Payment Method</FieldCaption>
          {editingField === "preference" ? (
            <select
              name="preferredPayment"
              value={formData.preferredPayment}
              onChange={handleChange}
              className={`w-full mt-1 px-3 py-2 ${EDIT_INPUT}`}
            >
              <option value="Kubik Cash">Kubik Cash / Cash</option>
              <option value="Credit Card">Credit / Debit Card</option>
              <option value="UPI / GPay">UPI / Google Pay</option>
            </select>
          ) : (
            <p className="font-semibold mt-0.5 flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <i className="ri-bank-card-fill"></i>
              {formData.preferredPayment}
            </p>
          )}
        </div>

        <div>
          <FieldCaption>Safety Verification</FieldCaption>
          <div className="flex items-center justify-between text-xs mt-1">
            <span className="text-gray-700 dark:text-gray-300 font-medium">Ride PIN Safety Check</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">ACTIVE</span>
          </div>
        </div>
      </EditableCard>
    </ProfileLayout>
  );
};

export default UserProfile;
