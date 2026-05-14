/* NAV */
let cur = 'screen-profile';

function goTo(id) {
  const prev = document.getElementById(cur);
  const next = document.getElementById(id);
  if (!prev || !next || cur === id) return;

  prev.classList.add('exit-left');
  prev.classList.remove('active');

  // Force the next screen to start off-screen
  next.style.transform = 'translateX(105%)';
  next.classList.add('active');

  // Trigger reflow, then animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      next.style.transform = '';
    });
  });

  setTimeout(() => {
    prev.classList.remove('exit-left');
  }, 460);

  cur = id;
  if (id === 'screen-qr') setTimeout(initQR, 150);
}

function goBack() {
  const prev = document.getElementById(cur);
  const next = document.getElementById('screen-profile');
  if (!prev || !next) return;

  prev.classList.remove('active');
  prev.style.transform = 'translateX(105%)';

  next.classList.remove('exit-left');
  next.classList.add('active');

  setTimeout(() => {
    prev.style.transform = '';
  }, 460);

  cur = 'screen-profile';
}

/* ACCORDION */
function toggleAcc(item) {
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

/* TOAST */
function showToast(msg) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toast-msg');
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

/* SAVE CONTACT — generates and downloads a vCard */
function saveContact() {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN:Sophia Reeves',
    'N:Reeves;Sophia;;;',
    'ORG:NovaTech Systems',
    'TITLE:Customer Service Manager',
    'TEL;TYPE=WORK,VOICE:+33140299999',
    'TEL;TYPE=CELL:+33140293939',
    'EMAIL;TYPE=WORK:sophia.reeves@novatech.com',
    'URL:https://novatechsystems.com',
    'ADR;TYPE=WORK:;;10 Rue de Rivoli;Paris;;75001;France',
    'END:VCARD'
  ].join('\n');

  const blob = new Blob([vcf], { type: 'text/vcard' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sophia-reeves.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Contact saved to your device!');
}

/* COPY LINK */
function copyLink() {
  const url = 'https://novatech.com/team/sophia-reeves';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => showToast('Link copied to clipboard!'));
  } else {
    showToast('Link copied!');
  }
}

/* NATIVE SHARE */
function nativeShare() {
  if (navigator.share) {
    navigator.share({
      title: 'Sophia Reeves — NovaTech',
      url: 'https://novatech.com/team/sophia-reeves'
    }).catch(() => {});
  } else {
    copyLink();
  }
}

/* MAPS */
function openMaps() {
  window.open('https://maps.google.com/?q=10+Rue+de+Rivoli+75001+Paris', '_blank');
}

/* QR CODE */
let qrDone = false;
function initQR() {
  if (qrDone) return;
  const el = document.getElementById('qrcode');
  if (!el) return;
  try {
    new QRCode(el, {
      text: 'https://novatech.com/team/sophia-reeves',
      width: 196,
      height: 196,
      colorDark: '#070A0F',
      colorLight: '#FFFFFF',
      correctLevel: QRCode.CorrectLevel.H
    });
    qrDone = true;
  } catch (e) {
    console.warn('QR generation failed:', e);
  }
}
