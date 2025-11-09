document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msgEl = document.getElementById('formMsg');

  if(!name || !email || !/.+@.+\..+/.test(email)){
    msgEl.textContent = "กรุณากรอกชื่อและอีเมลให้ถูกต้อง";
    msgEl.style.color = "crimson";
    return;
  }

  // mock submit - replace with fetch() to your endpoint
  msgEl.textContent = "ส่งสำเร็จ! เราจะติดต่อกลับเร็วๆ นี้";
  msgEl.style.color = "green";
  this.reset();
});
