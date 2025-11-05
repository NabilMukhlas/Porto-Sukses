// Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Ganti dengan endpoint Formspree kamu jika ingin mengirim langsung ke email
const FORM_ENDPOINT = ""; // contoh: "https://formspree.io/f/abcxyz"

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Mengirim...";

  const data = new FormData(form);
  const payload = Object.fromEntries(data.entries());

  if (!payload.name || !payload.email || !payload.message) {
    status.textContent = "Mohon isi semua data wajib.";
    return;
  }

  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        status.textContent = "Pesan berhasil dikirim!";
        form.reset();
      } else {
        status.textContent = "Gagal mengirim pesan. Coba lagi.";
      }
    } catch (err) {
      status.textContent = "Terjadi kesalahan. Periksa koneksi Anda.";
    }
  } else {
    // fallback mailto
    const subject = encodeURIComponent(payload.subject || "Pesan dari portofolio");
    const body = encodeURIComponent(
      `Nama: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    );
    window.location.href = `mailto:your-email@domain.com?subject=${subject}&body=${body}`;
    status.textContent = "Membuka aplikasi email...";
  }
});
