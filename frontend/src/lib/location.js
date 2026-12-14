const ask = (options) =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });

// GPS if the device has it and answers quickly, otherwise the Wi-Fi / network position
export const getPosition = async () => {
  try {
    return await ask({ enableHighAccuracy: true, timeout: 5000 });
  } catch (error) {
    if (error.code === 1) throw error; // permission denied, asking again will not help
    return ask({ enableHighAccuracy: false, timeout: 8000, maximumAge: 5 * 60 * 1000 });
  }
};
