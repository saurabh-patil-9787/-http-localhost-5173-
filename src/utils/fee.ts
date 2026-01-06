export const isFeeDue = (expiryDate: string) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  return today > expiry;
};
