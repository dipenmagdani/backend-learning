const express = require("express");
const router = express.Router();

const {
  getContactsById,
  getContacts,
  deleteContact,
  updateContact,
  postContact,
} = require("../controllers/contactController");

router.route("/").get(getContacts).post(postContact );

router
  .route("/:id")
  .get(getContactsById)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
