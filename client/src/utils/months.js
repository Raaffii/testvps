export function months(calendar) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const now = new Date();
  const monthNumberNow = now.getMonth() + calendar;
  const monthNumberNext = now.getMonth() + 1 + calendar;

  const finalMonth = {
    nowMonth: months[monthNumberNow],
    nextMonth: months[monthNumberNext],
  };

  return finalMonth;
}
