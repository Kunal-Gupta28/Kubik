import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from "../../lib/api";

const CaptainLogout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (await logout("captain")) navigate("/captains/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full flex items-center space-x-2 px-2 py-1 text-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors duration-200"
    >
      <i className="ri-logout-box-line pe-4"></i>  Logout
    </button>
  );
};

export default CaptainLogout;
