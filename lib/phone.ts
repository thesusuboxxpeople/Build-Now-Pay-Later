export function formatGhanaPhone(input: string): string {
  const digits = (input || '').replace(/\D+/g, '');
  // Remove leading 233 if user pastes with country code, also strip a single leading 0
  let local = digits;
  if (local.startsWith('233')) local = local.slice(3);
  if (local.startsWith('0')) local = local.slice(1);
  local = local.slice(0, 10); // cap to 10 digits to match pattern (000) 000-0000

  const part1 = local.slice(0, 3);
  const part2 = local.slice(3, 6);
  const part3 = local.slice(6, 10);

  // Always keep the +233 prefix visible
  let out = '+233';
  if (part1.length) out += ` (${part1}`;
  if (part1.length === 3) out += ')';
  if (part2.length) out += ` ${part2}`;
  if (part3.length) out += `-${part3}`;

  // Ensure there is a trailing space after +233 when no local digits yet
  if (!part1.length) return out + ' ';
  return out;
}

export function unformatGhanaPhone(formatted: string): string {
  // Returns digits only including country code 233
  const digits = (formatted || '').replace(/\D+/g, '');
  let local = digits;
  if (local.startsWith('233')) local = local.slice(3);
  if (local.startsWith('0')) local = local.slice(1);
  local = local.slice(0, 10);
  return `233${local}`;
}

export function extractLocalDigits(formattedOrRaw: string): string {
  const digits = (formattedOrRaw || '').replace(/\D+/g, '');
  let local = digits;
  if (local.startsWith('233')) local = local.slice(3);
  if (local.startsWith('0')) local = local.slice(1);
  return local.slice(0, 10);
}

// Use this in TextInput onChangeText to keep +233, allow deleting when backspacing on mask chars
export function handleGhanaPhoneChange(previousFormatted: string, inputText: string): string {
  const prevLocal = extractLocalDigits(previousFormatted);
  const inputLocal = extractLocalDigits(inputText);

  // First pass: normal formatting of what user typed
  let next = formatGhanaPhone(inputText);

  // If the formatted output didn't change but the user reduced the length,
  // they likely deleted a mask character like ')' or ' '. Remove a digit instead.
  const deletedChar = inputText.length < previousFormatted.length;
  if (deletedChar && next === previousFormatted && prevLocal.length > 0) {
    const reducedLocal = prevLocal.slice(0, prevLocal.length - 1);
    next = formatGhanaPhone('+233' + reducedLocal);
  }

  return next;
}


