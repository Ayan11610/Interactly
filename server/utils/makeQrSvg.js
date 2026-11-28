// File: server/utils/makeQrSvg.js
// Purpose: Draws a QR code for a link as an SVG picture (text), using the qrcode package
//          (approved by the owner for joining by QR). Phones scan it with their camera app
//          and open the join link, which fills in the session code.
// Screens: SM-04, SM-08, SM-10 (Share / access QR), LC-02 (projector QR)

const QRCode = require("qrcode");

// Returns the SVG text for the link: ink squares on white, with a small quiet border
async function makeQrSvg(link) {
  return QRCode.toString(link, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#1E2420", light: "#FFFFFF" },
  });
}

module.exports = makeQrSvg;
