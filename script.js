const eventDate = new Date("2026-12-18T16:00:00+07:00").getTime();
const $ = id => document.getElementById(id);
function updateCountdown(){
  const now = Date.now(), diff = eventDate - now;
  if(diff <= 0){
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    $("timer-note").textContent = "Hari ini kita merayakan terang dan kasih Kristus bersama.";
    return;
  }
  const values = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000)
  };
  Object.entries(values).forEach(([id,value]) => $(id).textContent = String(value).padStart(2,"0"));
}
updateCountdown(); setInterval(updateCountdown,1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click",()=>{
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open"); menuButton.setAttribute("aria-expanded","false");
}));

document.getElementById("rsvp-form").addEventListener("submit",event=>{
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const origin = data.get("origin").trim() || "-";
  const attendance = data.get("attendance");
  const count = data.get("count");
  const message = [
    "Shalom, Panitia Natal SCC 2026!",
    "Saya ingin mengonfirmasi kehadiran untuk Natal SCC 2026.",
    "",
    `Nama: ${name}`,
    `Asal komunitas/institusi: ${origin}`,
    `Konfirmasi: ${attendance}`,
    `Jumlah orang: ${count}`,
    "",
    "Tema: Terang di Tengah Kegelapan"
  ].join("\n");
  const phone = "6281332678946";
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});