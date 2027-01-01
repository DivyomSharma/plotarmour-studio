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
const button = form.querySelector('button[type="submit"]');
const status = document.querySelector('#form-status');
const fallback = document.querySelector('#mail-fallback');
const address = 'theplotarmour@gmail.com';
// Publishable anon key, the same one the main site ships. Row-level security allows insert only.
const endpoint = 'https://uladioxfshywugmjgfou.supabase.co/rest/v1/contact_submissions';
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsYWRpb3hmc2h5d3VnbWpnZm91Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY2MzY5NTcsImV4cCI6MjEwMjIxMjk1N30.t8ABVIJILqbMx3aM3b4ntsDqQCbfVNwjxZVsq-8P-4c';
let sending = false;
document.querySelectorAll('[data-focus]').forEach(link => {
  link.addEventListener('click', () => { focusField.value = link.dataset.focus; });
});
['company', 'name', 'need'].forEach(field => {
  form.elements[field].addEventListener('input', () => form.elements[field].setCustomValidity(''));
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (sending) return;
  const value = field => form.elements[field].value.trim();
  for (const [field, minimum] of [['name', 1], ['company', 1], ['need', 12]]) {
    form.elements[field].setCustomValidity(value(field).length < minimum ? 'Please add a little more detail.' : '');
  }
  if (!form.reportValidity()) return;
  const focus = focusField.value;
  const reference = 'KS-' + Date.now().toString(36).toUpperCase();
  sending = true;
  button.disabled = true;
  fallback.hidden = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: value('name'),
        email: value('email'),
        organization: value('company'),
        enquiry_type: 'Business Advisory & Managed Operations (Keystone)',
        related_venture: 'Keystone',
        problem: 'Area: ' + focus + '\n\n' + value('need'),
        heard_via: 'keystone.plotarmour.in',
        reference
      })
    });
    if (!response.ok) throw new Error('Rejected');
    form.reset();
    status.textContent = 'Enquiry received. Your reference is ' + reference + '.';
  } catch {
    fallback.href = 'mailto:' + address + '?subject=' + encodeURIComponent('Keystone enquiry — ' + focus) + '&body=' + encodeURIComponent(value('need'));
    fallback.hidden = false;
    status.textContent = 'We could not confirm receipt. Your text is still here.';
  } finally {
    sending = false;
    button.disabled = false;
  }
});
