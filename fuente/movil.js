// ===== Móvil: se detecta por la pantalla táctil y todo pesa menos =====
const MOV=typeof matchMedia!=='undefined'&&matchMedia('(pointer:coarse)').matches;if(MOV)document.documentElement.classList.add('mov');
