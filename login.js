const KEYS = { usersApproved: 'usersApproved', accessCodes: 'accessCodes' };
const roleSel = document.getElementById('loginRole');
const regWrap = document.getElementById('loginRegWrapper');
const regField = document.getElementById('loginRegNo');
const feedback = document.getElementById('loginFeedback');

roleSel.addEventListener('change', () => {
  if (roleSel.value === 'student') {
    regWrap.classList.remove('hidden');
    regField.required = true;
  } else {
    regWrap.classList.add('hidden');
    regField.required = false;
    regField.value = '';
  }
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('loginName').value.trim();
  const role = roleSel.value;
  const regNo = regField.value.trim();
  const accessCode = document.getElementById('loginAccessCode').value.trim();
  const remember = document.getElementById('rememberMe').checked;

  if (!name || !role) return showMsg('Please fill all required fields.');

  const approved = JSON.parse(localStorage.getItem(KEYS.usersApproved)) || [];

  // Optional access code gate for roles (if provided)
  const codes = JSON.parse(localStorage.getItem('accessCodes')) || { lecturer: 'LECT123', principal: 'DVC999' };
  if ((role === 'lecturer' || role === 'principal') && accessCode && accessCode !== codes[role]) {
    return showMsg('Invalid access code.');
  }

  if (role === 'principal') {
    let dvc = approved.find(u => u.role === 'principal' && u.name.toLowerCase() === name.toLowerCase());
    if (!dvc) {
      dvc = { id: genId(), name, email: '', role, regNo: null, status: 'approved', createdAt: Date.now() };
      approved.push(dvc);
      localStorage.setItem(KEYS.usersApproved, JSON.stringify(approved));
    }
    localStorage.setItem('currentUser', JSON.stringify(dvc));
    if (remember) localStorage.setItem('rememberUser', JSON.stringify(dvc));
    window.location.href = 'dvc.html';
    return;
  }

  if (role === 'student') {
    if (!regNo) return showMsg('Registration number is required for students.');
    const match = approved.find(u =>
      u.role === 'student' &&
      u.name.toLowerCase() === name.toLowerCase() &&
      (u.regNo || '').toLowerCase() === regNo.toLowerCase()
    );
    if (!match) return showMsg('No approved student found. Please wait for DVC approval.');
    localStorage.setItem('currentUser', JSON.stringify(match));
    if (remember) localStorage.setItem('rememberUser', JSON.stringify(match));
    window.location.href = 'student.html';
    return;
  }

  if (role === 'lecturer') {
    const match = approved.find(u =>
      u.role === 'lecturer' &&
      u.name.toLowerCase() === name.toLowerCase()
    );
    if (!match) return showMsg('No approved lecturer found. Please wait for DVC approval.');
    localStorage.setItem('currentUser', JSON.stringify(match));
    if (remember) localStorage.setItem('rememberUser', JSON.stringify(match));
    window.location.href = 'lecturer.html';
  }
});

function showMsg(msg) {
  feedback.textContent = msg;
  feedback.classList.remove('hidden');
}
function genId() { return 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36); }
