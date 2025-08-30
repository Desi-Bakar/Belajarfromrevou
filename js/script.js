// Greeting user
document.getElementById("username").textContent = userName || "Guest";

// Form handling
document.getElementById("messageForm").addEventListener("submit", function(e){
e.preventDefault();

  // Ambil data
const nama = document.getElementById("nama").value;
const tanggal = document.getElementById("tanggal").value;
const gender = document.querySelector("input[name='gender']:checked").value;
const pesan = document.getElementById("pesan").value;

  // Tampilkan di output box
document.getElementById("output").innerHTML = `
<p><strong>Current Time:</strong> ${new Date().toLocaleString()}</p>
<p><strong>Nama:</strong> ${nama}</p>
<p><strong>Tanggal Lahir:</strong> ${tanggal}</p>
<p><strong>Jenis Kelamin:</strong> ${gender}</p>
<p><strong>Pesan:</strong> ${pesan}</p>
`;

  // Reset form
document.getElementById("messageForm").reset();
});




