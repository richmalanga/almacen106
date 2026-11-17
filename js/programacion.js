/* ====== Programación ====== */
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
// Una fila por hora (09:00 a 15:00), una columna por día. Cambia los nombres por tus programas.
const PROGRAMAS = [
  []
];
const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: CONFIG.tz, weekday: 'short', hour: 'numeric', hour12: false })
  .formatToParts(new Date()).map(x => [x.type, x.value]));
const hoy = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(p.weekday), ahora = (+p.hour % 24) - 9;

let t = '<thead><tr><th>Hora</th>' + DIAS.map((d, i) => `<th${i === hoy ? ' class="today"' : ''}>${d}</th>`).join('') + '</tr></thead><tbody>';
PROGRAMAS.forEach((fila, i) => {
  t += `<tr><td>${String(i + 9).padStart(2, '0')}:00</td>` +
    fila.map((s, j) => `<td${i === ahora && j === hoy ? ' class="now"' : ''}>${s}</td>`).join('') + '</tr>';
});
$('#tabla').innerHTML = t + '</tbody>';
