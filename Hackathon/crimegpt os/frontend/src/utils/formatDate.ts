export const formatDate = (date: Date | string) => {
  return date instanceof Date ? date.toLocaleDateString() : String(date);
};
