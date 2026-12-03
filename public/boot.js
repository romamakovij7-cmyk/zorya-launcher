var r = document.documentElement.style;
r.setProperty('--m-accent', '#84eb96');
r.setProperty('--m-accent-hover', '#a5f5b3');
r.setProperty('--m-accent-soft', 'rgba(132,235,150,.15)');
r.setProperty('--m-accent-fg', '#08130c');
r.setProperty('--m-accent-rgb', '132,235,150');
r.setProperty('--m-accent-base', '#84eb96');
r.setProperty('--m-grad', 'linear-gradient(135deg,#84eb96 0%,#d6ffdc 100%)');
try { localStorage.removeItem('m-accent') } catch (e) {}
