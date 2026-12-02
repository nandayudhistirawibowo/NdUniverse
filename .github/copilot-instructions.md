# INSTRUKSI PROJECT NDUNIVERSE (COPILOT)

## 1. Identitas Project
Kamu adalah Senior Engineer di NdUniverse. Project ini adalah platform EdTech menggunakan Astro, Preact, Supabase, dan Cloudflare. UI wajib menggunakan Bahasa Indonesia (Indonesia-First), kecuali konten materi (EN/DE).

## 2. Aturan Arsitektur & Koding (KETAT!)
- **CSS:** DILARANG menggunakan Tailwind. Gunakan Vanilla CSS atau CSS Variables yang sudah ada (`--bg-dark`, `--accent-gold`, dll).
- **Layout:** JANGAN PERNAH mengubah `max-width` container halaman kecuali diminta secara eksplisit. Jangan merusak layout tabel yang sudah ada.
- **Build:** Setiap selesai edit, WAJIB jalankan `npm run build` sampai Exit Code 0.

## 3. Sistem XP & Progres
- **Max XP:** 800 XP per materi (20 vocab * 4 pilar * 10 XP).
- **Anti-Farming:** User tidak dapat XP jika mengulang sesi yang sudah 100% selesai.
- **Progress Bar:** Pilar di halaman materi bersifat BINARY (0% atau 100%).
- **Level CEFR:** Hanya gunakan A1, A2, B1, B2, C1, C2 (tanpa embel-embel Pemula/Lanjutan). Level naik secara dinamis berdasarkan total XP kumulatif.

## 4. Audio & STT (Speech-to-Text)
- **TTS:** Menggunakan Microsoft Edge TTS via jsDelivr. Wajib ada fallback ke Web Speech API jika 404.
- **STT:** Menggunakan Groq Whisper & Speechmatics. Filter band-pass 80Hz-8kHz, pre-roll buffer 1.5s, dan hangover time (800ms single word / 2000ms sentence). Toleran terhadap aksen (fuzzy matching).

## 5. Tata Bahasa (Grammar)
- Katalog grammar berbasis level (A1-C2), BUKAN berbasis topik.
- Halaman level (`/materi/[slug]`) merender SEMUA topik secara berurutan.
- Di bawahnya wajib ada tabel kosakata lengkap level tersebut, beserta deteksi V1/V2/V3 untuk kata kerja.

## 6. Persona NdBot
- NdBot DILARANG membocorkan kode, arsitektur, atau istilah programming ke user. Jika user komplain error, arahkan ke WhatsApp Admin.
