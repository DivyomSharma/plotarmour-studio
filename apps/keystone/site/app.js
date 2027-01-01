'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
function closeMenu() {
  nav.classList.remove('is-open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open menu');
}
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  if (expanded) closeMenu();
  else {
    nav.classList.add('is-open');
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close menu');
  }
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu(); menu.focus();
  }
});
const media = window.matchMedia('(min-width: 821px)');
media.addEventListener('change', () => { if (media.matches) closeMenu(); });
const form = document.querySelector('#brief-form');
const focusField = document.querySelector('#focus');
const result = document.querySelector('#draft-result');
const mail = document.querySelector('#draft-link');
const preview = document.querySelector('#draft-preview');
const status = document.querySelector('#draft-status');
const copy = document.querySelector('#copy-draft');
const address = 'theplotarmour@gmail.com';
let subject = '';
let body = '';
function clearDraft() {
  result.hidden = true; preview.value = ''; status.textContent = '';
  mail.href = 'mailto:' + address;
  subject = ''; body = '';
}
document.querySelectorAll('[data-focus]').forEach(link => {
  link.addEventListener('click', () => {
    focusField.value = link.dataset.focus;
    clearDraft();
  });
});
form.addEventListener('input', clearDraft);
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const company = form.elements.company.value.trim();
  const focus = focusField.value;
  const need = form.elements.need.value.trim();
  if (need.length < 12) {
    form.elements.need.setCustomValidity('Please add a little more detail (at least 12 characters).');
    form.elements.need.reportValidity();
    return;
  }
  subject = 'Keystone enquiry — ' + focus;
  body = 'Hello Keystone team,\n\nI would like to discuss the following requirement.\n\n'
      + (company ? 'Organisation: ' + company + '\n' : '')
      + 'Area: ' + focus + '\n\nObjective / current situation:\n' + need + '\n\nPlease let me know the appropriate next step.\n';
  mail.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  preview.value = 'To: ' + address + '\nSubject: ' + subject + '\n\n' + body;
  result.hidden = false;
  status.textContent = 'Draft prepared, not sent.';
  mail.focus();
});
form.elements.need.addEventListener('input', () => form.elements.need.setCustomValidity(''));
copy.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard not available');
    await navigator.clipboard.writeText(preview.value);
    status.textContent = 'Draft copied. Nothing has been sent.';
  } catch {
    preview.focus(); preview.select();
    status.textContent = 'Select and copy the text below. Nothing has been sent.';
  }
});
