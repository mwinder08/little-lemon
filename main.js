const el = {
  booking: document.querySelector('#booking'),
  firstName: document.querySelector('#first-name'),
  lastName: document.querySelector('#last-name'),
  emailName: document.querySelector('#email'),
  guests: document.querySelector('#guests'),
  date: document.querySelector('#date'),
  time: document.querySelector('#time'),
  greeting: document.querySelector('#greeting'),
  conName: document.querySelector('#con-name'),
  conGuests: document.querySelector('#con-guests'),
  conMonth: document.querySelector('#con-month'),
  conDay: document.querySelector('#con-day'),
  conYear: document.querySelector('#con-year'),
  conTime: document.querySelector('#con-time'),
  conMeridian: document.querySelector('#con-meridian'),
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const formatDate = (ts) => {
  const date = new Date(ts);
  
  let month = (date.getMonth() + 1).toString();
  let day = date.getDate().toString();

  if (month.length === 1) month = '0' + month;
  if (day.length === 1) day = '0' + day;

  return date.getFullYear() + '-' + month + '-' + day;
}

let date = new Date();

el.date.setAttribute('min', formatDate(date.setDate(date.getDate() + 1)));
el.date.setAttribute('max', formatDate(date.setDate(date.getDate() + 180)));

booking.addEventListener('submit', (e) => {
  e.preventDefault();

  document.body.setAttribute('state', 'confirmation');

    // Header
  el.greeting.innerText = `WE'LL SEE YOU SOON!`;

    // Name
  el.conName.innerText = el.firstName.value + ' ' + el.lastName.value;
  el.conGuests.innerText = (parseInt(el.guests.value) > 1) ? 'With ' + el.guests.value + ' guests' : '';

    // Date
  const [year, month, day] = el.date.value.split('-').map(p => parseInt(p));

  el.conMonth.innerText = months[month - 1];
  el.conDay.innerHTML = day + '<sup>' + ((day === 1) ? 'st' : (day === 2) ? 'nd' : (day === 3) ? 'rd' : 'th') + '</sup>';
  el.conYear.innerText = year;


    // Time
  const [hour, minute] = el.time.value.split(':').map(p => parseInt(p));

  el.conMeridian.innerText = (hour < 12) ? 'AM' : 'PM';

  el.conTime.innerText = ((hour < 12) ? hour : (hour - 12)) + ':' +  el.time.value.split(':')[1];
})