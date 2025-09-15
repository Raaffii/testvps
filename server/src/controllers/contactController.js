const contactService = require("../services/contactService");
const { generateToken } = require("../utils/generateCard");

const getContactsPagination = async (req, res) => {
  try {
    let { page, limit, searchTerm, courseName, status, cardStatus } = req.query;
    page = parseInt(page, 10) || 1;
    limit = parseInt(limit, 10) || 10;
    searchTerm = searchTerm ? searchTerm.trim() : "";
    courseName = courseName ? courseName.trim() : "";
    status = status ? status.trim() : "";
    cardStatus = cardStatus ? cardStatus.trim() : "";

    const result = await contactService.getAllContactsPagination(
      page,
      limit,
      searchTerm,
      courseName,
      status,
      cardStatus
    );

    res.status(200).json({
      success: true,
      data: result.contacts,
      pagination: {
        page: page,
        pageSize: limit,
        totalPage: Math.ceil(result.total / limit),
        totalItem: result.total,
      },
      filters: {
        searchTerm: searchTerm,
        courseName: courseName,
        status: status,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateContact = async (req, res) => {
  try {
    const result = await contactService.contactUpdate(req.body);

    res.status(201).json({
      success: true,
      message: "Contact Updated",
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const updateStatusContact = async (req, res) => {
  try {
    const contactId = req.params.id;

    const result = await contactService.updatesStatus(contactId);

    res.status(200).json({
      success: true,
      message: "Registration successful",
      data: result,
    });
  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    });
  }
};

module.exports = {
  getContactsPagination,
  updateStatusContact,
  updateContact,
};
