const crypto = require("crypto");

function iso7064Check(input) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let p = 26;

  for (let i = 0; i < input.length; i++) {
    const digit = Number(input[i]);
    p = (2 * p + digit) % 27;
  }

  const checkChar = chars[(27 - p) % 26];
  return checkChar;
}

function getLastChar(nric) {
  if (typeof nric !== "string" || nric.length === 0) {
    return null;
  }
  nric = nric.trim();

  const last = nric[nric.length - 1];
  return last;
}

function digitsSum(nric) {
  const a = Number(nric[1] || 0);
  const b = Number(nric[3] || 0);
  const c = Number(nric[5] || 0);
  const d = Number(nric[7] || 0);

  let result = (a * 3 + b * 5 + c * 7 + d * 11) % 100;
  let formatted = String(result).padStart(2, "0");
  return String(formatted);
}

async function generateToken(nric, secret, context = "v1") {
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(context + ":" + nric);
  const digest = hmac.digest("hex");

  const base36 = BigInt("0x" + digest)
    .toString(10)
    .toUpperCase()
    .slice(0, 30);

  const check = iso7064Check(base36);
  const lastDigit = getLastChar(nric);
  const dig = digitsSum(nric);

  const baseSort = base36.slice(26);

  return lastDigit + baseSort + dig + check;
}

module.exports = { generateToken };
