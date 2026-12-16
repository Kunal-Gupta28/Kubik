const userModel = require("../models/user.model");
const blacklistTokenModel = require("../models/blacklistToken.model");

// Only these fields go to the frontend (no password, no __v)
const toResponseUser = (user) => ({
  _id: user._id,
  fullname: user.fullname,
  email: user.email,
});

// user registration logic
module.exports.register = async ({ fullname, email, password }) => {
  if (!fullname || !email || !password) {
    const e = new Error("All fields are required"); e.status = 400; throw e;
  }

  const isUserAlreadyExists = await userModel.findOne({ email });
  if (isUserAlreadyExists) {
    const e = new Error("User already exists"); e.status = 409; throw e;
  }

  const hashedPassword = await userModel.hashedPassword(password);

  const user = await userModel.create({
    fullname: {
      firstname: fullname.firstname,
      lastname: fullname.lastname,
    },
    email,
    password: hashedPassword,
  });

  const token = user.generateAuthToken();

  return { user: toResponseUser(user), token };
};

// login logic
module.exports.login = async ({ email, password }) => {
  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    const e = new Error("Invalid username or password"); e.status = 401; throw e;
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    const e = new Error("Invalid username or password"); e.status = 401; throw e;
  }

  const token = user.generateAuthToken();

  return { user: toResponseUser(user), token };
};

// logout: the token is saved in the blacklist so it cannot be used again
module.exports.logout = async (token) => {
  if (!token) return;
  await blacklistTokenModel.updateOne({ token }, { token }, { upsert: true });
};

module.exports.updateProfileImage = async (userId, file) => {
  if (!file || !userId) {
    const e = new Error("File and userId are required"); e.status = 400; throw e;
  }

  const updatedUser = await userModel.findByIdAndUpdate(
    userId,
    { image: file.path },
    { new: true, select: "-password" },
  );

  return updatedUser;
};
