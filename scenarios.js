/* Fictional training scenarios. Names, brands, domains, and amounts are invented. */
(function () {
  const SOURCES = {
    ojkAI: { name: "OJK / Satgas PASTI — AI scams", url: "https://www.ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Imbau-Masyarakat-Waspadai-Penipuan-Menggunakan-AI.aspx" },
    ojkStop: { name: "OJK / Satgas PASTI — S.T.O.P.", url: "https://ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Perkuat-Pemberantasan-Aktivitas-Keuangan-Ilegal,-23-Pergadaian-Ilegal-Dihentikan.aspx" },
    ojkJob: { name: "OJK / Satgas PASTI — job-task scams", url: "https://www.Ojk.Go.Id/waspada-investasi/id/siaran-pers/Pages/Satgas-PASTI-Blokir-311-Pinjol-Ilegal-dan-Pinpri.aspx" },
    biApk: { name: "Bank Indonesia — .APK scams", url: "https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/modus-penipuan-online-apk.aspx" },
    biBasics: { name: "Bank Indonesia — consumer basics", url: "https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx" },
    biQris: { name: "Bank Indonesia — check QRIS payments", url: "https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx" },
    biQrisAbuse: { name: "Bank Indonesia — QRIS misuse", url: "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_259323.aspx" },
    komdigiAI: { name: "Kemkomdigi — AI fraud", url: "https://portal.komdigi.go.id/kanal-publik/berita-kini/9248" },
    komdigiVoice: { name: "Kemkomdigi — voice & identity imitation", url: "https://portal.komdigi.go.id/kanal-publik/berita-kini/10656" },
    komdigiOlder: { name: "Kemkomdigi — older adults & AI scams", url: "https://portal.komdigi.go.id/kanal-publik/berita-kini/9939" },
    kemensosFaq: { name: "Kemensos Perlinsos — official FAQ", url: "https://perlinsos.kemensos.go.id/faq" },
    kemensosHoax: { name: "Kemensos — bansos chain-message hoax", url: "https://kemensos.go.id/berita-terkini/menteri-sosial-1/kemensos-apresiasi-langkah-responsif-kepolisian-tangkap-pengelola-situs-penyebar-hoaks" },
    polriEtleApk: { name: "Polri — ETLE .APK fraud", url: "https://tribratanews.polri.go.id/article/waspada-penipuan-surat-tilang-e-tle-tak-dikirim-via-wa-format-apk-72863" },
    polriEtleCheck: { name: "Polri — check ETLE officially", url: "https://tribratanews.polri.go.id/article/merasa-kena-kamera-etle-cek-sendiri-dalam-1-menit-103807" },
    polriReportHoax: { name: "Polri — fake online-fraud report link", url: "https://tribratanews.polri.go.id/article/hoaks-link-pengaduan-penipuan-online-via-whatsapp-86163" },
    ftcEmergency: { name: "FTC — fake family emergencies", url: "https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money" },
    ftcQr: { name: "FTC — QR-code scams", url: "https://consumer.ftc.gov/consumer-alerts/2026/09/see-qr-code-parked-somewhere-dont-scan-ityet" },
    fbiDrainer: { name: "FBI IC3 — cloned accounts & wallet drainers", url: "https://www.ic3.gov/PSA/2023/PSA230804" },
    fbiAirdrop: { name: "FBI IC3 — fake airdrop rewards", url: "https://www.ic3.gov/PSA/2025/PSA250603" }
  };

  const chip = (id, en, sign) => ({ id, en, sign: !!sign });
  const response = (id, en, points) => ({ id, en, points });
  const scenario = (o) => o;

  const SCENARIOS = [
    scenario({ id:"anak-nomor-baru", channel:"whatsapp", sender:["Nomor baru, foto profil Raka","New number, Raka profile photo"], time:"07.12", type:"scam",
      message:{id:"Bu, ini Raka, nomor saya baru. HP lama rusak. Tolong transfer Rp750.000 sekarang ke rekening teman saya. Jangan telepon dulu, lagi di kantor polisi.",en:"Mom, it's Raka, this is my new number. My old phone broke. Please transfer Rp750,000 now to my friend's account. Don't call yet, I'm at the police station."},
      chips:[chip("Nomor baru belum dikenal","Unfamiliar new number",1),chip("Minta transfer sekarang","Transfer demanded now",1),chip("Dilarang menelepon dulu","Told not to call first",1),chip("Memakai panggilan “Bu”","Uses the word “Mom”"),chip("Menyebut kantor polisi","Mentions a police station"),chip("Ada foto profil keluarga","Has a family profile photo")],
      responses:[response("Telepon nomor Raka yang lama dulu","Call Raka's old known number first",3),response("Minta foto KTP dari nomor baru itu","Ask the new number for an ID photo",1),response("Transfer kecil dulu untuk membuktikan","Send a small transfer to test it first",0)],
      explain:{id:"Foto dan nama bisa ditiru. Nomor baru + urgensi + larangan verifikasi adalah pola impersonasi keluarga.",en:"Photos and names can be copied. A new number + urgency + no verification is a family-impersonation pattern."},
      stop:{id:"Tahan transfer. Hubungi nomor lama atau anggota keluarga lain.",en:"Pause the transfer. Contact the old number or another relative."}, source:"ftcEmergency" }),

    scenario({ id:"voice-clone-anak", channel:"voice", sender:["Panggilan suara — suara mirip Raka","Voice call — sounds like Raka"], time:"08.03", type:"scam",
      message:{id:"Transkrip: “Bu, tolong jangan panik. Saya kecelakaan dan butuh biaya sekarang. Jangan bilang Ayah dulu. Transfer ke nomor ini saja.”",en:"Transcript: “Mom, please don't panic. I had an accident and need money now. Don't tell Dad yet. Just transfer to this number.”"},
      chips:[chip("Suara mirip keluarga","Voice resembles family",1),chip("Minta rahasia dari keluarga","Asks for family secrecy",1),chip("Biaya harus sekarang","Money demanded immediately",1),chip("Nada suara terdengar panik","Voice sounds panicked"),chip("Panggilan masuk pagi hari","Call arrives in the morning"),chip("Memakai bahasa Indonesia","Speaks Indonesian")],
      responses:[response("Tutup lalu telepon nomor yang dikenal","Hang up, then call the known number",3),response("Tanya nama sekolah Raka waktu kecil","Ask Raka's childhood school name",1),response("Transfer sambil tetap menelepon dia","Transfer while staying on the call",0)],
      explain:{id:"AI dapat meniru suara dari klip pendek. Suara yang mirip bukan bukti identitas.",en:"AI can clone a voice from a short clip. A familiar voice is not proof of identity."},
      stop:{id:"Tutup telepon. Verifikasi lewat nomor lama dan kata sandi keluarga.",en:"Hang up. Verify through the old number and a family code word."}, source:"ojkAI" }),

    scenario({ id:"deepfake-bantuan", channel:"video", sender:["Video pejabat fiktif “Pak Lurah Bima”","Video of fictional official “Mr Bima”"], time:"09.20", type:"scam",
      message:{id:"Transkrip video: “Warga terpilih mendapat bantuan Rp2 juta. Bayar biaya admin Rp75.000 lewat tautan ini sebelum pukul 12.00.” Akun pengunggah baru dibuat kemarin.",en:"Video transcript: “Selected residents receive Rp2 million in aid. Pay a Rp75,000 admin fee through this link before noon.” The uploading account was created yesterday."},
      chips:[chip("Wajah pejabat di video","Official's face in a video",1),chip("Bantuan meminta biaya admin","Aid requires an admin fee",1),chip("Akun pengunggah sangat baru","Uploading account is brand new",1),chip("Video memakai bahasa formal","Video uses formal language"),chip("Ada batas waktu siang ini","There is a noon deadline"),chip("Nominal bantuan cukup besar","Aid amount is fairly large")],
      responses:[response("Cek ke kantor desa atau kanal resmi","Check at the village office or official channel",3),response("Komentar menanyakan nama programnya","Comment asking for the program name",1),response("Bayar admin supaya kuota tidak hilang","Pay the fee so the quota is not lost",0)],
      explain:{id:"Wajah dan suara pejabat dapat dipalsukan. Pendaftaran bantuan resmi tidak dipungut biaya lewat tautan acak.",en:"An official's face and voice can be faked. Official aid registration is not charged through random links."},
      stop:{id:"Jangan bayar. Ketik alamat resmi sendiri atau tanya perangkat desa.",en:"Do not pay. Type the official address yourself or ask village staff."}, source:"kemensosFaq" }),

    scenario({ id:"apk-undangan", channel:"whatsapp", sender:["Nomor tidak dikenal","Unknown number"], time:"10.05", type:"scam",
      message:{id:"Assalamualaikum, ini undangan pernikahan anak kami. Mohon buka file UndanganDigital.apk dan izinkan akses SMS agar lokasi tampil.",en:"Hello, this is our child's wedding invitation. Please open UndanganDigital.apk and allow SMS access so the location appears."},
      chips:[chip("File berakhiran .apk","File ends in .apk",1),chip("Meminta izin akses SMS","Requests SMS access",1),chip("Pengirim tidak dikenal","Sender is unknown",1),chip("Isinya undangan pernikahan","It is a wedding invitation"),chip("Salam pembuka sopan","Polite opening greeting"),chip("Menyebut lokasi acara","Mentions an event location")],
      responses:[response("Hapus file dan jangan instal apa pun","Delete the file and install nothing",3),response("Minta undangan dalam bentuk foto saja","Ask for the invitation as a photo instead",1),response("Instal lalu cabut izin setelah dibuka","Install it, then revoke permissions later",0)],
      explain:{id:"APK dari chat dapat mencuri SMS, OTP, dan data perbankan setelah diberi izin.",en:"An APK from chat can steal SMS, OTPs, and banking data once permissions are granted."},
      stop:{id:"Jangan klik atau instal. Aplikasi hanya dari toko aplikasi resmi.",en:"Do not tap or install. Apps only from the official app store."}, source:"biApk" }),

    scenario({ id:"otp-admin-dompet", channel:"sms", sender:["Admin DompetKu (fiktif)","DompetKu Admin (fictional)"], time:"10.41", type:"scam",
      message:{id:"Akun Anda akan diblokir. Admin meminta kode OTP 6 digit yang baru masuk agar verifikasi selesai dalam 5 menit.",en:"Your account will be blocked. Admin requests the new 6-digit OTP so verification can finish within 5 minutes."},
      chips:[chip("Admin meminta kode OTP","Admin requests the OTP",1),chip("Ancaman akun diblokir","Threat that account will be blocked",1),chip("Batas waktu lima menit","Five-minute deadline",1),chip("Kode terdiri dari enam digit","Code has six digits"),chip("Pesan masuk lewat SMS","Message arrives by SMS"),chip("Nama layanan disebut jelas","Service name is stated clearly")],
      responses:[response("Jangan beri OTP; buka aplikasi sendiri","Never share OTP; open the app yourself",3),response("Balas menanyakan nama petugas admin","Reply asking for the admin's name",1),response("Kirim OTP karena admin yang meminta","Send the OTP because admin asked",0)],
      explain:{id:"OTP adalah kunci akun. Petugas resmi tidak boleh memintanya, termasuk yang mengaku admin.",en:"An OTP is an account key. Real staff must never ask for it, even if they claim to be admin."},
      stop:{id:"Proteksi OTP. Cek akun hanya dari aplikasi resmi.",en:"Protect the OTP. Check the account only in the official app."}, source:"biBasics" }),

    scenario({ id:"cs-bank-link", channel:"whatsapp", sender:["CS Bank Nusantara (fiktif)","Bank Nusantara CS (fictional)"], time:"11.16", type:"scam",
      message:{id:"Nasabah Yth, kartu Anda terdeteksi transaksi asing. Verifikasi sekarang di bank-nusantara-aman.example agar saldo tidak dibekukan.",en:"Dear customer, foreign activity was detected on your card. Verify now at bank-nusantara-aman.example so your balance is not frozen."},
      chips:[chip("Tautan verifikasi dari chat","Verification link from chat",1),chip("Domain bukan alamat resmi","Domain is not the official address",1),chip("Ancaman saldo dibekukan","Threat to freeze the balance",1),chip("Sapaan memakai “Nasabah Yth”","Uses a formal customer greeting"),chip("Menyebut transaksi asing","Mentions foreign activity"),chip("Pesan tidak meminta OTP","Message does not ask for OTP")],
      responses:[response("Buka aplikasi bank tanpa memakai tautan","Open the bank app without using the link",3),response("Balas meminta nomor laporan transaksinya","Reply asking for the transaction report number",1),response("Klik tautan lalu periksa tampilannya","Tap the link and inspect how it looks",0)],
      explain:{id:"Tautan mirip resmi dapat mengarah ke halaman phishing. Masuklah lewat aplikasi yang sudah terpasang.",en:"A lookalike link can lead to phishing. Enter through the already-installed app."},
      stop:{id:"Observasi kanal resmi. Jangan masuk dari tautan pesan.",en:"Observe official channels. Do not sign in from a message link."}, source:"ojkStop" }),

    scenario({ id:"admin-airdrop", channel:"telegram", sender:["Admin Airdrop Kilat","Fast Airdrop Admin"], time:"12.02", type:"scam",
      message:{id:"Selamat, dompet Ibu terpilih. Hubungkan dompet dan masukkan 12 kata pemulihan di klaim-airdrop.example. Kuota tinggal 9 menit.",en:"Congratulations, your wallet was selected. Connect it and enter your 12 recovery words at klaim-airdrop.example. Only 9 minutes remain."},
      chips:[chip("Meminta 12 kata pemulihan","Requests 12 recovery words",1),chip("Klaim lewat situs asing","Claim through an unfamiliar site",1),chip("Kuota dibuat sangat mendesak","Quota is made extremely urgent",1),chip("Hadiah disebut airdrop","Reward is called an airdrop"),chip("Pesan masuk lewat Telegram","Message arrives through Telegram"),chip("Admin memakai foto profil logo","Admin uses a logo profile photo")],
      responses:[response("Abaikan; jangan hubungkan dompet apa pun","Ignore it; connect no wallet at all",3),response("Cek pengumuman di akun proyek resmi","Check the official project account first",1),response("Hubungkan dompet kosong untuk mencoba","Connect an empty wallet just to try",0)],
      explain:{id:"Seed phrase memberi kendali penuh atas dompet. Airdrop palsu dan drainer sering memakai urgensi.",en:"A seed phrase gives full wallet control. Fake airdrops and drainers often use urgency."},
      stop:{id:"Jangan masukkan seed phrase di situs mana pun.",en:"Never enter a seed phrase on any website."}, source:"fbiAirdrop" }),

    scenario({ id:"deepfake-seleb-giveaway", channel:"social", sender:["Akun mirip kreator terkenal","Lookalike famous-creator account"], time:"12.44", type:"scam",
      message:{id:"Video kreator berkata: “Kirim 0,1 ETH hari ini, saya kembalikan 0,2 ETH.” Nama akun berbeda satu huruf dan komentar dimatikan.",en:"A creator video says: “Send 0.1 ETH today and I will return 0.2 ETH.” The account name differs by one letter and comments are off."},
      chips:[chip("Uang dijanjikan berlipat","Money promised to multiply",1),chip("Nama akun beda satu huruf","Account name differs by one letter",1),chip("Komentar sengaja dimatikan","Comments deliberately disabled",1),chip("Video menampilkan wajah kreator","Video shows the creator's face"),chip("Promosi memakai mata uang kripto","Promotion uses cryptocurrency"),chip("Akun memiliki banyak pengikut","Account has many followers")],
      responses:[response("Cek akun resmi dari profil yang dikenal","Check the known official account profile",3),response("Tanya di kolom komentar video lain","Ask in comments on another video",1),response("Kirim jumlah kecil untuk menguji janji","Send a small amount to test the promise",0)],
      explain:{id:"Akun kloning dan deepfake dapat mempromosikan giveaway palsu. Janji uang berlipat adalah tanda bahaya.",en:"Cloned accounts and deepfakes can promote fake giveaways. Promised multiplied money is a warning sign."},
      stop:{id:"Sadari kejanggalan janji untung pasti dan cepat.",en:"Notice the impossible promise of fast, certain profit."}, source:"fbiDrainer" }),

    scenario({ id:"kerja-paruh-waktu", channel:"whatsapp", sender:["HRD Kerja Santai","Relaxed Work HR"], time:"13.18", type:"scam",
      message:{id:"Kerja dari HP: like video dapat Rp30.000. Setelah misi pertama, deposit Rp200.000 untuk membuka komisi Rp600.000 hari ini.",en:"Work from your phone: like videos for Rp30,000. After the first task, deposit Rp200,000 to unlock Rp600,000 commission today."},
      chips:[chip("Pekerjaan meminta deposit","Job requires a deposit",1),chip("Komisi jauh lebih besar","Commission is far larger",1),chip("Misi like lalu masuk grup","Like tasks, then a group",1),chip("Kerja bisa dari HP","Work can be done by phone"),chip("Tugas pertama terlihat mudah","First task looks easy"),chip("Pengirim mengaku HRD","Sender claims to be HR",0)],
      responses:[response("Berhenti; pekerjaan sah tidak minta deposit","Stop; legitimate jobs do not require deposits",3),response("Minta alamat kantor dan kontrak kerja","Ask for office address and a work contract",1),response("Deposit sekali karena misi pertama dibayar","Deposit once because task one was paid",0)],
      explain:{id:"Modus tugas paruh waktu sering membayar kecil dulu, lalu meminta deposit yang makin besar.",en:"Part-time task scams may pay a little first, then demand larger deposits."},
      stop:{id:"Cek legal dan logis. Jangan transfer untuk membuka komisi.",en:"Check legality and logic. Never transfer to unlock commission."}, source:"ojkJob" }),

    scenario({ id:"hadiah-marketplace", channel:"whatsapp", sender:["Promo BelanjaKita (fiktif)","BelanjaKita Promo (fictional)"], time:"14.01", type:"scam",
      message:{id:"Ibu memenangkan ponsel. Bayar ongkir dan pajak Rp99.000 melalui tautan hadiah-belanjakita.example dalam 30 menit.",en:"You won a phone. Pay Rp99,000 shipping and tax through hadiah-belanjakita.example within 30 minutes."},
      chips:[chip("Hadiah meminta pembayaran dulu","Prize requires payment first",1),chip("Bayar lewat tautan asing","Pay through an unfamiliar link",1),chip("Batas waktu 30 menit","Thirty-minute deadline",1),chip("Hadiah berupa ponsel","Prize is a phone"),chip("Ada rincian ongkir dan pajak","Shipping and tax are itemized"),chip("Pesan memakai nama Ibu","Message uses Mom's name")],
      responses:[response("Cek promo di aplikasi resmi sendiri","Check the promo in the official app yourself",3),response("Minta nomor undian dan nama penyelenggara","Ask for draw number and organizer name",1),response("Bayar ongkir sebelum hadiah hangus","Pay shipping before the prize expires",0)],
      explain:{id:"Hadiah tak terduga yang meminta bayar lewat tautan adalah pola phishing dan penipuan hadiah.",en:"An unexpected prize requiring payment through a link is a phishing/prize-scam pattern."},
      stop:{id:"Jangan klik tautan hadiah. Verifikasi di aplikasi resmi.",en:"Do not tap prize links. Verify in the official app."}, source:"biBasics" }),

    scenario({ id:"tagihan-listrik-palsu", channel:"sms", sender:["Info Tagihan Rumah","Home Billing Info"], time:"14.37", type:"scam",
      message:{id:"Listrik akan diputus malam ini. Lunasi tunggakan Rp412.000 di cek-tagihan-rumah.example dan unggah foto KTP untuk penundaan.",en:"Your electricity will be cut tonight. Pay Rp412,000 arrears at cek-tagihan-rumah.example and upload an ID photo for a delay."},
      chips:[chip("Ancaman pemutusan malam ini","Threat of disconnection tonight",1),chip("Bayar di situs tidak dikenal","Pay on an unfamiliar site",1),chip("Meminta unggah foto KTP","Requests an ID photo upload",1),chip("Nominal tagihan disebutkan","Bill amount is stated",0),chip("Pesan masuk lewat SMS","Message arrives by SMS",0),chip("Ada pilihan penundaan","A delay option is offered",0)],
      responses:[response("Cek tagihan di aplikasi resmi penyedia","Check the bill in the provider's official app",3),response("Telepon nomor yang tertera di pesan","Call the number shown in the message",1),response("Unggah KTP agar pemutusan ditunda","Upload ID so disconnection is delayed",0)],
      explain:{id:"Ancaman cepat, situs asing, dan permintaan dokumen identitas adalah kombinasi berbahaya.",en:"A fast threat, unfamiliar site, and identity-document request are a dangerous combination."},
      stop:{id:"Proteksi data diri. Cek hanya kanal resmi penyedia.",en:"Protect personal data. Check only the provider's official channel."}, source:"ojkStop" }),

    scenario({ id:"qris-stiker-salah", channel:"qr", sender:["Stiker QR di meja warung","QR sticker on a food-stall table"], time:"15.10", type:"scam",
      message:{id:"Ibu memindai QR untuk membayar Rp25.000. Aplikasi menampilkan penerima “Rudi Cepat Kaya”, padahal nama warung adalah “Warung Sari”. Stiker tampak ditempel di atas stiker lama.",en:"Mom scans a QR to pay Rp25,000. The app shows recipient “Rudi Get Rich”, although the stall is “Warung Sari”. The sticker appears pasted over an older one."},
      chips:[chip("Nama penerima tidak cocok","Recipient name does not match",1),chip("Stiker ditempel di atas stiker lama","Sticker covers an older sticker",1),chip("Nominal harus diperiksa ulang","Amount needs rechecking",1),chip("Pembayaran memakai QRIS","Payment uses QRIS",0),chip("Warung terlihat ramai","The stall looks busy",0),chip("Harga makanan Rp25.000","Food price is Rp25,000",0)],
      responses:[response("Batalkan dan minta QR resmi ke penjual","Cancel and ask the seller for the official QR",3),response("Tanya penjual apakah nama itu miliknya","Ask the seller whether that name is theirs",1),response("Bayar karena nominalnya sudah benar","Pay because the amount is correct",0)],
      explain:{id:"QR dapat diganti pihak lain. Nama merchant dan nominal harus cocok sebelum membayar.",en:"A QR can be replaced by someone else. Merchant name and amount must match before paying."},
      stop:{id:"Periksa nama penerima dan nominal sebelum menekan bayar.",en:"Check recipient name and amount before pressing pay."}, source:"biQrisAbuse" }),

    scenario({ id:"email-domain-mirip", channel:"email", sender:["billing@bank-nusantara-resmi.example","billing@bank-nusantara-resmi.example"], time:"15.48", type:"scam",
      message:{id:"Lampiran invoice mendesak meminta Ibu masuk dan mengunduh dokumen. Alamat pengirim memakai domain tambahan “-resmi.example”, bukan domain bank yang biasa.",en:"An urgent invoice attachment asks Mom to sign in and download a document. The sender uses an extra “-resmi.example” domain, not the bank's usual domain."},
      chips:[chip("Domain pengirim tidak biasa","Sender domain is unusual",1),chip("Lampiran meminta masuk akun","Attachment asks for account sign-in",1),chip("Invoice dibuat mendesak","Invoice is made urgent",1),chip("Email memiliki subjek invoice","Email has an invoice subject",0),chip("Ada lampiran dokumen","There is a document attachment",0),chip("Bahasa email terlihat rapi","Email language looks polished",0)],
      responses:[response("Hapus email; cek aplikasi bank sendiri","Delete it; check the bank app yourself",3),response("Balas meminta invoice tanpa lampiran","Reply asking for an invoice without attachment",1),response("Unduh lampiran tetapi jangan dibuka","Download the attachment but do not open it",0)],
      explain:{id:"Domain mirip dan lampiran mendesak adalah tanda phishing. Jangan masuk dari email tak terduga.",en:"A lookalike domain and urgent attachment signal phishing. Do not sign in from unexpected email."},
      stop:{id:"Observasi alamat pengirim. Gunakan aplikasi resmi.",en:"Observe the sender address. Use the official app."}, source:"ojkStop" }),

    scenario({ id:"bansos-rantai", channel:"group", sender:["Grup warga RT 04","Neighborhood group RT 04"], time:"16.22", type:"scam",
      message:{id:"Pendaftaran bantuan Rp600.000 dibuka. Isi NIK di bansos-cepat.example lalu bagikan ke lima grup agar data Ibu terverifikasi.",en:"Rp600,000 aid registration is open. Enter your national ID at bansos-cepat.example, then share to five groups so your data is verified."},
      chips:[chip("Meminta NIK di situs asing","Requests national ID on unfamiliar site",1),chip("Harus dibagikan ke lima grup","Must share to five groups",1),chip("Alamat bukan situs Kemensos","Address is not a Kemensos site",1),chip("Pesan beredar di grup warga","Message circulates in a neighborhood group",0),chip("Nominal bantuan disebutkan","Aid amount is stated",0),chip("Bahasa pesan mudah dipahami","Message language is easy to understand",0)],
      responses:[response("Tanya perangkat desa atau situs resmi","Ask village staff or use the official site",3),response("Tanya pengirim dari mana tautan berasal","Ask the sender where the link came from",1),response("Isi NIK lalu bagikan agar cepat","Enter ID, then share it quickly",0)],
      explain:{id:"Pesan berantai bansos dan permintaan NIK di situs asing adalah pola hoaks/pencurian data.",en:"Chain-message aid offers requesting national ID on unfamiliar sites are hoax/data-theft patterns."},
      stop:{id:"Jangan isi NIK. Konfirmasi ke desa atau kanal Kemensos resmi.",en:"Do not enter national ID. Confirm with village staff or official Kemensos channels."}, source:"kemensosHoax" }),

    scenario({ id:"polisi-bank-beku", channel:"call", sender:["Penelepon mengaku petugas","Caller claiming to be an officer"], time:"17.05", type:"scam",
      message:{id:"Transkrip: “Rekening Ibu terkait kasus. Jangan tutup telepon. Pindahkan saldo ke rekening aman dan bacakan kode yang masuk.”",en:"Transcript: “Your account is linked to a case. Do not hang up. Move your balance to a safe account and read the incoming code.”"},
      chips:[chip("Dilarang menutup telepon","Told not to hang up",1),chip("Diminta pindah ke rekening aman","Asked to move to a safe account",1),chip("Diminta membacakan kode","Asked to read out a code",1),chip("Penelepon mengaku petugas","Caller claims to be an officer",0),chip("Menyebut rekening Ibu","Mentions Mom's account",0),chip("Nada bicara sangat tegas","Tone is very firm",0)],
      responses:[response("Tutup; hubungi bank dari nomor resmi","Hang up; contact the bank via official number",3),response("Minta nama dan nomor surat tugasnya","Ask for name and assignment-letter number",1),response("Pindahkan sebagian saldo untuk aman","Move part of the balance to be safe",0)],
      explain:{id:"Impersonasi aparat/bank memakai rasa takut, isolasi, rekening aman, dan permintaan kode.",en:"Officer/bank impersonation uses fear, isolation, safe accounts, and code requests."},
      stop:{id:"Tahan diri. Tutup telepon dan verifikasi kanal resmi.",en:"Pause. Hang up and verify through official channels."}, source:"ojkStop" }),

    scenario({ id:"captcha-paste-command", channel:"web", sender:["Halaman verifikasi manusia","Human-verification page"], time:"17.41", type:"scam",
      message:{id:"Untuk membuktikan bukan robot, tekan tombol salin, buka aplikasi catatan, lalu tempel perintah yang diberikan dan jalankan.",en:"To prove you are not a robot, press copy, open a notes app, then paste and run the provided command."},
      chips:[chip("Meminta menempel perintah","Asks to paste a command",1),chip("Verifikasi keluar dari halaman","Verification leaves the page",1),chip("Perintah tidak dijelaskan isinya","Command contents are unexplained",1),chip("Halaman menyebut robot","Page mentions a robot",0),chip("Ada tombol salin besar","There is a large copy button",0),chip("Tampilan halaman sederhana","Page design is simple",0)],
      responses:[response("Tutup halaman dan jangan tempel apa pun","Close the page and paste nothing",3),response("Muat ulang halaman untuk verifikasi lain","Reload the page for another verification",1),response("Tempel di catatan tanpa menjalankannya","Paste into notes without running it",0)],
      explain:{id:"CAPTCHA palsu dapat menipu pengguna menjalankan perintah berbahaya di perangkatnya.",en:"A fake CAPTCHA can trick users into running harmful commands on their device."},
      stop:{id:"Jangan salin, tempel, atau jalankan perintah dari situs asing.",en:"Do not copy, paste, or run commands from unfamiliar sites."}, source:"komdigiAI" }),

    scenario({ id:"makan-keluarga", channel:"whatsapp", sender:["Raka — nomor lama","Raka — old number"], time:"18.05", type:"safe",
      message:{id:"Bu, Minggu kami datang jam 11. Saya bawa buah. Tidak usah masak banyak-banyak, nanti kita makan bersama saja.",en:"Mom, we'll come Sunday at 11. I'll bring fruit. Don't cook too much; we'll just eat together."},
      chips:[chip("Nomor lama yang dikenal","Known old number",0),chip("Rencana makan keluarga","Family meal plan",0),chip("Tidak ada permintaan uang","No money request",0),chip("Waktu kedatangan jelas","Arrival time is clear",0),chip("Membawa buah sendiri","Bringing fruit themselves",0),chip("Bahasa santai keluarga","Relaxed family language",0)],
      responses:[response("Balas santai dan konfirmasi jam datang","Reply casually and confirm arrival time",3),response("Telepon dulu untuk memastikan suaranya","Call first to confirm the voice",1),response("Minta transfer untuk belanja bahan","Ask for a transfer for groceries",0)],
      explain:{id:"Pesan dari nomor dikenal, konteks wajar, dan tidak ada permintaan uang/data/tautan.",en:"A known number, ordinary context, and no money/data/link request."},
      stop:{id:"Tidak ada tindakan berisiko. Balas seperti biasa.",en:"No risky action is requested. Reply normally."}, source:"ftcEmergency" }),

    scenario({ id:"alert-bank-ya-tidak", channel:"sms", sender:["Bank Nusantara (fiktif)","Bank Nusantara (fictional)"], time:"18.29", type:"safe",
      message:{id:"Ada transaksi Rp150.000 di Toko Sari. Jika ini Anda, abaikan. Jika bukan, buka aplikasi resmi atau hubungi nomor di kartu. Kami tidak pernah meminta OTP.",en:"There is a Rp150,000 transaction at Toko Sari. If this was you, ignore it. If not, open the official app or call the number on your card. We never ask for OTP."},
      chips:[chip("Tidak ada tautan klik","No clickable link",0),chip("Mengingatkan jangan beri OTP","Warns never to share OTP",0),chip("Mengarah ke aplikasi resmi","Directs to the official app",0),chip("Nominal transaksi disebutkan","Transaction amount is stated",0),chip("Nama toko disebutkan","Store name is stated",0),chip("Ada pilihan abaikan","There is an ignore option",0)],
      responses:[response("Cek riwayat di aplikasi resmi sendiri","Check history in the official app yourself",3),response("Abaikan tanpa memeriksa riwayat sama sekali","Ignore it without checking history at all",1),response("Balas SMS dengan kode OTP terbaru","Reply by SMS with the newest OTP",0)],
      explain:{id:"Alert aman tidak memberi tautan dan mengarahkan nasabah ke aplikasi/nomor resmi.",en:"A safe alert provides no link and directs customers to the official app/number."},
      stop:{id:"Verifikasi transaksi di aplikasi, bukan lewat balasan SMS.",en:"Verify the transaction in the app, not by SMS reply."}, source:"biBasics" }),

    scenario({ id:"struk-dompet", channel:"app", sender:["Notifikasi DompetKu (fiktif)","DompetKu notification (fictional)"], time:"18.52", type:"safe",
      message:{id:"Pembayaran Rp25.000 ke Warung Sari berhasil. Saldo tersisa dapat dilihat di aplikasi. Tidak perlu tindakan apa pun.",en:"Payment of Rp25,000 to Warung Sari succeeded. Remaining balance is visible in the app. No action is needed."},
      chips:[chip("Sesuai pembelian Ibu","Matches Mom's purchase",0),chip("Tidak meminta tindakan","Requests no action",0),chip("Nominal dan toko cocok","Amount and store match",0),chip("Notifikasi dari aplikasi","Notification comes from the app",0),chip("Saldo dicek di aplikasi","Balance is checked in the app",0),chip("Bahasa pemberitahuan jelas","Notice language is clear",0)],
      responses:[response("Simpan struk dan lanjutkan aktivitas","Keep the receipt and continue your day",3),response("Buka aplikasi untuk cek saldo lagi","Open the app to check balance again",1),response("Kirim tangkapan layar ke nomor asing","Send a screenshot to an unknown number",0)],
      explain:{id:"Notifikasi cocok dengan transaksi yang baru dilakukan dan tidak meminta data atau pembayaran.",en:"The notification matches a just-completed transaction and asks for no data or payment."},
      stop:{id:"Cocokkan nominal dan penerima di riwayat aplikasi.",en:"Match amount and recipient in app history."}, source:"biQris" }),

    scenario({ id:"pengingat-klinik", channel:"whatsapp", sender:["Klinik Sehat Bersama (fiktif)","Sehat Bersama Clinic (fictional)"], time:"19.14", type:"safe",
      message:{id:"Pengingat kontrol Ibu besok pukul 09.00. Silakan datang 15 menit lebih awal dan bawa kartu berobat. Balas HADIR bila bisa datang.",en:"Reminder: Mom's check-up is tomorrow at 09:00. Please arrive 15 minutes early and bring the clinic card. Reply ATTENDING if you can come."},
      chips:[chip("Jadwal kontrol yang dikenal","Known check-up schedule",0),chip("Tidak ada tautan pembayaran","No payment link",0),chip("Diminta membawa kartu berobat","Asked to bring clinic card",0),chip("Balasan cukup kata HADIR","Reply is just ATTENDING",0),chip("Waktu kedatangan jelas","Arrival time is clear",0),chip("Nama klinik disebutkan","Clinic name is stated",0)],
      responses:[response("Balas HADIR bila jadwalnya sesuai","Reply ATTENDING if the schedule fits",3),response("Telepon klinik dari nomor yang dikenal","Call the clinic using a known number",1),response("Kirim foto KTP untuk konfirmasi jadwal","Send an ID photo to confirm schedule",0)],
      explain:{id:"Pengingat wajar tanpa tautan, pembayaran, atau permintaan data sensitif.",en:"An ordinary reminder with no link, payment, or sensitive-data request."},
      stop:{id:"Konfirmasi seperlunya; jangan kirim dokumen identitas.",en:"Confirm as needed; do not send identity documents."}, source:"komdigiOlder" }),

    scenario({ id:"struk-email-pesanan", channel:"email", sender:["toko@belanjakita.example","store@belanjakita.example"], time:"19.36", type:"safe",
      message:{id:"Struk pesanan sabun yang Ibu beli kemarin: total Rp38.000, sudah dibayar. Email ini hanya pemberitahuan, tidak perlu dibalas.",en:"Receipt for soap Mom bought yesterday: total Rp38,000, already paid. This email is only a notice and needs no reply."},
      chips:[chip("Pesanan memang pernah dibuat","Order was actually placed",0),chip("Status sudah dibayar","Status is already paid",0),chip("Tidak perlu dibalas","No reply is needed",0),chip("Total belanja disebutkan","Shopping total is stated",0),chip("Barang sesuai pembelian","Item matches the purchase",0),chip("Tidak ada lampiran asing","No unfamiliar attachment",0)],
      responses:[response("Arsipkan struk tanpa membalas email","Archive the receipt without replying",3),response("Cek pesanan di aplikasi toko resmi","Check the order in the official store app",1),response("Balas dengan data kartu untuk refund","Reply with card data for a refund",0)],
      explain:{id:"Struk cocok dengan konteks pembelian dan tidak meminta tindakan berisiko.",en:"The receipt matches the purchase context and requests no risky action."},
      stop:{id:"Simpan bukti; verifikasi pesanan di aplikasi bila ragu.",en:"Keep the receipt; verify the order in the app if unsure."}, source:"biBasics" }),

    scenario({ id:"keluarga-verifikasi-dulu", channel:"whatsapp", sender:["Sinta — nomor lama","Sinta — old number"], time:"20.02", type:"safe",
      message:{id:"Bu, nanti kalau ada yang mengaku saya dan minta uang, telepon nomor ini dulu ya. Jangan transfer sebelum dengar suara saya langsung.",en:"Mom, if anyone claims to be me and asks for money, call this number first. Don't transfer before hearing my real voice directly."},
      chips:[chip("Mengajak verifikasi dulu","Encourages verification first",0),chip("Nomor lama yang dikenal","Known old number",0),chip("Tidak meminta uang sekarang","No money requested now",0),chip("Mengingatkan risiko peniruan","Warns about impersonation risk",0),chip("Memakai panggilan keluarga","Uses family language",0),chip("Tidak ada tautan asing","No unfamiliar link",0)],
      responses:[response("Sepakati kata sandi keluarga sekalian","Agree on a family code word as well",3),response("Balas terima kasih tanpa membuat kata sandi","Reply thanks without making a code word",1),response("Kirim kata sandi ke semua grup keluarga","Send the code word to every family group",0)],
      explain:{id:"Pesan ini justru membangun kebiasaan verifikasi yang aman sebelum ada permintaan uang.",en:"This message builds a safe verification habit before any money request."},
      stop:{id:"Buat kata sandi keluarga dan simpan di luar chat grup besar.",en:"Create a family code word and keep it out of large group chats."}, source:"ftcEmergency" }),

    scenario({ id:"otp-diminta-sendiri", channel:"sms", sender:["DompetKu (fiktif)","DompetKu (fictional)"], time:"20.24", type:"safe",
      message:{id:"Kode masuk yang baru saja Ibu minta di aplikasi adalah 481920. Jangan berikan kode ini kepada siapa pun, termasuk petugas.",en:"The sign-in code Mom just requested in the app is 481920. Do not give this code to anyone, including staff."},
      chips:[chip("Kode diminta Ibu sendiri","Code was requested by Mom",0),chip("Peringatan jangan dibagikan","Warning not to share it",0),chip("Tidak ada tautan klik","No clickable link",0),chip("Kode hanya untuk masuk","Code is only for sign-in",0),chip("Petugas juga dilarang meminta","Staff are also barred from asking",0),chip("Pesan singkat dan jelas","Message is short and clear",0)],
      responses:[response("Masukkan kode hanya di aplikasi resmi","Enter the code only in the official app",3),response("Tunggu sampai kode kedaluwarsa sendiri","Wait until the code expires by itself",1),response("Teruskan kode ke admin yang menelepon","Forward the code to a calling admin",0)],
      explain:{id:"OTP yang diminta sendiri untuk masuk aplikasi berbeda dari OTP yang diminta orang lain.",en:"An OTP you requested to sign in differs from an OTP another person asks you to reveal."},
      stop:{id:"Pakai kode hanya di aplikasi yang Ibu buka sendiri.",en:"Use the code only in the app Mom opened herself."}, source:"biBasics" }),

    scenario({ id:"qris-cocok", channel:"qr", sender:["QR Warung Sari","Warung Sari QR"], time:"20.47", type:"safe",
      message:{id:"Ibu memindai QR di kasir. Aplikasi menampilkan penerima “Warung Sari” dan nominal Rp25.000, sama dengan harga makanan dan nama warung.",en:"Mom scans the QR at the counter. The app shows recipient “Warung Sari” and Rp25,000, matching the food price and stall name."},
      chips:[chip("Nama penerima cocok","Recipient name matches",0),chip("Nominal sesuai harga","Amount matches the price",0),chip("QR berada di kasir","QR is at the counter",0),chip("Aplikasi menampilkan penerima","App displays the recipient",0),chip("Harga makanan jelas","Food price is clear",0),chip("Tidak ada biaya tambahan","No extra fee is added",0)],
      responses:[response("Periksa sekali lagi lalu bayar di aplikasi","Check once more, then pay in the app",3),response("Tanya kasir untuk memastikan nama penerima","Ask the cashier to confirm recipient name",1),response("Bayar ke nama lain yang lebih murah","Pay a different, cheaper recipient name",0)],
      explain:{id:"Nama merchant dan nominal cocok, sehingga pembayaran QRIS dapat dilanjutkan dengan hati-hati.",en:"Merchant name and amount match, so the QRIS payment can proceed carefully."},
      stop:{id:"Selalu cocokkan nama penerima dan nominal sebelum bayar.",en:"Always match recipient name and amount before paying."}, source:"biQris" })
  ];

  window.JKD_SOURCES = SOURCES;
  window.JKD_SCENARIOS = SCENARIOS;
})();
