// File: server/config/storage.js
// Purpose: Settings for the Supabase Storage bucket that holds uploaded presentation PDFs.
//          The bucket is private: files are only shown through short-lived signed links.
// Screens: IS-03 (Create Presentation, "Upload slides"), IS-04 (Presentation Editor)

const storage = {
  // Bucket name in Supabase Storage (created once in the Supabase dashboard)
  presentationBucket: "presentation-files",

  // Largest PDF we accept, from the IS-03 design ("up to 50 MB")
  maxPdfSize: "50mb",

  // Largest number of pages turned into slides from one PDF
  maxPdfPages: 200,

  // How long a signed link to a PDF works, in seconds (1 hour)
  signedUrlSeconds: 60 * 60,
};

module.exports = storage;
