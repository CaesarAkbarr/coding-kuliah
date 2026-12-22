const liveJam = document.getElementById("liveJam");
const liveTanggal = document.getElementById("liveTanggal");
const formAlarm = document.getElementById("formAlarm");
const iJam = document.getElementById("iJam");
const iNama = document.getElementById("iNama");
const tbody = document.querySelector("#daftarAlarm tbody");
const alarms = [];
let audioContext;

function bunyikanAlarm(alarm) {
	if (audioContext) {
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

	audioContext ??= new AudioContext();
	if (audioContext.state === "suspended") audioContext.resume();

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

perbaruiWaktu();
setInterval(perbaruiWaktu, 1000);
