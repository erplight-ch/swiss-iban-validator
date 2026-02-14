const vscode = require('vscode');

/**
 * Swiss bank lookup table by IID (Instituts-Identifikation / clearing number).
 * Covers all major Swiss banks and banking groups.
 * Source: SIX SIC/euroSIC Teilnehmerverzeichnis
 */
const SWISS_BANKS = {
  // UBS (incl. former Credit Suisse, merged 2023)
  '0200': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0204': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0207': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0208': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0209': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0215': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0216': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0217': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0230': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0240': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0251': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0252': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0253': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0254': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },
  '0259': { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' },

  // Credit Suisse (now part of UBS)
  '4835': { name: 'Credit Suisse (Schweiz) AG (now UBS)', bic: 'CRESCHZZ' },
  '4837': { name: 'Credit Suisse (Schweiz) AG (now UBS)', bic: 'CRESCHZZ' },

  // PostFinance
  '0900': { name: 'PostFinance AG', bic: 'POFICHBE' },
  '9000': { name: 'PostFinance AG', bic: 'POFICHBE' },

  // Raiffeisen
  '8000': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8001': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8002': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8003': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8004': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8005': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8006': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8007': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8008': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8009': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8010': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },
  '8080': { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' },

  // Zuercher Kantonalbank (ZKB)
  '0700': { name: 'Zuercher Kantonalbank', bic: 'ZKBKCHZZ' },
  '0701': { name: 'Zuercher Kantonalbank', bic: 'ZKBKCHZZ' },
  '0702': { name: 'Zuercher Kantonalbank', bic: 'ZKBKCHZZ' },

  // Berner Kantonalbank (BEKB)
  '0790': { name: 'Berner Kantonalbank AG', bic: 'KBBECH22' },

  // Luzerner Kantonalbank (LUKB)
  '0778': { name: 'Luzerner Kantonalbank AG', bic: 'LUKBCH22' },

  // St. Galler Kantonalbank (SGKB)
  '0781': { name: 'St. Galler Kantonalbank AG', bic: 'KSGICH22' },

  // Basler Kantonalbank (BKB)
  '0770': { name: 'Basler Kantonalbank', bic: 'BKBBCHBB' },

  // Basellandschaftliche Kantonalbank (BLKB)
  '0769': { name: 'Basellandschaftliche Kantonalbank', bic: 'BLKBCH22' },

  // Thurgauer Kantonalbank (TKB)
  '0784': { name: 'Thurgauer Kantonalbank', bic: 'KBTGCH22' },

  // Aargauische Kantonalbank (AKB)
  '0761': { name: 'Aargauische Kantonalbank', bic: 'KBAGCH22' },

  // Graubuendner Kantonalbank (GKB)
  '0774': { name: 'Graubuendner Kantonalbank', bic: 'GRKBCH22' },

  // Schaffhauser Kantonalbank
  '0782': { name: 'Schaffhauser Kantonalbank', bic: 'SHKBCH2S' },

  // Zuger Kantonalbank
  '0787': { name: 'Zuger Kantonalbank', bic: 'KBZGCH22' },

  // Schwyzer Kantonalbank
  '0777': { name: 'Schwyzer Kantonalbank', bic: 'KBSZCH22' },

  // Glarner Kantonalbank
  '0773': { name: 'Glarner Kantonalbank', bic: 'GLKBCH22' },

  // Appenzeller Kantonalbank
  '0763': { name: 'Appenzeller Kantonalbank', bic: 'AIKACH22' },

  // Nidwaldner Kantonalbank
  '0776': { name: 'Nidwaldner Kantonalbank', bic: 'KBNWCH22' },

  // Obwaldner Kantonalbank
  '0780': { name: 'Obwaldner Kantonalbank', bic: 'OBWKCH2O' },

  // Urner Kantonalbank
  '0785': { name: 'Urner Kantonalbank', bic: 'URKNCH22' },

  // Banque Cantonale Vaudoise (BCV)
  '0767': { name: 'Banque Cantonale Vaudoise', bic: 'BCVLCH2L' },

  // Banque Cantonale de Geneve (BCGE)
  '0788': { name: 'Banque Cantonale de Geneve', bic: 'BCGECHGG' },

  // Banque Cantonale de Fribourg (BCF)
  '0768': { name: 'Banque Cantonale de Fribourg', bic: 'BEFRCH22' },

  // Banque Cantonale du Valais (BCVs)
  '0765': { name: 'Banque Cantonale du Valais', bic: 'BCVSCH2L' },

  // Banque Cantonale Neuchateloise (BCN)
  '0766': { name: 'Banque Cantonale Neuchateloise', bic: 'BCNNCH22' },

  // Banque Cantonale du Jura (BCJ)
  '0789': { name: 'Banque Cantonale du Jura', bic: 'BCJUCH21' },

  // Banca dello Stato del Cantone Ticino
  '0764': { name: 'Banca dello Stato del Cantone Ticino', bic: 'BSCTCH22' },

  // Migros Bank
  '8401': { name: 'Migros Bank AG', bic: 'MIGRCHZZ' },

  // Bank Cler (formerly Bank Coop)
  '0844': { name: 'Bank Cler AG', bic: 'BCLRCHBB' },

  // Valiant Bank
  '0630': { name: 'Valiant Bank AG', bic: 'VABECH22' },
  '0631': { name: 'Valiant Bank AG', bic: 'VABECH22' },
  '0634': { name: 'Valiant Bank AG', bic: 'VABECH22' },
  '0635': { name: 'Valiant Bank AG', bic: 'VABECH22' },

  // Swissquote
  '0682': { name: 'Swissquote Bank SA', bic: 'SWQBCHZZ' },

  // Julius Baer
  '0851': { name: 'Bank Julius Baer & Co. AG', bic: 'BAERCHZZ' },

  // Vontobel
  '0868': { name: 'Bank Vontobel AG', bic: 'VONBCHZZ' },

  // Lombard Odier
  '0872': { name: 'Lombard Odier & Cie SA', bic: 'LOCYCHGG' },

  // Pictet
  '0876': { name: 'Banque Pictet & Cie SA', bic: 'PICTCHGG' },

  // Hypothekarbank Lenzburg
  '0850': { name: 'Hypothekarbank Lenzburg AG', bic: 'HYPLCH22' },

  // Alternative Bank Schweiz
  '0839': { name: 'Alternative Bank Schweiz AG', bic: 'ABSOCH22' },

  // WIR Bank (Bank WIR)
  '0847': { name: 'Bank WIR (WIR Bank)', bic: 'WIRBCHBB' },

  // Clientis Banken (various regional banks under Clientis umbrella)
  '0660': { name: 'Clientis AG', bic: 'CLITCH22' },

  // Liechtensteinische Landesbank (LI-IBAN compatible)
  '8800': { name: 'Liechtensteinische Landesbank AG', bic: 'LILALI2X' },

  // Neon (via Hypothekarbank Lenzburg)
  // Uses Hypi Lenzburg clearing number 0850

  // Yuh (via Swissquote)
  // Uses Swissquote clearing number 0682
};

/**
 * Normalize IBAN input: remove spaces, dashes, convert to uppercase.
 * @param {string} input - Raw IBAN input
 * @returns {string} Normalized IBAN
 */
function normalizeIban(input) {
  return input.replace(/[\s\-\.]/g, '').toUpperCase();
}

/**
 * Validate the basic format of a Swiss/Liechtenstein IBAN.
 * CH/LI IBANs are always 21 characters: 2 letter country + 2 check digits + 17 alphanumeric.
 * @param {string} iban - Normalized IBAN
 * @returns {{ valid: boolean, error?: string }}
 */
function validateFormat(iban) {
  if (iban.length === 0) {
    return { valid: false, error: 'Empty input' };
  }

  const countryCode = iban.substring(0, 2);
  if (countryCode !== 'CH' && countryCode !== 'LI') {
    return { valid: false, error: `Not a Swiss/Liechtenstein IBAN (country code: ${countryCode}). This validator only supports CH and LI IBANs.` };
  }

  if (iban.length !== 21) {
    return { valid: false, error: `Invalid length: ${iban.length} characters (expected 21 for ${countryCode} IBAN)` };
  }

  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{17}$/.test(iban)) {
    return { valid: false, error: 'Invalid characters in IBAN. Expected: 2 letters + 2 digits + 17 alphanumeric characters.' };
  }

  return { valid: true };
}

