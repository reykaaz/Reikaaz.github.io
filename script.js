function scrollToForm() {
  document.getElementById('reservasi').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById("formReservasi").addEventListener("submit", function(e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const email = document.getElementById("email").value;
  const telp = document.getElementById("telp").value;
  const kamar = document.getElementById("kamar").value;
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;
  const jumlah = document.getElementById("jumlah").value;

  const hargaMap = {
    "Kamar Standar": 500000,
    "Kamar Deluxe": 750000,
    "Suite": 1200000
  };
  const total = hargaMap[kamar] * parseInt(jumlah);

  document.getElementById("outputInvoice").innerHTML = `
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Telepon:</strong> ${telp}</p>
    <p><strong>Kamar:</strong> ${kamar}</p>
    <p><strong>Jumlah:</strong> ${jumlah}</p>
    <p><strong>Check-in:</strong> ${checkin}</p>
    <p><strong>Check-out:</strong> ${checkout}</p>
    <p><strong>Total Harga:</strong> Rp ${total.toLocaleString("id-ID")}</p>
  `;

  document.getElementById("invoice").scrollIntoView({ behavior: "smooth" });
});