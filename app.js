'use strict';

const business = window.spaBusiness;
const treatmentList = document.querySelector('#treatment-list');
const form = document.querySelector('#enquiry-form');
const nameInput = document.querySelector('#customer-name');
const treatmentSelect = document.querySelector('#treatment');
const dateInput = document.querySelector('#appointment-date');
const status = document.querySelector('#form-status');
const draft = document.querySelector('#draft');
const draftMessage = document.querySelector('#draft-message');
const enquiryButton = document.querySelector('#enquiry-button');
const whatsapp = business.approved && /^\d{8,15}$/.test(business.whatsapp)
  ? business.whatsapp
  : '';

const todayParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).formatToParts(new Date());
const datePart = (type) => todayParts.find((part) => part.type === type).value;
dateInput.min = [datePart('year'), datePart('month'), datePart('day')].join('-');

document.querySelector('#address').textContent = business.address;
const mapLink = document.querySelector('#map-link');
mapLink.href = 'https://www.google.com/maps/search/?api=1&query='
  + encodeURIComponent(business.mapsQuery);
if (business.exactLocation) mapLink.textContent = 'Get directions on Maps';

if (business.approved) {
  document.querySelector('#preview-note').hidden = true;
  document.querySelector('#treatment-note').textContent =
    'Choose a service below. Call the spa to ask about specific massage styles, other treatments and rates.';
  if (business.hours) {
    document.querySelector('#hours').textContent = business.hours;
    document.querySelector('#hours-row').hidden = false;
  }
  if (business.phone) {
    const phoneLink = document.querySelector('#phone');
    phoneLink.textContent = business.phone;
    phoneLink.href = 'tel:' + business.phone.replace(/[^\d+]/g, '');
    document.querySelector('#phone-row').hidden = false;
    const callButton = document.querySelector('#call-button');
    callButton.href = phoneLink.href;
    callButton.hidden = false;
    document.querySelector('#enquiry-note').textContent =
      'Prepare your request, then call to confirm availability and rates.';
  }
}

if (whatsapp) {
  enquiryButton.textContent = 'Continue to WhatsApp';
  document.querySelector('#enquiry-note').textContent =
    'Choose a treatment and send a message to check availability.';
}

for (const treatment of business.treatments) {
  treatmentSelect.add(new Option(treatment.name, treatment.name));

  const card = document.createElement('li');
  card.className = 'treatment-card';
  const title = document.createElement('h3');
  title.textContent = treatment.name;
  const description = document.createElement('p');
  description.textContent = treatment.description;
  const choose = document.createElement('a');
  choose.className = 'text-link';
  choose.href = '#enquire';
  choose.textContent = 'Select treatment';
  choose.setAttribute('aria-label', 'Select ' + treatment.name);
  choose.addEventListener('click', () => {
    treatmentSelect.value = treatment.name;
    form.dispatchEvent(new Event('input'));
    nameInput.focus({ preventScroll: true });
  });
  card.append(title, description, choose);
  treatmentList.append(card);
}

nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

form.addEventListener('input', () => {
  if (!draft.hidden) {
    draft.hidden = true;
    draftMessage.value = '';
  }
  status.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const customer = nameInput.value.trim();
  if (!customer) {
    nameInput.setCustomValidity('Please enter your name.');
    nameInput.reportValidity();
    return;
  }
  const preferredDate = dateInput.value
    ? ' Preferred date: ' + new Intl.DateTimeFormat('en-IN', {
      timeZone: 'UTC', dateStyle: 'long'
    }).format(new Date(dateInput.value + 'T00:00:00Z')) + '.'
    : '';
  const request = treatmentSelect.selectedIndex === 0
    ? 'I’d like help choosing a treatment.'
    : 'I’d like to enquire about ' + treatmentSelect.value + '.';
  const message = 'Hi Serene Spa, my name is ' + customer + '. ' + request + preferredDate
    + ' Please let me know your availability and rates.';

  if (whatsapp) {
    window.location.assign('https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(message));
    return;
  }

  draftMessage.value = message;
  draft.hidden = false;
  status.textContent = 'Message ready to copy.';
});

document.querySelector('#copy-draft').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draftMessage.value);
    status.textContent = 'Message copied.';
  } catch {
    draftMessage.focus();
    draftMessage.select();
    status.textContent = 'Message selected. Use your device’s copy command.';
  }
});

enquiryButton.disabled = false;
