// File: server/config/env.js
// Purpose: Loads the .env file and exports the settings the server needs.
// Screens: none (project setup)

const dotenv = require("dotenv");

// quiet: true stops dotenv printing a message every time the server starts
dotenv.config({ quiet: true });

// CLIENT_URL may list several frontend addresses separated by commas, e.g. the deployed site
// and http://localhost:3000. The first one is used in join links and QR codes.
const clientUrls = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((address) => address.trim().replace(/\/$/, ""))
  .filter((address) => address !== "");

const env = {
  port: process.env.PORT || 4000,
  clientUrl: clientUrls[0],
  clientUrls: clientUrls,
  databaseUrl: process.env.DATABASE_URL,
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
};

module.exports = env;
