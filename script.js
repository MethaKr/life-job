const API_URL = 'https://script.google.com/macros/s/AKfycbzTpM69TCB0xX_sCZT8m0Rsr0n_YE5K1HTVMzQFBOrIBzq0cijDdISN9AzHpKu2zhxP4g/exec';

const form = document.getElementById('form');
const send = document.getElementById('send');
const msg = document.getElementById('msg');
const service = form.elements.service;
const other = form.elements.other;
const otherBox = document.getElementById('otherBox');

function toggleOther() {
  const show = service.value === 'อื่น ๆ';
  otherBox.hidden = !show;
  other.disabled = !show;
  other.required = show;
}
service.addEventListener('change', toggleOther);
form.addEventListener('reset', () => setTimeout(toggleOther));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (data.other) data.service += ': ' + data.other;
  send.disabled = true;
  msg.textContent = 'กำลังส่ง...';
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!result.ok) throw new Error();
    form.reset();
    msg.textContent = 'ส่งข้อความแล้ว ขอบคุณครับ';
  } catch (err) {
    msg.textContent = 'ส่งไม่สำเร็จ กรุณาลองอีกครั้ง';
  }
  send.disabled = false;
});
