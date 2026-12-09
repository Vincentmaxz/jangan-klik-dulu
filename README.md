# Jangan Klik Dulu! — Don't Tap Yet!

**Satu Hari di HP Ibu / One Day in Mom's Phone**

A bilingual Indonesian family anti-scam training game built for
[POIDH Bounty #1586](https://poidh.xyz/base/bounty/1586).

Mom's phone keeps buzzing. For 10 messages, the player:

1. Taps the warning signs.
2. Decides whether the message is a scam or safe.
3. Chooses the safest next step.
4. Gets plain-language feedback, an S.T.O.P. action, and an official source.

The scenario bank contains 24 fictional Indonesian scenarios (16 scam / 8 safe).
Each run draws 10 with a variable 5–7 scam mix, shuffled order, shuffled sign
chips, and shuffled response options.

## Play / run locally

No build step and no dependencies. Open `index.html` in a browser, or serve
the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Deploy notes

This is a static site. Deploy the whole folder to any static host
(GitHub Pages, Netlify, Surge, etc.).

Before submitting/sharing publicly, replace every
`https://vincentmaxz.github.io/jangan-klik-dulu/` placeholder in
`index.html` and `s/*/index.html` with the final deployed HTTPS URL so Open
Graph images unfurl correctly. The main OG image is `og.png` (1200×630) and
references POIDH Bounty #1586. Score-band share pages live in:

- `s/0-49/`
- `s/50-69/`
- `s/70-84/`
- `s/85-94/`
- `s/95-100/`

Regenerate OG images with:

```bash
python3 tools/make_og.py
```

## Scoring

Maximum score is 100 and is reachable: 10 rounds × 10 points.

Per round:

- Warning signs: 4 points. False alarms reduce the sign score.
- Scam/safe verdict: 3 points.
- Safest response: 3 points; a safe-but-suboptimal response earns 1.

Grades are non-shaming: Family Guardian, Sharp Eye, Learning Fast, and
Keep Practising Together.

## Accessibility

- Indonesian scenarios with English gloss on by default; ID+EN / ID / EN
  language toggle persisted locally.
- 19px base text, optional larger-text toggle.
- Large targets: primary controls at least 48px, sign chips at least 52px.
- Zoom is allowed; no `user-scalable=no`.
- Full keyboard play with visible focus.
- `aria-pressed` sign chips, labelled progress bar, and polite live status.
- Reduced-motion support, no timer, no autoplay sound.
- Voice/video scenarios include transcripts; optional speech uses the
  browser's built-in `speechSynthesis` only after a user tap.
- Colour is paired with icons/text, not used as the only signal.

## Safety and fictional content

This is an educational simulation. All people, brands, phone numbers, account
details, and domains in scenarios are fictional. Message links are plain text
and inactive. The game collects no data, has no accounts, no analytics, and
makes no external requests except when the player opens an official source,
the bounty link, or a share target. Language, text-size, and best-score
preferences may be stored in `localStorage`.

Do not enter a real family code word you plan to reuse elsewhere into shared
screenshots; the code-word field is only a local prompt and is never stored
or included in share text.

## Scenario sources

Each scenario links to an official source in-game. Summary table:

| Scenario | Type | Official source |
|---|---|---|
| anak-nomor-baru | scam | [FTC — fake family emergencies](https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money) |
| voice-clone-anak | scam | [OJK / Satgas PASTI — AI scams](https://www.ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Imbau-Masyarakat-Waspadai-Penipuan-Menggunakan-AI.aspx) |
| deepfake-bantuan | scam | [Kemensos Perlinsos — official FAQ](https://perlinsos.kemensos.go.id/faq) |
| apk-undangan | scam | [Bank Indonesia — .APK scams](https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/modus-penipuan-online-apk.aspx) |
| otp-admin-dompet | scam | [Bank Indonesia — consumer basics](https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx) |
| cs-bank-link | scam | [OJK / Satgas PASTI — S.T.O.P.](https://ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Perkuat-Pemberantasan-Aktivitas-Keuangan-Ilegal,-23-Pergadaian-Ilegal-Dihentikan.aspx) |
| admin-airdrop | scam | [FBI IC3 — fake airdrop rewards](https://www.ic3.gov/PSA/2025/PSA250603) |
| deepfake-seleb-giveaway | scam | [FBI IC3 — cloned accounts & wallet drainers](https://www.ic3.gov/PSA/2023/PSA230804) |
| kerja-paruh-waktu | scam | [OJK / Satgas PASTI — job-task scams](https://www.Ojk.Go.Id/waspada-investasi/id/siaran-pers/Pages/Satgas-PASTI-Blokir-311-Pinjol-Ilegal-dan-Pinpri.aspx) |
| hadiah-marketplace | scam | [Bank Indonesia — consumer basics](https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx) |
| tagihan-listrik-palsu | scam | [OJK / Satgas PASTI — S.T.O.P.](https://ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Perkuat-Pemberantasan-Aktivitas-Keuangan-Ilegal,-23-Pergadaian-Ilegal-Dihentikan.aspx) |
| qris-stiker-salah | scam | [Bank Indonesia — QRIS misuse](https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_259323.aspx) |
| email-domain-mirip | scam | [OJK / Satgas PASTI — S.T.O.P.](https://ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Perkuat-Pemberantasan-Aktivitas-Keuangan-Ilegal,-23-Pergadaian-Ilegal-Dihentikan.aspx) |
| bansos-rantai | scam | [Kemensos — bansos chain-message hoax](https://kemensos.go.id/berita-terkini/menteri-sosial-1/kemensos-apresiasi-langkah-responsif-kepolisian-tangkap-pengelola-situs-penyebar-hoaks) |
| polisi-bank-beku | scam | [OJK / Satgas PASTI — S.T.O.P.](https://ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Perkuat-Pemberantasan-Aktivitas-Keuangan-Ilegal,-23-Pergadaian-Ilegal-Dihentikan.aspx) |
| captcha-paste-command | scam | [Kemkomdigi — AI fraud](https://portal.komdigi.go.id/kanal-publik/berita-kini/9248) |
| makan-keluarga | safe | [FTC — fake family emergencies](https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money) |
| alert-bank-ya-tidak | safe | [Bank Indonesia — consumer basics](https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx) |
| struk-dompet | safe | [Bank Indonesia — check QRIS payments](https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx) |
| pengingat-klinik | safe | [Kemkomdigi — older adults & AI scams](https://portal.komdigi.go.id/kanal-publik/berita-kini/9939) |
| struk-email-pesanan | safe | [Bank Indonesia — consumer basics](https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx) |
| keluarga-verifikasi-dulu | safe | [FTC — fake family emergencies](https://consumer.ftc.gov/articles/scammers-use-fake-emergencies-steal-your-money) |
| otp-diminta-sendiri | safe | [Bank Indonesia — consumer basics](https://www.bi.go.id/id/Pelindungan-Konsumen/Panduan-Dasar/Default.aspx) |
| qris-cocok | safe | [Bank Indonesia — check QRIS payments](https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/cara-memastikan-pembayaran-qris-benar-benar-masuk.aspx) |

## License

MIT. See [LICENSE](LICENSE).
