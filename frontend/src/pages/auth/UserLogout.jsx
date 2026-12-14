import { useNavigate } from "react-router-dom";
import { logout } from "../../lib/api";

const UserLogout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (await logout("user")) navigate("/users/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-black"
    >
      <i className="ri-logout-box-r-line"></i>
    </button>
  );
};

export default UserLogout;
