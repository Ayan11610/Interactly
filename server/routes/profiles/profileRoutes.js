// File: server/routes/profiles/profileRoutes.js
// Purpose: Maps the profile URLs to their controllers. All of them need a logged-in user.
//          Editing and deleting are for registered users only (guests have no account page).
// Screens: IAM-01 to IAM-04, IAM-07 (login and sign-up flow); IAM-10 to IAM-12 (profile, account)

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const getMyProfile = require("../../controllers/profiles/getMyProfile");
const createMyProfile = require("../../controllers/profiles/createMyProfile");
const updateMyProfile = require("../../controllers/profiles/updateMyProfile");
const deleteMyAccount = require("../../controllers/profiles/deleteMyAccount");

const router = express.Router();
const registeredOnly = requireRole("instructor", "participant");

// GET /api/profiles/me
router.get("/me", requireAuth, getMyProfile);

// POST /api/profiles/me
router.post("/me", requireAuth, createMyProfile);

// PATCH /api/profiles/me
router.patch("/me", requireAuth, registeredOnly, updateMyProfile);

// DELETE /api/profiles/me
router.delete("/me", requireAuth, registeredOnly, deleteMyAccount);

module.exports = router;
