// ke halaman gejala sambil simpan data
function lanjutGejala() {
  localStorage.setItem("nama", document.getElementById("nama").value);
  localStorage.setItem("umur", document.getElementById("umur").value);
  localStorage.setItem("alamat", document.getElementById("alamat").value);

  window.location = "gejala.html";
}

// proses diagnosa
function prosesDiagnosa() {
  const gejala = Array.from(document.querySelectorAll("input[type=checkbox]:checked"))
                      .map(cb => cb.value);

  localStorage.setItem("gejala", JSON.stringify(gejala));

  let hasil = "";

  if (gejala.includes("demam tinggi") && gejala.includes("menggigil") && gejala.includes("sakit kepala")) {
    hasil = "Kemungkinan Demam Berdarah (DBD)";
  } 
  else if (gejala.includes("demam tinggi") && gejala.includes("batuk") && gejala.includes("pilek")) {
    hasil = "Kemungkinan Flu / Infeksi Virus";
  } 
  else if (gejala.includes("demam tinggi") && gejala.includes("mual") && gejala.includes("nyeri otot")) {
    hasil = "Kemungkinan Tifus";
  } 
  else {
    hasil = "Tidak spesifik, perlu pemeriksaan dokter";
  }

  localStorage.setItem("hasil", hasil);

  window.location = "hasil.html";
}

// tampilkan hasil
function tampilkanHasil() {
  const nama = localStorage.getItem("nama");
  const umur = localStorage.getItem("umur");
  const alamat = localStorage.getItem("alamat");
  const gejala = JSON.parse(localStorage.getItem("gejala"));
  const hasil = localStorage.getItem("hasil");

  document.getElementById("hasilContainer").innerHTML += `
    <p><b>Nama:</b> ${nama}</p>
    <p><b>Umur:</b> ${umur}</p>
    <p><b>Alamat:</b> ${alamat}</p>
    <p><b>Gejala:</b> ${gejala.join(", ")}</p>
    <p><b>Diagnosa:</b> ${hasil}</p>

    <button onclick="window.location='index.html'">Ulangi</button>
  `;
}
