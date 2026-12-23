// Harga per m2 contoh demo (placeholder, kisaran pasar Depok)
var HARGA_M2 = {
  'Paket Standar': 3900000, 'Paket Medium': 4800000, 'Paket Eksklusif': 5500000,
  'Renovasi Total': 3000000, 'Tambah Lantai': 4500000, 'Bangun Rumah Baru': 3900000,
  'Renovasi Dapur & Kamar Mandi': 0, 'Atap & Plafon': 0, 'Interior': 0
};
function rupiah(n) { return 'Rp' + n.toLocaleString('id-ID'); }
function hitungEstimasi() {
  var layanan = document.getElementById('f-layanan').value;
  var luas = parseInt(document.getElementById('f-pax').value, 10) || 0;
  var harga = HARGA_M2[layanan] || 0;
  var el = document.getElementById('estimasi-hasil');
  if (!harga) { el.textContent = 'Estimasi: perlu survei — chat kami untuk RAB gratis'; return 0; }
  var total = harga * luas;
  el.textContent = 'Estimasi: ' + rupiah(total) + '* (' + luas + ' m² × ' + rupiah(harga) + ')';
  return total;
}
document.getElementById('f-layanan').addEventListener('change', hitungEstimasi);
document.getElementById('f-pax').addEventListener('input', hitungEstimasi);
hitungEstimasi();

document.querySelectorAll('[data-layanan]').forEach(function (card) {
  card.addEventListener('click', function () {
    document.getElementById('f-layanan').value = card.getAttribute('data-layanan');
    hitungEstimasi();
    document.getElementById('estimasi').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { document.getElementById('f-nama').focus({ preventScroll: true }); }, 600);
  });
});

document.getElementById('booking-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = document.getElementById('f-nama').value.trim();
  var layanan = document.getElementById('f-layanan').value;
  var luas = document.getElementById('f-pax').value;
  var tanggal = document.getElementById('f-tanggal').value;
  var tgl = tanggal
    ? new Date(tanggal + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : '-';
  var total = hitungEstimasi();
  var pesan = 'Halo Brighter Living, saya ' + nama + ' mau konsultasi ' + layanan +
              ' untuk luas bangunan ' + luas + ' m2, rencana survei ' + tgl + '.' +
              (total ? ' Estimasi di website ' + rupiah(total) + '.' : '') +
              ' Mohon info RAB gratisnya, terima kasih.';
  window.open('https://wa.me/62818801794?text=' + encodeURIComponent(pesan), '_blank');
});

var tglInput = document.getElementById('f-tanggal');
tglInput.min = new Date().toISOString().split('T')[0];

var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
