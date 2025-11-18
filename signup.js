const KEYS = { usersPending: 'usersPending', usersApproved: 'usersApproved', accessCodes: 'accessCodes' };

const roleSelect = document.getElementById('role');
const regNoWrapper = document.getElementById('regNoWrapper');
const regNoField = document.getElementById('regNo');
const feedback = document.getElementById('signupFeedback');

roleSelect.addEventListener('change', () => {
  if (roleSelect.value === 'student') {
    regNoWrapper.classList.remove('hidden');
    regNoField.required = true;
  } else {
    regNoWrapper.classList.add('hidden');
    regNoField.required = false;
    regNoField.value = '';
  }
});

document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const role = roleSelect.value;
  const regNo = regNoField.value.trim();
  const accessCode = document.getElementById('accessCode').value.trim();
  const bio = document.getElementById('bio').value.trim();

  if (!name || !email || !role) return showFeedback('Please fill all required fields.');
  if (role === 'student' && !regNo) return showFeedback('Registration number is required for students.');

  // Optional access code gate
  const codes = JSON.parse(localStorage.getItem(KEYS.accessCodes)) || { lecturer: 'LECT123', principal: 'DVC999' };
  if ((role === 'lecturer' || role === 'principal') && accessCode && accessCode !== codes[role]) {
    return showFeedback('Invalid access code for the selected role.');
  }

  if (role === 'principal') {
    const approved = JSON.parse(localStorage.getItem(KEYS.usersApproved)) || [];
    approved.push({ id: genId(), name, email, role, regNo: null, bio, status: 'approved', createdAt: Date.now() });
    localStorage.setItem(KEYS.usersApproved, JSON.stringify(approved));
    return showFeedback('Principal/DVC created. Use Login to access DVC.');
  }

  const pending = JSON.parse(localStorage.getItem(KEYS.usersPending)) || [];
  const newUser = { id: genId(), name, email, role, regNo: role==='student'?regNo:null, bio, status: null, createdAt: Date.now() };
  pending.push(newUser);
  localStorage.setItem(KEYS.usersPending, JSON.stringify(pending));

  showFeedback('Signup submitted. DVC will review it in Approvals.');
  e.target.reset();
  regNoWrapper.classList.add('hidden');
});

function showFeedback(msg) {
  feedback.textContent = msg;
  feedback.classList.remove('hidden');
}
function genId() { return 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36); }
