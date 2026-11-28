import "server-only";

/**
 * Demo account for the Google Play review team. They cannot receive a WhatsApp code, so this one number
 * signs in with a fixed code, and no message is sent for it. The account owns every course, so the reviewer
 * can open all screens without paying. It holds no real user data.
 */
export const REVIEW_PHONE = "+919999900001"; // enter 9999900001 in the app
export const REVIEW_CODE = "246810";

export const isReviewPhone = (phone: string) => phone === REVIEW_PHONE;
