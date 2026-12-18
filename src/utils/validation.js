export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the checkout form. Returns an object keyed by field name;
 * an empty object means the form is valid.
 */
export function validateCheckout({ name, email, address }) {
  const errors = {};

  if (!name.trim()) errors.name = 'Name is required.';
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!email.trim()) errors.email = 'Email is required.';
  else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'Enter a valid email, like you@example.com.';

  if (!address.trim()) errors.address = 'Address is required.';
  else if (address.trim().length < 8) errors.address = 'Please enter your full street address.';

  return errors;
}
