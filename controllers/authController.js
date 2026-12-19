
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// Register User

export const registerUser = async (req, res, next) => {
  try {
    console.log("1. Register started");

    const { name, email, password } = req.body;

    console.log("2. Request body received");

    if (!name || !email || !password) {
      console.log("ERROR: Missing required fields");

      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    console.log("3. Checking existing user");

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    console.log("4. User search completed");

    if (existingUser) {
      console.log("ERROR: Email already exists");

      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    console.log("5. Creating new user");

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
    });

    console.log("6. User created successfully");

    const token = generateToken(user._id);

    console.log("7. JWT token generated");

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token,
      },
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error.message);
    next(error);
  }
};


//LOgin User


export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    next(error);
  }
};

//Get profile

export const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile retrieved successfully",
    data: req.user,
  });
};


