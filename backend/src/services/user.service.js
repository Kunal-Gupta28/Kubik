const userModel = require("../models/user.model");

// user registation logic
module.exports.register = async ({ fullname, email, password }) => {
  if (!fullname || !email || !password) {
    throw new Error("All fields are required");
  }

  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  try {
    const hashedPassword = await userModel.hashedPassword(password);

    const user = await userModel.create({
      firstname: fullname.firstname,
      lastname: fullname.lastname,
      email,
      password: hashedPassword,
    });
    return user;

  } catch (error) {
    console.error("Error during user registration:", error);
    next(error);
  }
};

// login logic
module.exports.login = async (email, password) => {
  try {
    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = user.generateAuthToken();

    setAuthCookie(res, token);
  } catch (error) {
    console.error("Error during user login:", error);
  }
};

module.exports.updateProfileImage = async (userId, file) => {
  if (!file || !userId) {
    throw new Error("File and userId are required");
  }
  try {
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { image: file.path },
      { new: true, select: "-password" },
    );
    return updatedUser;
  } catch (error) {
    throw new Error(`Error updating user profile: ${error.message}`);
  }
};
