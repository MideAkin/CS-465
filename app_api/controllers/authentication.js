const mongoose = require('mongoose');
const User = mongoose.model('User');

const register = async (req, res) => {
  const user = new User();

  user.email = req.body.email;
  user.setPassword(req.body.password);

  try {
    await user.save();
    res.status(200).json({ message: "User created" });
  } catch (err) {
    res.status(400).json(err);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !user.validPassword(password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.status(200).json({
    message: "Login successful",
    token: "dummy-token"
  });
};

module.exports = {
  register,
  login
};