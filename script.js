const searchBtn = document.getElementById('searchBtn');
const resultsNote = document.getElementById('resultsNote');
const cards = [...document.querySelectorAll('.listing-card')];

searchBtn.addEventListener('click', () => {
  const location = document.getElementById('locationInput').value.trim();
  const budget = document.getElementById('budgetSelect').value;
  let maxRent = Infinity;
  if (budget === 'Below ₹15,000') maxRent = 15000;
  if (budget === '₹15,000 – ₹25,000') maxRent = 25000;
  if (budget === '₹25,000 – ₹40,000') maxRent = 40000;
  let visible = 0;
  cards.forEach(card => {
    const show = Number(card.dataset.rent) <= maxRent;
    card.hidden = !show;
    if (show) visible++;
  });
  resultsNote.textContent = `${visible} sample home${visible === 1 ? '' : 's'} shown for ${location || 'your selected location'}. These listings are illustrative.`;
  document.getElementById('listings').scrollIntoView({behavior:'smooth'});
});

document.querySelectorAll('.save-btn').forEach(button => {
  button.addEventListener('click', () => {
    const saved = button.classList.toggle('saved');
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-label', saved ? 'Remove saved property' : 'Save property');
  });
});

const modal = document.getElementById('propertyModal');
const modalTitle = document.getElementById('modalTitle');
document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    modalTitle.textContent = button.dataset.property;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
  });
});
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
document.getElementById('closeModal').addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal();});
document.getElementById('modalContact').addEventListener('click',()=>{
  closeModal();
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
});

document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  document.getElementById('formMessage').textContent='Thanks! This demo form is working locally; no message was sent to a server.';
  event.target.reset();
});
document.getElementById('loginBtn').addEventListener('click',()=>alert('Login is a visual demo feature and is not connected to an account system.'));
document.getElementById('menuBtn').addEventListener('click',()=>alert('Use the page sections: Discover, Find a home, and How it works.'));
