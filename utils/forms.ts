export const values = (e) => Object.fromEntries(new FormData(e.currentTarget));
export const addressFields = "name phone street city state pin";
export const fieldPatterns = { phone: "[6-9][0-9]{9}", pin: "[1-9][0-9]{5}" };
export function passwordError(current, password, confirmation) {
  if (password !== confirmation) return "New passwords must match.";
  if (password === current) return "Choose a different password.";
}
