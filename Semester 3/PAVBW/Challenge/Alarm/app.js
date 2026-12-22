const liveJam = document.getElementById("liveJam");
const liveTanggal = document.getElementById("liveTanggal");
const formAlarm = document.getElementById("formAlarm");
const iJam = document.getElementById("iJam");
const iNama = document.getElementById("iNama");
const tbody = document.querySelector("#daftarAlarm tbody");
const pomodoroTampil = document.getElementById("pomodoroTampil");
const iPomodoro = document.getElementById("iPomodoro");
const pomodoroToggle = document.getElementById("pomodoroToggle");
const pomodoroReset = document.getElementById("pomodoroReset");
const alarms = [];
let audioContext;
let pomodoroDurasi = 25 * 60;
let pomodoroSisa = pomodoroDurasi;
let pomodoroTarget = 0;
let pomodoroTimer = null;

function siapkanAudio() {
	audioContext ??= new AudioContext();
	if (audioContext.state === "suspended") audioContext.resume();
}

function bunyikanBeep() {
	if (!audioContext) return;

	const mulai = audioContext.currentTime;
	for (let i = 0; i < 12; i++) {
		const osc = audioContext.createOscillator();
		const gain = audioContext.createGain();
		const waktu = mulai + i * 0.35;
		osc.frequency.value = 880;
		gain.gain.setValueAtTime(0, waktu);
		gain.gain.linearRampToValueAtTime(0.25, waktu + 0.02);
		gain.gain.linearRampToValueAtTime(0, waktu + 0.3);
		osc.connect(gain).connect(audioContext.destination);
		osc.start(waktu);
		osc.stop(waktu + 0.3);
	}
}

function bunyikanAlarm(alarm) {
	bunyikanBeep();
	alert(`WOI BANGUN!\n\nAlarm: ${alarm.nama}\nJam ${alarm.jam}`);
}

function cekAlarm(sekarang, jamSekarang) {
	const kunci = `${sekarang.toDateString()} ${jamSekarang}`;
	for (const alarm of alarms) {
		if (alarm.jam === jamSekarang && alarm.terakhir !== kunci) {
			alarm.terakhir = kunci;
			bunyikanAlarm(alarm);
		}
	}
}

function perbaruiWaktu() {
	const sekarang = new Date();
	const jam = [sekarang.getHours(), sekarang.getMinutes(), sekarang.getSeconds()]
		.map((angka) => String(angka).padStart(2, "0"))
		.join(":");

	liveJam.textContent = jam;
	liveTanggal.textContent = sekarang.toLocaleDateString("id-ID", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
	});
	cekAlarm(sekarang, jam.slice(0, 5));
}

formAlarm.addEventListener("submit", (e) => {
	e.preventDefault();

	const nama = iNama.value.trim();
	if (!iJam.value || !nama) return;

	siapkanAudio();

	const alarm = { jam: iJam.value, nama, terakhir: "" };
	alarms.push(alarm);

	tbody.querySelector(".kosong")?.remove();

	const baris = tbody.insertRow();
	baris.insertCell().textContent = tbody.rows.length;
	baris.insertCell().textContent = alarm.jam;
	baris.insertCell().textContent = alarm.nama;

	formAlarm.reset();
	iJam.focus();
	perbaruiWaktu();
});

function formatDurasi(detik) {
	return `${String(Math.floor(detik / 60)).padStart(2, "0")}:${String(detik % 60).padStart(2, "0")}`;
}

function tampilkanPomodoro() {
	pomodoroTampil.textContent = formatDurasi(pomodoroSisa);
}

function hentikanPomodoro() {
	clearInterval(pomodoroTimer);
	pomodoroTimer = null;
	iPomodoro.disabled = false;
}

function resetPomodoro() {
	hentikanPomodoro();

	const angka = Math.round(Number(iPomodoro.value));
	const menit = angka > 0 ? Math.min(180, angka) : 25;
	iPomodoro.value = menit;

	pomodoroDurasi = menit * 60;
	pomodoroSisa = pomodoroDurasi;
	pomodoroToggle.textContent = "Mulai";
	tampilkanPomodoro();
}

iPomodoro.addEventListener("change", resetPomodoro);
pomodoroReset.addEventListener("click", resetPomodoro);

pomodoroToggle.addEventListener("click", () => {
	if (pomodoroTimer) {
		pomodoroSisa = Math.max(0, Math.ceil((pomodoroTarget - Date.now()) / 1000));
		hentikanPomodoro();
		pomodoroToggle.textContent = "Lanjut";
		tampilkanPomodoro();
		return;
	}

	siapkanAudio();
	iPomodoro.disabled = true;
	pomodoroToggle.textContent = "Jeda";
	pomodoroTarget = Date.now() + pomodoroSisa * 1000;

	pomodoroTimer = setInterval(() => {
		pomodoroSisa = Math.max(0, Math.ceil((pomodoroTarget - Date.now()) / 1000));
		tampilkanPomodoro();

		if (pomodoroSisa === 0) {
			hentikanPomodoro();
			pomodoroToggle.textContent = "Mulai";
			bunyikanBeep();
			alert("Sesi pomodoro selesai!");
			pomodoroSisa = pomodoroDurasi;
			tampilkanPomodoro();
		}
	}, 250);
});

tampilkanPomodoro();
perbaruiWaktu();
setInterval(perbaruiWaktu, 1000);
