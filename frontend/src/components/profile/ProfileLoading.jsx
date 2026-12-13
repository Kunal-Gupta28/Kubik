import Loader from "../common/Loader";

const ProfileLoading = () => (
  <div className="h-[100dvh] w-full flex justify-center items-center bg-gray-50 dark:bg-[#0c0c0e]">
    <Loader message="Updating profile..." />
  </div>
);

export default ProfileLoading;
