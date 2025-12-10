/* ==========================
   DATA GEJALA
========================== */
const gejala = [
    { id: "G1", nama: "Demam" },
    { id: "G2", nama: "Bersin / Pilek" },
    { id: "G3", nama: "Batuk" },
    { id: "G4", nama: "Muntah" },
    { id: "G5", nama: "Diare" },
    { id: "G6", nama: "Nafsu makan menurun" },
    { id: "G7", nama: "Bulu rontok" },
    { id: "G8", nama: "Luka pada kulit" }
];

/* ==========================
   RULE (FORWARD CHAINING)
========================== */
const rules = [
    {
        kondisi: ["G1", "G2", "G3"],
        penyakit: "Infeksi Saluran Pernapasan"
    },
    {
        kondisi: ["G4", "G5", "G6"],
        penyakit: "Gangguan Saluran Pencernaan"
    },
    {
        kondisi: ["G7", "G8"],
        penyakit: "Penyakit Kulit"
    }
];

/* ==========================
   TAMPILKAN GEJALA
========================== */
const daftarGejala = document.getElementById("daftarGejala");

gejala.forEach(g => {
    daftarGejala.innerHTML += `
        <label>
            <input type="checkbox" value="${g.id}" onchange="diagnosa()">
            ${g.nama}
        </label>
    `;
});

/* ==========================
   PROSES DIAGNOSA OTOMATIS
========================== */
function diagnosa() {
    const checked = document.querySelectorAll("input[type=checkbox]:checked");
    const fakta = Array.from(checked).map(c => c.value);

    let hasil = [];

    rules.forEach(rule => {
        const terpenuhi = rule.kondisi.every(k => fakta.includes(k));
        if (terpenuhi) {
            hasil.push(rule.penyakit);
        }
    });

    tampilkanHasil(hasil, fakta.length);
}

/* ==========================
   TAMPILKAN HASIL
========================== */
function tampilkanHasil(data, jumlahGejala) {
    const hasilDiv = document.getElementById("hasil");

    if (jumlahGejala === 0) {
        hasilDiv.innerHTML =
            "Silakan pilih gejala untuk melihat hasil diagnosa.";
        return;
    }

    if (data.length === 0) {
        hasilDiv.innerHTML =
            "❌ Belum ada penyakit yang cocok dengan gejala yang dipilih.";
        return;
    }

    let html = "";
    data.forEach(p => {
        html += `<div class="penyakit">✅ ${p}</div>`;
    });

    hasilDiv.innerHTML = html;
}

/* ==========================
   RESET FORM
========================== */
function resetForm() {
    document.querySelectorAll("input[type=checkbox]")
        .forEach(cb => cb.checked = false);

    document.getElementById("hasil").innerHTML =
        "Silakan pilih gejala untuk melihat hasil diagnosa.";
}
