const authService = require("../services/authService");

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token: result.token,
        user: {
          userid: result.user.userid,
          email: result.user.email,
          name: result.user.name,
          role: result.user.role,
        },
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(401).json({
      success: false,
      message: error.message || "Authentication Failed",
    });
  }
};

module.exports = {
  loginUser,
};
