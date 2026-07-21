/**
 * Formulaire Portfolio Sekou Kaba
 * Google Sheets + Gmail + accusé de réception
 */

const OWNER_EMAIL = "TON_ADRESSE_GMAIL@gmail.com";
const SHEET_NAME = "Contacts Portfolio";

function doGet() {
  return ContentService
    .createTextOutput("Le formulaire du portfolio est opérationnel.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    const data = e && e.parameter ? e.parameter : {};

    if (String(data.website || "").trim()) {
      return jsonResponse({ ok: true });
    }

    const name = clean(data.name);
    const email = clean(data.email);
    const organisation = clean(data.organisation);
    const subject = clean(data.subject);
    const message = clean(data.message);

    if (!name || !isValidEmail(email) || !subject || !message) {
      return jsonResponse({ ok: false, error: "Données invalides." });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Date",
        "Nom",
        "Email",
        "Organisation",
        "Objet",
        "Message",
        "Statut"
      ]);
      sheet.setFrozenRows(1);
    }

    const receivedAt = new Date();

    sheet.appendRow([
      receivedAt,
      name,
      email,
      organisation,
      subject,
      message,
      "Nouveau"
    ]);

    GmailApp.sendEmail(
      OWNER_EMAIL,
      `[Portfolio] ${subject} — ${name}`,
      [
        "Nouveau message reçu depuis ton portfolio.",
        "",
        `Nom : ${name}`,
        `Email : ${email}`,
        `Organisation : ${organisation || "Non renseignée"}`,
        `Objet : ${subject}`,
        "",
        "Message :",
        message
      ].join("\n"),
      {
        name: "Portfolio Sekou Kaba",
        replyTo: email
      }
    );

    GmailApp.sendEmail(
      email,
      "Nous avons bien reçu votre message",
      [
        `Bonjour ${name},`,
        "",
        "Merci pour votre message.",
        "Votre demande a bien été reçue et sera examinée dans les meilleurs délais.",
        "",
        "Cordialement,",
        "Sekou Kaba",
        "GBIS — Guinée BI Solution"
      ].join("\n"),
      {
        name: "Sekou Kaba — GBIS",
        replyTo: OWNER_EMAIL
      }
    );

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({
      ok: false,
      error: String(error && error.message ? error.message : error)
    });
  }
}

function clean(value) {
  return String(value || "").trim().slice(0, 5000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
