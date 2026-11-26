// The single one-line joke this entry submits.
// Setup: a smart scale's bland health verdict. Break: the same corporate voice
// describing a bank account about to be closed. The laugh lands on "close".
export const LINE =
  "My smart scale says I'm 'within expected parameters,' which is how my bank describes an account it's about to close.";

// The gate accepts 1 to 200 characters of non-whitespace UTF-8 text.
export function checkLine(text: string): string | null {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    return "entry must be 1 to 200 characters, got " + length;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be a single line with no control characters";
  }
  return null;
}
