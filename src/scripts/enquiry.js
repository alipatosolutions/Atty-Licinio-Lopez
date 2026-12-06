const form = document.getElementById('enquiry-form');
const result = document.getElementById('enquiry-result');

for (const link of document.querySelectorAll('[data-topic]')) {
  link.addEventListener('click', () => {
    form.elements.topic.value = link.dataset.topic;
    result.hidden = true;
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = encodeURIComponent('Website enquiry — ' + fields.get('topic'));
  const body = encodeURIComponent([
    fields.get('message'), '', fields.get('visitor'), fields.get('reply')
  ].join('\r\n'));
  const recipient = document.getElementById('office-email').href;
  result.hidden = false;
  window.location.href = recipient + '?subject=' + subject + '&body=' + body;
});

document.getElementById('submit-enquiry').disabled = false;
