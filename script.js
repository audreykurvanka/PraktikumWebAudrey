const travelForm = document.getElementById("travelForm");
const status = document.getElementById("statusMessage");

travelForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const passenger = document.getElementById("passenger").value.trim();

  if (from === "" || to === "" || passenger === "") {
    status.textContent = "Semua kolom harus diisi!";
    status.style.color = "red";
    return;
  }

  status.textContent = `Perjalanan dari ${from} ke ${to} untuk ${passenger} sedang diproses...`;
  status.style.color = "#4CAF50";

  alert(`Pendaftaran berhasil!\nRute: ${from} → ${to}\nPenumpang: ${passenger}`);
});
