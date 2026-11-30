(() => {
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.menu');
  const setMenu = (open) => { toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('open', open); };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); } });
  window.addEventListener('resize', () => { if(window.innerWidth > 900) setMenu(false); });
  if ('IntersectionObserver' in window) {
    const links = [...nav.querySelectorAll('a')];
    const sections = links.map(a => document.querySelector(a.hash)).filter(Boolean);
    const spy = new IntersectionObserver(entries => { entries.forEach(e => { if(e.isIntersecting) { links.forEach(a => a.removeAttribute('aria-current')); const link = links.find(a => a.hash === '#' + e.target.id); if(link) link.setAttribute('aria-current','true'); } }); }, {rootMargin:'-20% 0px -65% 0px'});
    sections.forEach(s => spy.observe(s));
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) {e.target.classList.add('animate-in'); observer.unobserve(e.target);} }), {threshold:0.12});
      document.querySelectorAll('.section-top,.stat').forEach(s=>observer.observe(s));
    }
  }
  const cfg = window.LOGIVOYRA_CONFIG || {};
  const v = cfg.verification || {};
  if (cfg.contact) document.querySelector('#footer-contact').textContent = cfg.contact;
  // All required verification fields must be populated before the UI changes state.
  const required = ['owner','position','statement','date','businessContact','pdf'];
  const safePDF = typeof v.pdf === 'string' && /^(?:https:\/\/[^\s]+\.pdf(?:[?#][^\s]*)?|(?:\.\/)?[a-zA-Z0-9_\- /]+\.pdf)$/i.test(v.pdf);
  if(v.approved === true && required.every(k => typeof v[k] === 'string' && v[k].trim()) && safePDF) {
    const put = (id, val) => document.getElementById(id).textContent = val;
    put('verify-owner',v.owner);put('verify-position',v.position);put('verify-statement',v.statement);put('verify-date',v.date);put('verify-contact',v.businessContact);put('verify-signature',v.signature || 'See official PDF');
    put('statement-label','APPROVED CONFIRMATION STATEMENT');put('doc-status','CONFIRMATION AVAILABLE');put('verification-status','Official confirmation available');put('document-note','Open the approved official confirmation letter (PDF).');
    const btn = document.getElementById('confirmation-link');btn.href = v.pdf;btn.target='_blank';btn.rel='noopener noreferrer';btn.removeAttribute('aria-disabled');btn.removeAttribute('tabindex');
  }
})();
