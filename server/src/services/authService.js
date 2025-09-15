const bcrypt = require("bcryptjs");
const { generateAuthToken } = require("../utils/tokenUtils");
const UserModel = require("../models/userModel");
const ContactModel = require("../models/contactModel");

const authService = {
  async loginUser(email, password) {
    const user = await UserModel.findUserByEmail(email);
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    // Generate JWT token
    const token = generateAuthToken({
      userId: user.userid,
      userName: user.name,
      email: user.email,
      role: user.role,
    });

    return {
      token,
      user: {
        userid: user.userid,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },

  async updatePassword(contactId, currentPassword, newPassword) {
    // Get contact details to find associated user
    const contact = await ContactModel.getContactDetailsById(contactId);
    if (!contact) {
      throw new Error("Contact not found");
    }

    // Get user by contactid to access password
    const user = await UserModel.findUserByContactId(contactId);
    if (!user) {
      throw new Error("User not found");
    }

    // Verify current password against user table
    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.password
    );
    if (!isCurrentPasswordValid) {
      throw new Error("Current password is incorrect");
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedNewPassword = await bcrypt.hash(newPassword, salt);

    // Update password in users table
    await UserModel.updateUserPassword(user.userid, hashedNewPassword);

    return {
      message: "Password updated successfully",
    };
  },
};

module.exports = authService;
