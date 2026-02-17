/**
 * Google Apps Script backend for the portfolio contact form.
 *
 * Expected payload (JSON):
 * {
 *   "name": "...",
 *   "email": "...",
 *   "message": "...",
 *   "sheetId": "...",        // optional if DEFAULT_SHEET_ID is set
 *   "source": "portfolio-contact-form",
 *   "submittedAt": "2026-02-16T12:34:56.000Z"
 * }
 */

const DEFAULT_SHEET_ID = "1M_1r8einx9mrNaj6G3lBsIn--GBgxreTJ02DOTMqmbU";
const TARGET_SHEET_NAME = "ContactSubmissions";
const REQUIRED_FIELDS = ["name", "email", "message"];

function doGet() {
  return jsonResponse({
    ok: true,
    message: "Contact form endpoint is live."
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const payload = parsePayload(e);
    validatePayload(payload);

    const sheetId = resolveSheetId(payload);
    const sheet = getOrCreateSheet(sheetId, TARGET_SHEET_NAME);
    ensureHeaderRow(sheet);

    sheet.appendRow([
      new Date(),
      payload.name,
      payload.email,
      payload.message,
      payload.source || "website",
      payload.submittedAt || "",
      Session.getScriptTimeZone()
    ]);

    return jsonResponse({
      ok: true,
      message: "Submission saved successfully."
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      message: error.message || "Unexpected error while saving submission."
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function parsePayload(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error("Missing request body.");
  }

  try {
    return JSON.parse(e.postData.contents);
  } catch (_) {
    throw new Error("Request body must be valid JSON.");
  }
}

function validatePayload(payload) {
  REQUIRED_FIELDS.forEach(function (field) {
    const value = payload[field];
    if (!value || String(value).trim() === "") {
      throw new Error("Missing required field: " + field);
    }
  });

  const email = String(payload.email || "").trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    throw new Error("Invalid email address.");
  }
}

function resolveSheetId(payload) {
  const incomingId = String(payload.sheetId || "").trim();
  const configuredId = String(DEFAULT_SHEET_ID || "").trim();
  const resolved = incomingId || configuredId;

  if (!resolved || resolved.indexOf("REPLACE_WITH") === 0) {
    throw new Error("Sheet ID is not configured.");
  }

  return resolved;
}

function getOrCreateSheet(sheetId, sheetName) {
  const spreadsheet = SpreadsheetApp.openById(sheetId);
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  return sheet;
}

function ensureHeaderRow(sheet) {
  if (sheet.getLastRow() > 0) {
    return;
  }

  sheet.appendRow([
    "createdAt",
    "name",
    "email",
    "message",
    "source",
    "submittedAt",
    "scriptTimeZone"
  ]);
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
