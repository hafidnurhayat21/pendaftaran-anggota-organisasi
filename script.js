document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formPendaftaran");
    const alertBox = document.getElementById("alertBox");
    const registrantSection = document.getElementById("daftarPendaftarSection");
    const registrantList = document.getElementById("listPendaftar");
    const jumlahPendaftarEl = document.getElementById("jumlahPendaftar");
    const tahunEl = document.getElementById("tahunSekarang");

    if (tahunEl) {
    tahunEl.textContent = new Date().getFullYear();
    }

    const fields = {
    nama: {
        input: document.getElementById("namaLengkap"),
        error: document.getElementById("errNama"),
    },
    nim: {
        input: document.getElementById("nim"),
        error: document.getElementById("errNim"),
    },
    email: {
        input: document.getElementById("email"),
        error: document.getElementById("errEmail"),
    },
    prodi: {
        input: document.getElementById("programStudi"),
        error: document.getElementById("errProdi"),
    },
    alasan: {
        input: document.getElementById("alasanBergabung"),
        error: document.getElementById("errAlasan"),
    },
    };

    const pendaftar = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nimRegex = /^[0-9]{6,18}$/;

    function setFieldError(fieldObj, message) {
    fieldObj.error.textContent = message;
    if (message) {
        fieldObj.input.classList.add("input-error");
    } else {
        fieldObj.input.classList.remove("input-error");
    }
    }

    function showAlert(type, message) {
    alertBox.className = `alert alert-${type}`;
    alertBox.textContent = message;
    }

    function validateForm() {
    let isValid = true;

    const namaVal = fields.nama.input.value.trim();
    const nimVal = fields.nim.input.value.trim();
    const emailVal = fields.email.input.value.trim();
    const prodiVal = fields.prodi.input.value.trim();
    const alasanVal = fields.alasan.input.value.trim();

    if (!namaVal) {
        setFieldError(fields.nama, "Nama lengkap wajib diisi.");
        isValid = false;
    } else if (namaVal.length < 3) {
        setFieldError(fields.nama, "Nama lengkap minimal 3 karakter.");
        isValid = false;
    } else {
        setFieldError(fields.nama, "");
    }

    if (!nimVal) {
        setFieldError(fields.nim, "NIM wajib diisi.");
        isValid = false;
    } else if (!nimRegex.test(nimVal)) {
        setFieldError(fields.nim, "NIM harus berupa angka (6–18 digit).");
        isValid = false;
    } else {
        setFieldError(fields.nim, "");
    }

    if (!emailVal) {
        setFieldError(fields.email, "Email wajib diisi.");
        isValid = false;
    } else if (!emailRegex.test(emailVal)) {
        setFieldError(
        fields.email,
        "Format email tidak valid (contoh: nama@domain.ac.id).",
        );
        isValid = false;
    } else {
        setFieldError(fields.email, "");
    }

    if (!prodiVal) {
        setFieldError(fields.prodi, "Silakan pilih program studi.");
        isValid = false;
    } else {
        setFieldError(fields.prodi, "");
    }

    if (!alasanVal) {
        setFieldError(fields.alasan, "Alasan bergabung wajib diisi.");
        isValid = false;
    } else if (alasanVal.length < 15) {
        setFieldError(fields.alasan, "Alasan bergabung minimal 15 karakter.");
        isValid = false;
    } else {
        setFieldError(fields.alasan, "");
    }

    return isValid;
    }

    Object.values(fields).forEach((fieldObj) => {
    const eventName = fieldObj.input.tagName === "SELECT" ? "change" : "input";
    fieldObj.input.addEventListener(eventName, () => {
        if (fieldObj.error.textContent) {
        validateForm();
        }
    });
    });

    function renderPendaftar(data) {
    registrantSection.classList.remove("hidden");
    jumlahPendaftarEl.textContent = pendaftar.length;

    const li = document.createElement("li");
    li.className = "registrant-item";

    const titleStrong = document.createElement("strong");
    titleStrong.textContent = `${data.nama} (${data.nim})`;

    const metaDiv = document.createElement("div");
    metaDiv.textContent = `${data.prodi} • ${data.email}`;

    const reasonP = document.createElement("p");
    reasonP.textContent = `Alasan: ${data.alasan}`;

    li.append(titleStrong, metaDiv, reasonP);
    registrantList.prepend(li);
    }

    form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validateForm()) {
        showAlert(
        "error",
        "Pendaftaran gagal dikirim. Periksa kembali kolom yang ditandai merah.",
        );
        return;
    }

    const newEntry = {
        nama: fields.nama.input.value.trim(),
        nim: fields.nim.input.value.trim(),
        email: fields.email.input.value.trim(),
        prodi: fields.prodi.input.value.trim(),
        alasan: fields.alasan.input.value.trim(),
    };

    pendaftar.push(newEntry);
    renderPendaftar(newEntry);
    showAlert(
        "success",
        `Pendaftaran berhasil! Terima kasih, ${newEntry.nama} (${newEntry.nim}) telah terdaftar sebagai calon anggota.`,
    );

    form.reset();
    Object.values(fields).forEach((f) => setFieldError(f, ""));
    });
});
