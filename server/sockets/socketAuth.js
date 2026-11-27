// File: server/sockets/socketAuth.js
// Purpose: Lets a live connection in only with a valid Supabase login token, the same check
//          as middleware/requireAuth.js. The phone sends the token in socket.handshake.auth.
// Screens: SM-08, SM-09, SM-14, SM-15
// Diagram: sequence 5.5.2 (Login and Authentication)

const supabase = require("../config/supabase");

// Socket.IO middleware: saves the user id on socket.data, or refuses the connection
async function socketAuth(socket, next) {
  const token = socket.handshake.auth ? socket.handshake.auth.token : null;
  if (!supabase || !token) {
    return next(new Error("Please log in first"));
  }
  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data.user) {
      return next(new Error("Your session has expired. Please log in again"));
    }
    socket.data.userId = data.user.id;
    next();
  } catch (err) {
    next(new Error("Could not check your login"));
  }
}

module.exports = socketAuth;
