const form = document.getElementById("bmi-form");
const resultCard = document.getElementById("result-card");
const placeholder = document.getElementById("result-placeholder");
const resultContent = document.getElementById("result-content");
const fields = {
  nama: document.getElementById("nama"),
  usia: document.getElementById("usia"),
  berat: document.getElementById("berat"),
  tinggi: document.getElementById("tinggi")
};
const genderInputs = document.querySelectorAll('input[name="gender"]');
const resultElements = {
  user: document.getElementById("result-user"),
  value: document.getElementById("bmi-value"),
  category: document.getElementById("bmi-category"),
  summary: document.getElementById("bmi-summary"),
  idealWeight: document.getElementById("ideal-weight"),
  tip: document.getElementById("bmi-tip"),
  marker: document.getElementById("gauge-marker")
};
const fieldOrder = ["nama", "gender", "usia", "berat", "tinggi"];

// Mengubah angka menjadi format desimal Indonesia, misalnya 22.5 menjadi "22,5".
function formatDecimal(value) {
  return value.toFixed(1).replace(".", ",");
}

// Membaca input angka. Hasil null berarti kosong atau bukan angka yang valid.
function readNumber(input) {
  const rawValue = input.value.trim();

  if (rawValue === "") {
    return { isEmpty: true, value: null };
  }

  const numberValue = Number(rawValue);
  return {
    isEmpty: false,
    value: Number.isFinite(numberValue) ? numberValue : null
  };
}

// Menampilkan atau menghapus pesan error pada satu kolom.
function setFieldError(fieldName, message) {
  const errorElement = document.getElementById(fieldName + "-error");

  if (!errorElement) {
    return;
  }

  errorElement.textContent = message;

  const fieldContainer = errorElement.closest(".field");
  if (fieldContainer) {
    fieldContainer.classList.toggle("has-error", message !== "");
  }

  if (fieldName === "gender") {
    genderInputs.forEach(function (input) {
      input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
    });
  } else if (fields[fieldName]) {
    fields[fieldName].setAttribute("aria-invalid", message !== "" ? "true" : "false");
  }
}

// Memeriksa seluruh input dan mengembalikan daftar error beserta nilainya.
function validateForm() {
  const errors = {};
  const nama = fields.nama.value.trim();
  const genderChecked = document.querySelector('input[name="gender"]:checked');
  const usiaInput = readNumber(fields.usia);
  const beratInput = readNumber(fields.berat);
  const tinggiInput = readNumber(fields.tinggi);

  if (nama === "") {
    errors.nama = "Nama lengkap wajib diisi.";
  } else if (nama.length < 2) {
    errors.nama = "Nama lengkap minimal 2 karakter.";
  } else if (nama.length > 50) {
    errors.nama = "Nama lengkap maksimal 50 karakter.";
  } else if (!/^[A-Za-zÀ-ÿ.'\s-]+$/.test(nama)) {
    errors.nama = "Nama hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.";
  }

  if (!genderChecked) {
    errors.gender = "Jenis kelamin wajib dipilih.";
  }

  if (usiaInput.isEmpty) {
    errors.usia = "Usia wajib diisi.";
  } else if (usiaInput.value === null || !Number.isInteger(usiaInput.value)) {
    errors.usia = "Usia harus berupa angka bulat yang valid.";
  } else if (usiaInput.value < 10 || usiaInput.value > 120) {
    errors.usia = "Usia harus berada di antara 10 sampai 120 tahun.";
  }

  if (beratInput.isEmpty) {
    errors.berat = "Berat badan wajib diisi.";
  } else if (beratInput.value === null) {
    errors.berat = "Berat badan harus berupa angka yang valid.";
  } else if (beratInput.value < 20 || beratInput.value > 300) {
    errors.berat = "Berat badan harus berada di antara 20 sampai 300 kg.";
  }

  if (tinggiInput.isEmpty) {
    errors.tinggi = "Tinggi badan wajib diisi.";
  } else if (tinggiInput.value === null) {
    errors.tinggi = "Tinggi badan harus berupa angka yang valid.";
  } else if (tinggiInput.value < 100 || tinggiInput.value > 250) {
    errors.tinggi = "Tinggi badan harus berada di antara 100 sampai 250 cm.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors: errors,
    values: {
      nama: nama,
      gender: genderChecked ? genderChecked.value : "",
      usia: usiaInput.value,
      berat: beratInput.value,
      tinggi: tinggiInput.value
    }
  };
}

// Menghitung BMI: berat (kg) dibagi kuadrat tinggi badan (m).
function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const rawBmi = weightKg / (heightM * heightM);
  return Number(rawBmi.toFixed(1));
}

