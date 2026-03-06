export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Static admin credentials (demo purpose)
    const ADMIN_EMAIL = "admin@hospital.com";
    const ADMIN_PASSWORD = "admin123";

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.json({
        success: true,
        message: "Admin login successful",
      });
    }

    res.status(401).json({
      success: false,
      message: "Invalid admin credentials",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};