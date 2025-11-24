//@desc Get all contacts
//@route GET /api/contacts
//@access public
const getContacts = (req, res) => {
  res.status(200).json({
    message: "Contact Information for",
    status: res.statusCode,
  });
};

//@desc Get contact by ID
//@route GET /api/contacts/:id
//@access public
const getContactsById = (req, res) => {
  res.status(200).json({
    message: `Contact Information for: ${req.params.id}`,
    status: res.statusCode,
  });
};

//@desc Add Contacts
//@route POST /api/contacts/
//@access public
const postContact = (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    res.status(400).json({
      message: "One or more fields are missing.",
      status: res.statusCode,
    });
  }
  res
    .status(200)
    .json({
      message: "Contact Created Successfully!",
      data: req.body,
      status: res.statusCode,
    });
};

//@desc Update Contacts
//@route PUT /api/contacts/:id
//@access public
const updateContact = (req, res) => {
  res.status(200).json({
    message: `Update Contacts For: ${req.params.id}`,
    status: res.statusCode,
  });
};

//@desc Delete Contacts
//@route delete /api/contacts/:id
//@access public
const deleteContact = (req, res) => {
  res.status(200).json({
    message: `Delete contact for: ${req.params.id}`,
    status: res.statusCode,
  });
};

module.exports = {
  getContacts,
  getContactsById,
  postContact,
  deleteContact,
  updateContact,
};
