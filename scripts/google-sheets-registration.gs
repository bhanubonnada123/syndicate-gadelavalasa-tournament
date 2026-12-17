/**
 * Website registration endpoint for the user's existing Players Registrations spreadsheet.
 * Run setupRegisteredPlayersSheet() once, then deploy this project as a web app.
 * The public endpoint accepts registrations only; it never returns the player list.
 */
const REG_SPREADSHEET_ID = '1_P61NmdwT0kWYztbzGe_7IaoXM6yIBuvGfXECkCku5A';
const REG_TAB = 'Registered Players List';
const SUMMARY_TAB = 'Summary';
const HEADERS = [
  'Registered At', 'Registration ID', 'Player Name', 'Phone Number',
  'Village', 'Street', 'Payment Option', 'Payment Status', 'Registration Fee (INR)'
];
const VALID_STREETS = ['BC COLONY', 'SC COLONY', 'PEDDA VEEDHI', 'KOTHA VEEDHI', 'NADIMI VEEDHI', 'RAMAYYAPETA'];

function setupRegisteredPlayersSheet() {
  const ss = SpreadsheetApp.openById(REG_SPREADSHEET_ID);
  const sheet = ss.getSheetByName(REG_TAB);
  if (!sheet) throw new Error('The Registered Players List tab is missing.');
  if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  sheet.getRange(2, 5, sheet.getMaxRows() - 1, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Gadelavalasa', 'Reddiyavalasa'], true).setAllowInvalid(false).build()
  );
  sheet.getRange(2, 6, sheet.getMaxRows() - 1, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(VALID_STREETS, true).setAllowInvalid(false).build()
  );
  sheet.getRange(2, 7, sheet.getMaxRows() - 1, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Cash', 'Pay Later'], true).setAllowInvalid(false).build()
  );
  sheet.getRange(2, 8, sheet.getMaxRows() - 1, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Pending', 'Paid'], true).setAllowInvalid(false).build()
  );
  if (!sheet.getFilter()) sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).createFilter();

  const summary = ss.getSheetByName(SUMMARY_TAB);
  if (!summary) throw new Error('The Summary tab is missing.');
  summary.getRange('A1:B5').setValues([
    ['Registered players', ''],
    ['Paid', ''],
    ['Payment pending', ''],
    ['Payments received (₹)', ''],
    ['Amount pending (₹)', '']
  ]);
  summary.getRange('B1:B5').setFormulas([
    [`=COUNTA('${REG_TAB}'!B2:B)`],
    [`=COUNTIF('${REG_TAB}'!H2:H,"Paid")`],
    [`=COUNTIF('${REG_TAB}'!H2:H,"Pending")`],
    [`=SUMIF('${REG_TAB}'!H2:H,"Paid",'${REG_TAB}'!I2:I)`],
    [`=SUMIF('${REG_TAB}'!H2:H,"Pending",'${REG_TAB}'!I2:I)`]
  ]);
  return ss.getUrl();
}

function doPost(e) {
  let result;
  try {
    const p = e && e.parameter ? e.parameter : {};
    if (String(p.website || '').trim()) return response_({ ok: false, message: 'Submission rejected.' });

    const name = String(p.name || '').trim();
    const phone = String(p.phone || '').replace(/[^0-9+]/g, '');
    const village = String(p.village || '');
    const street = String(p.street_name || '').trim().toUpperCase();
    const option = String(p.payment_option || '');
    if (!name || name.length > 100) throw new Error('Enter a valid player name.');
    if (!/^\+?[0-9]{10,13}$/.test(phone)) throw new Error('Enter a valid phone number.');
    if (!['Gadelavalasa', 'Reddiyavalasa'].includes(village)) throw new Error('Choose a valid village.');
    if (village === 'Gadelavalasa' && !VALID_STREETS.includes(street)) throw new Error('Choose a Gadelavalasa street.');
    if (village === 'Reddiyavalasa' && street) throw new Error('Street must be blank for Reddiyavalasa.');
    if (!['cash', 'pay_later'].includes(option)) throw new Error('Choose Cash or Pay Later.');

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.openById(REG_SPREADSHEET_ID).getSheetByName(REG_TAB);
      if (!sheet) throw new Error('Registration sheet is unavailable.');
      const normalizedPhone = phone.replace(/\D/g, '');
      const cache = CacheService.getScriptCache();
      if (cache.get(`reg:${normalizedPhone}`)) throw new Error('A registration was just submitted with this phone. Please wait before trying again.');

      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        const previous = sheet.getRange(2, 3, lastRow - 1, 2).getDisplayValues();
        const duplicate = previous.some(row =>
          row[0].trim().toLowerCase() === name.toLowerCase() && row[1].replace(/\D/g, '') === normalizedPhone
        );
        if (duplicate) throw new Error('This player is already registered with that phone number.');
      }

      const registrationId = Utilities.getUuid();
      sheet.appendRow([
        new Date(), registrationId, name, phone, village, street,
        option === 'cash' ? 'Cash' : 'Pay Later', 'Pending', 200
      ]);
      cache.put(`reg:${normalizedPhone}`, '1', 3600);
      result = { ok: true, registrationId, paymentStatus: 'Pending' };
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    result = { ok: false, message: String(error.message || 'Could not save registration.') };
  }
  return response_(result);
}

function response_(data) {
  const payload = JSON.stringify(Object.assign({ type: 'SGCT_REGISTRATION_RESULT' }, data)).replace(/</g, '\\u003c');
  const html = `<script>window.parent.postMessage(${payload}, '*');</script>`;
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