/**
 * Validate IBAN check digits using ISO 13616 Mod-97 algorithm.
 * Move first 4 chars to end, convert letters to numbers (A=10, B=11, ..., Z=35),
 * compute modulo 97 of the resulting number. Must equal 1.
 * @param {string} iban - Normalized IBAN
 * @returns {boolean}
 */
function validateMod97(iban) {
  // Move first 4 characters to the end
  const rearranged = iban.substring(4) + iban.substring(0, 4);

  // Convert letters to numbers (A=10, B=11, ..., Z=35)
  let numericString = '';
  for (const char of rearranged) {
    if (char >= '0' && char <= '9') {
      numericString += char;
    } else {
      numericString += (char.charCodeAt(0) - 55).toString();
    }
  }

  // Calculate mod 97 using chunked approach (BigInt alternative for compatibility)
  let remainder = 0;
  for (let i = 0; i < numericString.length; i += 7) {
    const chunk = numericString.substring(i, i + 7);
    remainder = parseInt(remainder.toString() + chunk, 10) % 97;
  }

  return remainder === 1;
}

/**
 * Extract the IID (clearing number) from a Swiss IBAN.
 * The IID is found in positions 5-9 (0-indexed: chars 4-8) of the IBAN.
 * @param {string} iban - Normalized IBAN
 * @returns {string} 4-digit clearing number (leading zeros preserved)
 */
