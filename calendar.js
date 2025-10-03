import  dayjs  from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js"

export function date() {
  let now = dayjs()
  const month = now.format('MMMM')
  const day = now.format('dddd')
  const date = now.format('D')
  const year = now.format('YYYY')
  document.querySelector('.js-month').innerText = month;
  document.querySelector('.js-day').innerText = day;
  document.querySelector('.js-date').innerText = date;
  document.querySelector('.js-year').innerText = year;
}
date()
setInterval(() => {
  date()
}, 1000);