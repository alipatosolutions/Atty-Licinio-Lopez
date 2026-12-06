const form = document.getElementById('enquiry-form');
const result = document.getElementById('enquiry-result');

form.addEventListener('submit', event => {
  event.preventDefault();
  form.reset();
  form.hidden = true;
  result.hidden = false;
  document.getElementById('confirmation').focus();
});

document.getElementById('another-enquiry').addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  document.getElementById('visitor-name').focus();
});

document.getElementById('submit-enquiry').disabled = false;
