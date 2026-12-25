// Today's date as "YYYY-MM-DD" in the user's own time zone.
// (toISOString would use UTC and could be off by a day.)
export const getTodayString = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
};

// "2027-01-09" -> "Sat, Jan 9, 2027"
// T12:00 keeps the date from sliding to the day before in some time zones.
export const formatDate = (dateString) =>
  new Date(dateString + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
