// File: server/routes/presentations/slideRoutes.js
// Purpose: Maps the slide URLs (inside one presentation) to their controllers.
//          Mounted by presentationRoutes.js, which already checks for a logged-in instructor.
// Screens: IS-04 (Presentation Editor)

const express = require("express");
const addSlide = require("../../controllers/slides/addSlide");
const updateSlide = require("../../controllers/slides/updateSlide");
const reorderSlide = require("../../controllers/slides/reorderSlide");
const deleteSlide = require("../../controllers/slides/deleteSlide");

// mergeParams lets these routes read :id (the presentation id) from the parent URL
const router = express.Router({ mergeParams: true });

// POST /api/presentations/:id/slides
router.post("/", addSlide);

// PATCH /api/presentations/:id/slides/:slideId
router.patch("/:slideId", updateSlide);

// PATCH /api/presentations/:id/slides/:slideId/order
router.patch("/:slideId/order", reorderSlide);

// DELETE /api/presentations/:id/slides/:slideId
router.delete("/:slideId", deleteSlide);

module.exports = router;
