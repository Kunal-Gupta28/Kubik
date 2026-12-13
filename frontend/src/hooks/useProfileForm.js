import { useState, useEffect } from "react";

// Editable copy of an account, refilled whenever the account changes
export const useProfileForm = (account, toFormData) => {
  const [formData, setFormData] = useState(() => toFormData(account));

  useEffect(() => {
    if (account) setFormData(toFormData(account));
  }, [account, toFormData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return { formData, handleChange };
};
