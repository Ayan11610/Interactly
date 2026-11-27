// File: server/routes/presentations/presentationRoutes.js
// Purpose: Maps the presentation URLs to their controllers. Only instructors can use them,
//          and each instructor only sees their own presentations. Slide URLs live in slideRoutes.js.
// Screens: IS-01 to IS-05, IS-22

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const storage = require("../../config/storage");
const listPresentations = require("../../controllers/presentations/listPresentations");
const createPresentation = require("../../controllers/presentations/createPresentation");
const getPresentation = require("../../controllers/presentations/getPresentation");
const updatePresentation = require("../../controllers/presentations/updatePresentation");
const deletePresentation = require("../../controllers/presentations/deletePresentation");
const uploadPresentationPdf = require("../../controllers/presentations/uploadPresentationPdf");
const getPresentationPdfUrl = require("../../controllers/presentations/getPresentationPdfUrl");
const slideRoutes = require("./slideRoutes");

const router = express.Router();

// Every presentation route needs a logged-in instructor
router.use(requireAuth, requireRole("instructor"));

// Reads a PDF sent as the raw request body (Content-Type: application/pdf) into req.body
const readPdfBody = express.raw({ type: "application/pdf", limit: storage.maxPdfSize });

// GET /api/presentations
router.get("/", listPresentations);

// POST /api/presentations
router.post("/", createPresentation);

// GET /api/presentations/:id
router.get("/:id", getPresentation);

// PATCH /api/presentations/:id
router.patch("/:id", updatePresentation);

// DELETE /api/presentations/:id
router.delete("/:id", deletePresentation);

// PUT /api/presentations/:id/pdf
router.put("/:id/pdf", readPdfBody, uploadPresentationPdf);

// GET /api/presentations/:id/pdf-url
router.get("/:id/pdf-url", getPresentationPdfUrl);

// /api/presentations/:id/slides/...
router.use("/:id/slides", slideRoutes);

module.exports = router;
