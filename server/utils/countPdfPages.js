// File: server/utils/countPdfPages.js
// Purpose: Counts the pages in a PDF file without any extra package. The root "Pages"
//          object of a PDF holds "/Count <number of pages>". Newer PDFs often keep that
//          object inside a compressed stream, so compressed streams are unpacked with
//          Node's built-in zlib and searched too.
// Screens: IS-03 (Create Presentation, "Upload slides")

const zlib = require("zlib");

// Finds the biggest "/Type /Pages ... /Count N" in a piece of PDF text (the root has the total)
function findLargestCount(text) {
  let largest = 0;
  const pagesPattern = /\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)|\/Count\s+(\d+)[^>]*?\/Type\s*\/Pages\b/g;
  let match = pagesPattern.exec(text);
  while (match !== null) {
    const count = Number(match[1] || match[2]);
    if (count > largest) {
      largest = count;
    }
    match = pagesPattern.exec(text);
  }
  return largest;
}

// Unpacks every compressed stream in the file and joins the text of those that open
function readCompressedStreams(buffer) {
  const parts = [];
  let start = buffer.indexOf("stream");
  while (start !== -1) {
    // The data starts after the end of the "stream" line
    let dataStart = start + "stream".length;
    if (buffer[dataStart] === 13) dataStart++;
    if (buffer[dataStart] === 10) dataStart++;
    const end = buffer.indexOf("endstream", dataStart);
    if (end === -1) {
      break;
    }
    try {
      const unpacked = zlib.inflateSync(buffer.subarray(dataStart, end));
      parts.push(unpacked.toString("latin1"));
    } catch (err) {
      // Not a zlib stream (e.g. an image); skip it
    }
    start = buffer.indexOf("stream", end + "endstream".length);
  }
  return parts.join("\n");
}

// Returns the number of pages, or 0 if the file does not look like a readable PDF
function countPdfPages(buffer) {
  if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return 0;
  }
  const plainCount = findLargestCount(buffer.toString("latin1"));
  if (plainCount > 0) {
    return plainCount;
  }
  return findLargestCount(readCompressedStreams(buffer));
}

module.exports = countPdfPages;
