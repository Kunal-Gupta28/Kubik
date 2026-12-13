import axios from "axios";
import { apiUrl, authHeader } from "./api";

// Validates the chosen file, uploads it and hands the response to onUploaded
export const uploadProfileImage = async ({ event, endpoint, setIsLoading, onUploaded }) => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("File size should be less than 5MB");
    return;
  }

  setIsLoading(true);
  try {
    const data = new FormData();
    data.append("image", file);

    const response = await axios.post(
      apiUrl(endpoint),
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          ...authHeader(),
        },
      }
    );

    onUploaded(response.data);
  } catch (error) {
    console.error("Error uploading image:", error);
    alert("Failed to upload image. Please try again.");
  } finally {
    setIsLoading(false);
  }
};