function extractClearingNumber(iban) {
  // Swiss IBAN structure: CH pp BBBB B... (B = bank/clearing, positions 4-8 = 5 digits)
  // The IID (Institut-Identifikation) is the first 4 digits of the BBAN
  return iban.substring(4, 8);
}

/**
 * Look up bank info by clearing number.
 * Also checks ranges for Raiffeisen (8000-8099) and other groups.
 * @param {string} clearingNumber - 4-digit clearing number
 * @returns {{ name: string, bic?: string } | null}
 */
function lookupBank(clearingNumber) {
  // Direct lookup first
  if (SWISS_BANKS[clearingNumber]) {
    return SWISS_BANKS[clearingNumber];
  }

  const num = parseInt(clearingNumber, 10);

  // UBS range: 0000-0099 (legacy) and 200-299
  if ((num >= 0 && num <= 99) || (num >= 200 && num <= 299)) {
    return { name: 'UBS Switzerland AG', bic: 'UBSWCHZH' };
  }

  // Credit Suisse range: 4000-4999 (now UBS)
  if (num >= 4000 && num <= 4999) {
    return { name: 'Credit Suisse (Schweiz) AG (now UBS)', bic: 'CRESCHZZ' };
  }

  // PostFinance range: 900-999
  if (num >= 900 && num <= 999) {
    return { name: 'PostFinance AG', bic: 'POFICHBE' };
  }

  // Raiffeisen range: 8000-8099
  if (num >= 8000 && num <= 8099) {
    return { name: 'Raiffeisen Schweiz', bic: 'RAIFCH22' };
  }

  // Kantonalbanken range: 760-789
  if (num >= 760 && num <= 789) {
    return { name: 'Kantonalbank (specific branch not in lookup table)', bic: null };
  }

  // Valiant range: 630-639
  if (num >= 630 && num <= 639) {
    return { name: 'Valiant Bank AG', bic: 'VABECH22' };
  }

  return null;
}

/**
 * Detect whether an IBAN is a QR-IBAN.
 * QR-IBANs use clearing numbers in the range 30000-31999.
 * In the IBAN, positions 4-8 (5 digits) form the QR-IID.
 * @param {string} iban - Normalized IBAN
 * @returns {boolean}
 */
function isQrIban(iban) {
  const qrIid = parseInt(iban.substring(4, 9), 10);
  return qrIid >= 30000 && qrIid <= 31999;
}

/**
 * Format IBAN for display with standard spacing (groups of 4).
 * @param {string} iban - Normalized IBAN
 * @returns {string}
 */
function formatIban(iban) {
  return iban.replace(/(.{4})/g, '$1 ').trim();
}

/**
 * Main validation function. Returns a comprehensive result object.
 * @param {string} input - Raw IBAN input
 * @returns {object}
 */
