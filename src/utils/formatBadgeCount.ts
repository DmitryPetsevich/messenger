const MAX_COUNT = 99;

export const formatBadgeCount = (count: unknown): string => {
  if (typeof count !== "number" || Number.isNaN(count)) return "";

  return count > MAX_COUNT ? `${MAX_COUNT}+` : String(count);
};
