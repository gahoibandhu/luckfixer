// lib/account.js — checks for the profile form (v20.8). Pure functions, used by /dashboard/settings.

/** name: trimmed, single spaces, 2 to 60 characters, must contain a letter. Returns { value } or { error: 'hi'|'en' text pair } */
export function cleanName(raw) {
  const v = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!v) return { value: '' };                                           // empty is allowed (the name is optional)
  if (v.length < 2 || v.length > 60 || !/\p{L}/u.test(v)) return { error: { hi: 'नाम 2 से 60 अक्षरों का हो, और उसमें अक्षर हों।', en: 'The name should be 2 to 60 characters and contain letters.' } };
  return { value: v };
}

/** Indian mobile: spaces, dashes and a +91 / 91 / 0 start are accepted; saved as 10 digits starting 6 to 9. Empty is allowed. */
export function cleanMobile(raw) {
  let v = String(raw || '').replace(/[\s\-().]/g, '');
  if (!v) return { value: '' };
  v = v.replace(/^\+?91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(v)) return { error: { hi: 'मोबाइल नंबर 10 अंकों का हो और 6 से 9 से शुरू हो।', en: 'The mobile number should be 10 digits starting with 6, 7, 8 or 9.' } };
  return { value: v };
}
