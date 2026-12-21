// Email: some text, one "@", then a domain with at least one dot, no spaces (name@mail.com)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
// Name: two or more letters of any alphabet. Spaces, hyphens and apostrophes are allowed inside (Anna-Maria, O'Brien).
const NAME_PATTERN = /^\p{L}[\p{L}' -]*\p{L}$/u;
const MIN_PASSWORD_LENGTH = 8;