function validateSwissIban(input) {
  const iban = normalizeIban(input);

  // Step 1: Format validation
  const formatResult = validateFormat(iban);
  if (!formatResult.valid) {
    return {
      valid: false,
      error: formatResult.error,
      input: input,
      normalized: iban
    };
  }

  // Step 2: Mod-97 check digit validation
  if (!validateMod97(iban)) {
    return {
      valid: false,
      error: 'Invalid check digits (Mod-97 validation failed). The IBAN number is incorrect.',
      input: input,
      normalized: iban,
      formatted: formatIban(iban)
    };
  }

  // Step 3: Extract bank info
  const clearingNumber = extractClearingNumber(iban);
  const bankInfo = lookupBank(clearingNumber);
  const qrIban = isQrIban(iban);

  return {
    valid: true,
    input: input,
    normalized: iban,
    formatted: formatIban(iban),
    countryCode: iban.substring(0, 2),
    checkDigits: iban.substring(2, 4),
    clearingNumber: clearingNumber,
    accountNumber: iban.substring(8),
    bankName: bankInfo ? bankInfo.name : 'Unknown bank',
    bic: bankInfo ? bankInfo.bic : null,
    isQrIban: qrIban,
    ibanType: qrIban ? 'QR-IBAN' : 'Standard IBAN'
  };
}

/**
 * Build the result message for display in VS Code.
 * @param {object} result - Validation result from validateSwissIban
 * @returns {string}
 */
function buildResultMessage(result) {
  if (!result.valid) {
    return `Invalid IBAN: ${result.error}`;
  }

  const lines = [
    `IBAN is valid: ${result.formatted}`,
    `Bank: ${result.bankName}`,
    `Type: ${result.ibanType}`,
    `Clearing: ${result.clearingNumber}`
  ];

  if (result.bic) {
    lines.push(`BIC/SWIFT: ${result.bic}`);
  }

  if (result.isQrIban) {
    lines.push(`This IBAN can be used for QR-Rechnungen (Swiss QR invoices).`);
  }

  return lines.join(' | ');
}

/**
 * Show validation result in VS Code.
 * @param {object} result - Validation result
 */
function showResult(result) {
  const message = buildResultMessage(result);

  if (result.valid) {
    const detailItems = ['Copy formatted IBAN'];
    if (result.bic) {
      detailItems.push('Copy BIC/SWIFT');
    }

    vscode.window.showInformationMessage(message, ...detailItems).then(selected => {
      if (selected === 'Copy formatted IBAN') {
        vscode.env.clipboard.writeText(result.formatted);
        vscode.window.showInformationMessage('IBAN copied to clipboard.');
      } else if (selected === 'Copy BIC/SWIFT') {
        vscode.env.clipboard.writeText(result.bic);
        vscode.window.showInformationMessage('BIC/SWIFT copied to clipboard.');
      }
    });
  } else {
    vscode.window.showErrorMessage(message);
  }
}

/**
 * Activate the extension. Called by VS Code when the extension is loaded.
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // Command: Validate (prompt for input or use selection)
  const validateCommand = vscode.commands.registerCommand('swiss-iban.validate', async () => {
    const editor = vscode.window.activeTextEditor;
    let ibanInput = '';

    // Check if there's selected text in the active editor
    if (editor && !editor.selection.isEmpty) {
      ibanInput = editor.document.getText(editor.selection).trim();
    }

    // If no selection, prompt for input
    if (!ibanInput) {
      ibanInput = await vscode.window.showInputBox({
        prompt: 'Enter a Swiss IBAN to validate',
        placeHolder: 'CH93 0076 2011 6238 5295 7',
        validateInput: (value) => {
          if (!value || value.trim().length === 0) {
            return 'Please enter an IBAN';
          }
          return null;
        }
      });
    }

    if (!ibanInput) {
      return; // User cancelled
    }

    const result = validateSwissIban(ibanInput);
    showResult(result);
  });

  // Command: Validate Selection (explicitly uses editor selection)
  const validateSelectionCommand = vscode.commands.registerCommand('swiss-iban.validateSelection', () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      vscode.window.showErrorMessage('No active editor. Open a file and select an IBAN to validate.');
      return;
    }

    if (editor.selection.isEmpty) {
      vscode.window.showErrorMessage('No text selected. Select an IBAN in the editor to validate it.');
      return;
    }

    const selectedText = editor.document.getText(editor.selection).trim();

    if (!selectedText) {
      vscode.window.showErrorMessage('Selected text is empty.');
      return;
    }

    const result = validateSwissIban(selectedText);
    showResult(result);
  });

  context.subscriptions.push(validateCommand);
  context.subscriptions.push(validateSelectionCommand);
}

/**
 * Deactivate the extension.
 */
function deactivate() {}

module.exports = {
  activate,
  deactivate,
  // Export for testing
  validateSwissIban,
  normalizeIban,
  validateFormat,
  validateMod97,
  extractClearingNumber,
  lookupBank,
  isQrIban,
  formatIban
};