// Menentukan kategori BMI beserta penjelasan dan tipsnya.
function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return {
      key: "under",
      label: "Berat Badan Kurang",
      summary: "BMI Anda berada di bawah rentang sehat. Berat badan perlu ditingkatkan secara bertahap dengan asupan yang bergizi.",
      tip: "Tambahkan protein, karbohidrat kompleks, dan lemak sehat ke menu harian. Konsultasikan dengan ahli gizi bila berat badan sulit naik."
    };
  }

  if (bmi < 25) {
    return {
      key: "normal",
      label: "Berat Badan Normal",
      summary: "BMI Anda berada di rentang sehat. Pertahankan keseimbangan antara pola makan dan aktivitas fisik.",
      tip: "Lanjutkan pola makan bergizi seimbang, rutin berolahraga minimal 150 menit per minggu, dan cukupi istirahat."
    };
  }

  if (bmi < 30) {
    return {
      key: "overweight",
      label: "Berat Badan Berlebih",
      summary: "BMI Anda berada di atas rentang sehat. Mengurangi berat badan sedikit saja sudah memberi manfaat besar bagi kesehatan.",
      tip: "Batasi gula dan gorengan, perbanyak sayur serta protein tanpa lemak, dan tingkatkan aktivitas fisik secara bertahap."
    };
  }

  return {
    key: "obese",
    label: "Obesitas",
    summary: "BMI Anda masuk kategori obesitas. Kondisi ini meningkatkan risiko masalah kesehatan, sehingga perlu penanganan yang tepat.",
    tip: "Konsultasikan dengan dokter atau ahli gizi untuk menyusun program penurunan berat badan yang aman dan berkelanjutan."
  };
}

// Menampilkan hasil perhitungan ke panel hasil.
function renderResult(values, bmi, category) {
  const heightM = values.tinggi / 100;
  const idealMin = 18.5 * heightM * heightM;
  const idealMax = 24.9 * heightM * heightM;

  resultElements.user.textContent = values.nama + " · " + values.gender + " · " + values.usia + " tahun";
  resultElements.value.textContent = formatDecimal(bmi);
  resultElements.category.textContent = category.label;
  resultElements.category.className = "category-badge category-" + category.key;
  resultElements.summary.textContent = category.summary;
  resultElements.idealWeight.textContent = formatDecimal(idealMin) + " – " + formatDecimal(idealMax) + " kg";
  resultElements.tip.textContent = category.tip;

  const clampedBmi = Math.min(Math.max(bmi, 15), 40);
  const markerPosition = ((clampedBmi - 15) / 25) * 100;
  resultElements.marker.style.left = markerPosition + "%";

  placeholder.hidden = true;
  resultContent.hidden = false;
}

// Memindahkan fokus ke kolom pertama yang masih memiliki error.
function focusInvalidField(errors) {
  for (let i = 0; i < fieldOrder.length; i++) {
    const fieldName = fieldOrder[i];

    if (!errors[fieldName]) {
      continue;
    }

    if (fieldName === "gender") {
      genderInputs[0].focus();
    } else {
      fields[fieldName].focus();
    }
    return;
  }
}

// Event saat tombol "Hitung BMI" ditekan.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const validation = validateForm();

  fieldOrder.forEach(function (fieldName) {
    setFieldError(fieldName, validation.errors[fieldName] || "");
  });

  if (!validation.valid) {
    const errorMessages = fieldOrder
      .filter(function (fieldName) {
        return Boolean(validation.errors[fieldName]);
      })
      .map(function (fieldName) {
        return "- " + validation.errors[fieldName];
      });

    window.alert("Perhatian! Data belum lengkap atau tidak sesuai.\n\n" + errorMessages.join("\n"));
    focusInvalidField(validation.errors);
    return;
  }

  const values = validation.values;
  const bmi = calculateBmi(values.berat, values.tinggi);
  const category = getBmiCategory(bmi);

  renderResult(values, bmi, category);

  window.alert(
    "Perhitungan BMI berhasil!\n\n" +
      "Nama: " + values.nama + "\n" +
      "BMI: " + formatDecimal(bmi) + " kg/m²\n" +
      "Kategori: " + category.label + "\n\n" +
      "Rincian hasil dan tips sudah ditampilkan di panel hasil."
  );

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  resultCard.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
});

// Menghapus pesan error kolom saat pengguna mulai memperbaiki isiannya.
Object.keys(fields).forEach(function (fieldName) {
  fields[fieldName].addEventListener("input", function () {
    setFieldError(fieldName, "");
  });
});

genderInputs.forEach(function (input) {
  input.addEventListener("change", function () {
    setFieldError("gender", "");
  });
});

// Mengembalikan panel hasil ke tampilan awal saat tombol "Reset" ditekan.
form.addEventListener("reset", function () {
  fieldOrder.forEach(function (fieldName) {
    setFieldError(fieldName, "");
  });

  placeholder.hidden = false;
  resultContent.hidden = true;
  resultElements.marker.style.left = "0%";
});
