/** Rupees typed in a form → paise stored in the database (100 paise = ₹1). */
export const toPaise = (rupees: number) => Math.round(rupees * 100);
