import type { Locale } from '@/types';
import type { PrivacySectionId } from '@/data/privacy';
import type { LegalContent } from './legal';

/** Privacy policy copy (design.md 11). Block format: see LegalBlock in ./legal. */
export type PrivacyContent = LegalContent<PrivacySectionId>;

const policy = (label: string, href: string) => ({ label, href });

export const privacyContent: Record<Locale, PrivacyContent> = {
  id: {
    metaDescription:
      'Kebijakan privasi Suika Studio untuk suikastd.dev, Fake Saldo, dan Suika Bot: data apa yang dikumpulkan, untuk apa, dan hak kamu.',
    tag: 'Legal',
    title: 'Kebijakan Privasi',
    intro:
      'Kebijakan ini menjelaskan data apa yang dikumpulkan layanan Suika Studio, untuk apa, berapa lama disimpan, dan bagaimana kamu bisa mengendalikannya. Kami menulisnya sesingkat dan sejelas mungkin.',
    effective: 'Berlaku sejak',
    updated: 'Terakhir diperbarui',
    tocLabel: 'Daftar isi',
    summaryLabel: 'Ringkasan',
    readMore: 'Baca selengkapnya',
    summary: [
      {
        id: 'website',
        name: 'suikastd.dev',
        points: ['Tidak ada form, akun, cookie, atau analytics.', 'Pilihan tema dan bahasa hanya disimpan di perangkatmu.'],
      },
      {
        id: 'fekk-saldo',
        name: 'Fake Saldo',
        points: ['Data yang kamu isi diproses sesaat di server, lalu dibuang.', 'Tidak ada yang disimpan atau dilacak.'],
      },
      {
        id: 'suika-bot',
        name: 'Suika Bot',
        points: [
          'Menyimpan feedback, data donasi, dan riwayat percakapan AI.',
          'Pesan biasa tidak disimpan. Nomor HP tidak pernah ditampilkan.',
        ],
      },
    ],
    sections: {
      about: {
        title: 'Tentang kebijakan ini',
        blocks: [
          { type: 'p', text: 'Kebijakan Privasi ini berlaku untuk layanan yang dikelola Suika Studio ("kami"):' },
          {
            type: 'list',
            items: [
              'Website suikastd.dev',
              'Fake Saldo (fekk-saldo.suikastd.dev)',
              'Suika Bot, termasuk situsnya (bot.suikastd.dev) dan bot WhatsApp-nya',
            ],
          },
          {
            type: 'p',
            text: 'Suika Studio adalah pengendali data pribadi yang diproses melalui layanan-layanan tersebut. Kami mengikuti prinsip pelindungan data pribadi di Indonesia, termasuk Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).',
          },
          { type: 'p', text: 'Aturan pemakaian layanan kami ada di [Ketentuan Layanan](/terms-of-service). Kalau ada pertanyaan, hubungi kami di {email}.' },
        ],
      },
      website: {
        title: 'Website suikastd.dev',
        blocks: [
          { type: 'p', text: 'Website ini tidak memiliki form, akun pengguna, cookie, maupun layanan analytics.' },
          { type: 'h3', text: 'Yang disimpan di perangkatmu' },
          {
            type: 'p',
            text: 'Kami memakai localStorage di browser untuk mengingat pilihan tema (terang/gelap) dan bahasa. Data ini tetap di perangkatmu, tidak dikirim ke server kami, dan bisa kamu hapus kapan saja lewat pengaturan browser.',
          },
          { type: 'h3', text: 'Log hosting' },
          {
            type: 'p',
            text: 'Website ini di-host di Cloudflare Pages. Seperti layanan hosting pada umumnya, Cloudflare memproses data teknis seperti alamat IP, jenis browser, dan waktu akses untuk mengirimkan halaman dan menjaga keamanan. Kami tidak memakai data ini untuk melacak atau mengenali kamu.',
          },
          { type: 'h3', text: 'Tautan ke situs lain' },
          {
            type: 'p',
            text: 'Website ini berisi tautan ke situs lain, seperti media sosial kami. Situs tersebut punya kebijakan privasinya sendiri.',
          },
        ],
      },
      'fekk-saldo': {
        title: 'Fake Saldo',
        blocks: [
          { type: 'p', text: 'Fake Saldo tidak memerlukan akun.' },
          { type: 'h3', text: 'Data yang kamu isi' },
          {
            type: 'p',
            text: 'Data yang kamu masukkan ke form (misalnya nama, nomor rekening, atau nominal) dikirim ke server kami hanya untuk divalidasi dan diproses menjadi tampilan yang kamu minta. Setelah hasilnya dikirim kembali ke browsermu, data tersebut dibuang. Data ini:',
          },
          {
            type: 'list',
            items: [
              'tidak disimpan di database atau penyimpanan lain,',
              'tidak dicatat di log server,',
              'tidak dikirim ke pihak ketiga.',
            ],
          },
          {
            type: 'p',
            text: 'Backend Fake Saldo berjalan di server milik Suika Studio sendiri, sedangkan halamannya di-host di Cloudflare Pages.',
          },
        ],
      },
      'suika-bot': {
        title: 'Suika Bot',
        blocks: [
          { type: 'h3', text: 'Situs Suika Bot' },
          {
            type: 'p',
            text: 'Situs bot.suikastd.dev tidak memiliki form. Situs ini menampilkan informasi tentang Suika Bot, nomor WhatsApp bot, dan papan peringkat 10 donatur teratas. Papan peringkat hanya menampilkan nama donatur (atau "Anonim") dan nominal donasi.',
          },
          { type: 'h3', text: 'Data yang disimpan bot WhatsApp' },
          {
            type: 'table',
            head: ['Fitur', 'Data', 'Tujuan'],
            rows: [
              ['Feedback', 'Nama, nomor WhatsApp, isi pesan', 'Dibaca developer untuk memperbaiki dan mengembangkan bot'],
              [
                'Donasi',
                'Nama (boleh anonim), nomor HP, nominal, pesan',
                'Mencatat donasi dan menyusun papan peringkat. Nomor HP hanya dipakai untuk membedakan donatur dengan nama yang sama dan tidak pernah ditampilkan.',
              ],
              ['Percakapan AI', 'Riwayat percakapanmu dengan fitur AI', 'Memberi konteks agar AI bisa melanjutkan percakapan'],
            ],
          },
          { type: 'h3', text: 'Pesan lainnya' },
          {
            type: 'p',
            text: 'Pesan dan perintah biasa yang kamu kirim ke bot hanya diproses untuk dibalas, dan tidak disimpan. Saat developer sedang memperbaiki masalah (debugging), pesan bisa tercatat sementara di log server. Log ini hanya bisa diakses developer dan dihapus setelah debugging selesai.',
          },
          { type: 'h3', text: 'Fitur AI' },
          {
            type: 'p',
            text: 'Untuk menghasilkan jawaban, isi percakapan AI dikirim ke penyedia model AI pihak ketiga (lihat bagian Pihak ketiga). Jangan kirim informasi sensitif seperti kata sandi, PIN, atau data keuangan ke fitur AI.',
          },
          { type: 'h3', text: 'Donasi' },
          {
            type: 'p',
            text: 'Pembayaran donasi diproses Midtrans, dengan metode seperti QRIS, GoPay, DANA, atau transfer bank. Data pembayaran, seperti nomor kartu atau akun e-wallet, diproses langsung oleh Midtrans dan tidak kami simpan.',
          },
          {
            type: 'p',
            text: 'Data bot disimpan di server milik Suika Studio sendiri. Data ini hanya dipakai untuk tujuan yang disebut di atas, tidak kami jual, dan tidak dipakai untuk iklan.',
          },
        ],
      },
      'third-parties': {
        title: 'Pihak ketiga',
        blocks: [
          {
            type: 'p',
            text: 'Kami memakai beberapa layanan pihak ketiga untuk menjalankan layanan kami. Masing-masing memproses data sesuai kebijakan privasinya sendiri.',
          },
          {
            type: 'parties',
            items: [
              {
                name: 'Cloudflare',
                desc: 'Hosting halaman suikastd.dev, Fake Saldo, dan situs Suika Bot.',
                links: [policy('Kebijakan privasi Cloudflare', 'https://www.cloudflare.com/privacypolicy/')],
              },
              {
                name: 'WhatsApp (Meta)',
                desc: 'Semua pesan ke Suika Bot dikirim melalui WhatsApp.',
                links: [policy('Kebijakan privasi WhatsApp', 'https://www.whatsapp.com/legal/privacy-policy')],
              },
              {
                name: 'Midtrans',
                desc: 'Pemrosesan pembayaran donasi Suika Bot.',
                links: [policy('Pemberitahuan privasi Midtrans', 'https://midtrans.com/id/privacy-notice')],
              },
              {
                name: 'Penyedia model AI',
                desc: 'Fitur AI Suika Bot memakai model dari penyedia seperti OpenAI (ChatGPT), Google (Gemini), dan penyedia lain yang sejenis. Penyedia yang dipakai bisa berganti.',
                links: [
                  policy('Kebijakan privasi OpenAI', 'https://openai.com/policies/privacy-policy'),
                  policy('Kebijakan privasi Google', 'https://policies.google.com/privacy'),
                ],
              },
            ],
          },
          { type: 'p', text: 'Kami tidak menjual data pribadimu kepada siapa pun.' },
        ],
      },
      retention: {
        title: 'Masa penyimpanan',
        blocks: [
          {
            type: 'table',
            head: ['Data', 'Masa simpan'],
            rows: [
              ['Pilihan tema dan bahasa', 'Di perangkatmu, sampai kamu menghapusnya'],
              ['Data form Fake Saldo', 'Tidak disimpan; dibuang setelah diproses'],
              ['Feedback Suika Bot', 'Selama layanan masih berjalan, atau sampai kamu meminta penghapusan'],
              ['Data donasi', 'Selama layanan masih berjalan, atau sampai kamu meminta penghapusan'],
              [
                'Riwayat percakapan AI',
                'Sampai kamu menghapusnya lewat perintah di bot. Jika kapasitasnya penuh, riwayat paling lama tertimpa yang baru.',
              ],
              ['Log debugging', 'Sementara, dihapus setelah debugging selesai'],
            ],
          },
        ],
      },
      'your-rights': {
        title: 'Hak kamu',
        blocks: [
          { type: 'p', text: 'Sesuai UU PDP, kamu berhak untuk:' },
          {
            type: 'list',
            items: [
              'mengetahui data apa saja tentang kamu yang kami simpan,',
              'meminta salinan data tersebut,',
              'meminta data yang salah untuk diperbaiki,',
              'meminta data kamu dihapus,',
              'menarik persetujuan atas pemrosesan data kamu.',
            ],
          },
          {
            type: 'p',
            text: 'Untuk mengajukan permintaan, kirim email ke {email} dan sebutkan nomor WhatsApp yang bersangkutan agar kami bisa memastikan datanya memang milikmu. Kami akan menindaklanjutinya secepat mungkin, paling lambat 3×24 jam sejak permintaanmu kami terima.',
          },
          { type: 'p', text: 'Riwayat percakapan AI juga bisa kamu hapus sendiri kapan saja lewat perintah yang tersedia di bot.' },
        ],
      },
      security: {
        title: 'Keamanan',
        blocks: [
          {
            type: 'p',
            text: 'Kami menjaga data dengan langkah yang wajar: data disimpan di server yang kami kelola sendiri, akses dibatasi hanya untuk developer, dan koneksi ke situs kami memakai HTTPS. Meski begitu, tidak ada sistem yang 100% aman. Jika terjadi kegagalan pelindungan data yang berdampak pada kamu, kami akan memberi tahu sesuai ketentuan yang berlaku.',
          },
        ],
      },
      children: {
        title: 'Anak-anak',
        blocks: [
          { type: 'p', text: 'Website suikastd.dev dan Fake Saldo bisa digunakan semua umur dan tidak menyimpan data pribadi.' },
          {
            type: 'p',
            text: 'Suika Bot berjalan di WhatsApp, jadi penggunanya harus memenuhi batas usia minimum WhatsApp (minimal 13 tahun, atau lebih di beberapa negara). Pengguna di bawah 18 tahun perlu izin orang tua atau wali untuk memakai fitur yang menyimpan data, terutama donasi.',
          },
          {
            type: 'p',
            text: 'Jika kamu orang tua atau wali dan mengetahui anakmu memberikan data tanpa izin, hubungi kami di {email} dan kami akan menghapusnya.',
          },
        ],
      },
      changes: {
        title: 'Perubahan kebijakan',
        blocks: [
          {
            type: 'p',
            text: 'Kami bisa memperbarui kebijakan ini saat layanan berubah, misalnya jika kami menambahkan analytics, form, atau iklan. Tanggal "Terakhir diperbarui" di atas akan ikut diubah. Untuk perubahan penting, kami akan mengumumkannya di website atau kanal resmi kami.',
          },
        ],
      },
      contact: {
        title: 'Kontak',
        blocks: [
          { type: 'p', text: 'Untuk pertanyaan, permintaan terkait data, atau laporan masalah privasi, hubungi:' },
          { type: 'contact' },
        ],
      },
    },
  },
  en: {
    metaDescription:
      'Suika Studio privacy policy for suikastd.dev, Fake Saldo, and Suika Bot: what data is collected, why, and your rights.',
    tag: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This policy explains what data Suika Studio services collect, why, how long it is kept, and how you can control it. We keep it as short and clear as we can.',
    effective: 'Effective from',
    updated: 'Last updated',
    tocLabel: 'Contents',
    summaryLabel: 'Summary',
    readMore: 'Read more',
    summary: [
      {
        id: 'website',
        name: 'suikastd.dev',
        points: ['No forms, accounts, cookies, or analytics.', 'Your theme and language choices stay on your device.'],
      },
      {
        id: 'fekk-saldo',
        name: 'Fake Saldo',
        points: ['What you type is processed briefly on our server, then discarded.', 'Nothing is stored or tracked.'],
      },
      {
        id: 'suika-bot',
        name: 'Suika Bot',
        points: [
          'Stores feedback, donation records, and AI chat history.',
          'Regular messages are not stored. Phone numbers are never shown.',
        ],
      },
    ],
    sections: {
      about: {
        title: 'About this policy',
        blocks: [
          { type: 'p', text: 'This Privacy Policy covers the services run by Suika Studio ("we"):' },
          {
            type: 'list',
            items: [
              'The suikastd.dev website',
              'Fake Saldo (fekk-saldo.suikastd.dev)',
              'Suika Bot, including its website (bot.suikastd.dev) and its WhatsApp bot',
            ],
          },
          {
            type: 'p',
            text: "Suika Studio is the controller of the personal data processed through these services. We follow Indonesia's personal data protection principles, including Law No. 27 of 2022 on Personal Data Protection (UU PDP).",
          },
          { type: 'p', text: 'The rules for using our services are in our [Terms of Service](/terms-of-service). If you have any questions, contact us at {email}.' },
        ],
      },
      website: {
        title: 'The suikastd.dev website',
        blocks: [
          { type: 'p', text: 'This website has no forms, user accounts, cookies, or analytics.' },
          { type: 'h3', text: 'Stored on your device' },
          {
            type: 'p',
            text: 'We use your browser’s localStorage to remember your theme (light/dark) and language. This stays on your device, is never sent to our servers, and you can clear it at any time in your browser settings.',
          },
          { type: 'h3', text: 'Hosting logs' },
          {
            type: 'p',
            text: 'This website is hosted on Cloudflare Pages. Like any hosting service, Cloudflare processes technical data such as IP address, browser type, and access time to deliver pages and keep them secure. We do not use this data to track or identify you.',
          },
          { type: 'h3', text: 'Links to other sites' },
          {
            type: 'p',
            text: 'This website links to other sites, such as our social media. Those sites have their own privacy policies.',
          },
        ],
      },
      'fekk-saldo': {
        title: 'Fake Saldo',
        blocks: [
          { type: 'p', text: 'Fake Saldo does not require an account.' },
          { type: 'h3', text: 'What you type' },
          {
            type: 'p',
            text: 'The data you enter in the form (for example a name, account number, or amount) is sent to our server only to be validated and turned into the display you asked for. Once the result is sent back to your browser, the data is discarded. It is:',
          },
          {
            type: 'list',
            items: [
              'not stored in a database or anywhere else,',
              'not recorded in server logs,',
              'not sent to any third party.',
            ],
          },
          {
            type: 'p',
            text: "Fake Saldo's backend runs on Suika Studio's own server; its pages are hosted on Cloudflare Pages.",
          },
        ],
      },
      'suika-bot': {
        title: 'Suika Bot',
        blocks: [
          { type: 'h3', text: 'The Suika Bot website' },
          {
            type: 'p',
            text: 'bot.suikastd.dev has no forms. It shows information about Suika Bot, the bot’s WhatsApp number, and a leaderboard of the top 10 donors. The leaderboard only shows the donor’s name (or "Anonymous") and the amount.',
          },
          { type: 'h3', text: 'Data stored by the WhatsApp bot' },
          {
            type: 'table',
            head: ['Feature', 'Data', 'Purpose'],
            rows: [
              ['Feedback', 'Name, WhatsApp number, message', 'Read by developers to fix and improve the bot'],
              [
                'Donations',
                'Name (can be anonymous), phone number, amount, message',
                'Recording donations and building the leaderboard. The phone number is only used to tell apart donors with the same name and is never shown.',
              ],
              ['AI chat', 'Your conversation history with the AI feature', 'Giving the AI context so it can continue the conversation'],
            ],
          },
          { type: 'h3', text: 'Other messages' },
          {
            type: 'p',
            text: 'Regular messages and commands you send to the bot are only processed to reply, and are not stored. While developers are fixing a problem (debugging), messages may be recorded temporarily in server logs. These logs are only accessible to developers and are deleted once debugging is done.',
          },
          { type: 'h3', text: 'AI feature' },
          {
            type: 'p',
            text: 'To generate replies, AI conversations are sent to a third-party AI model provider (see Third parties). Do not send sensitive information such as passwords, PINs, or financial details to the AI feature.',
          },
          { type: 'h3', text: 'Donations' },
          {
            type: 'p',
            text: 'Donation payments are processed by Midtrans, using methods such as QRIS, GoPay, DANA, or bank transfer. Payment details, such as card numbers or e-wallet accounts, are handled directly by Midtrans and are not stored by us.',
          },
          {
            type: 'p',
            text: "Bot data is stored on Suika Studio's own server. It is only used for the purposes above, never sold, and never used for advertising.",
          },
        ],
      },
      'third-parties': {
        title: 'Third parties',
        blocks: [
          {
            type: 'p',
            text: 'We rely on a few third-party services to run our services. Each processes data under its own privacy policy.',
          },
          {
            type: 'parties',
            items: [
              {
                name: 'Cloudflare',
                desc: 'Hosts the pages of suikastd.dev, Fake Saldo, and the Suika Bot website.',
                links: [policy('Cloudflare privacy policy', 'https://www.cloudflare.com/privacypolicy/')],
              },
              {
                name: 'WhatsApp (Meta)',
                desc: 'Every message to Suika Bot travels through WhatsApp.',
                links: [policy('WhatsApp privacy policy', 'https://www.whatsapp.com/legal/privacy-policy')],
              },
              {
                name: 'Midtrans',
                desc: 'Processes Suika Bot donation payments.',
                links: [policy('Midtrans privacy notice', 'https://midtrans.com/privacy-notice')],
              },
              {
                name: 'AI model providers',
                desc: "Suika Bot's AI feature uses models from providers such as OpenAI (ChatGPT), Google (Gemini), and similar providers. The provider in use may change.",
                links: [
                  policy('OpenAI privacy policy', 'https://openai.com/policies/privacy-policy'),
                  policy('Google privacy policy', 'https://policies.google.com/privacy'),
                ],
              },
            ],
          },
          { type: 'p', text: 'We do not sell your personal data to anyone.' },
        ],
      },
      retention: {
        title: 'How long we keep data',
        blocks: [
          {
            type: 'table',
            head: ['Data', 'Kept for'],
            rows: [
              ['Theme and language choice', 'On your device, until you clear it'],
              ['Fake Saldo form data', 'Not stored; discarded after processing'],
              ['Suika Bot feedback', 'As long as the service runs, or until you ask us to delete it'],
              ['Donation records', 'As long as the service runs, or until you ask us to delete it'],
              [
                'AI chat history',
                'Until you delete it with the bot command. When storage is full, the oldest history is overwritten by newer messages.',
              ],
              ['Debugging logs', 'Temporarily, deleted once debugging is done'],
            ],
          },
        ],
      },
      'your-rights': {
        title: 'Your rights',
        blocks: [
          { type: 'p', text: 'Under UU PDP, you have the right to:' },
          {
            type: 'list',
            items: [
              'know what data about you we hold,',
              'request a copy of that data,',
              'have incorrect data corrected,',
              'have your data deleted,',
              'withdraw your consent to the processing of your data.',
            ],
          },
          {
            type: 'p',
            text: 'To make a request, email {email} and include the WhatsApp number involved so we can confirm the data is yours. We will follow up as soon as possible, and no later than 3×24 hours after we receive your request.',
          },
          { type: 'p', text: 'You can also delete your AI chat history yourself at any time with the command in the bot.' },
        ],
      },
      security: {
        title: 'Security',
        blocks: [
          {
            type: 'p',
            text: 'We protect data with reasonable measures: it is stored on servers we run ourselves, access is limited to developers, and connections to our sites use HTTPS. Still, no system is 100% secure. If a data breach affects you, we will notify you as required by law.',
          },
        ],
      },
      children: {
        title: 'Children',
        blocks: [
          { type: 'p', text: 'The suikastd.dev website and Fake Saldo are suitable for all ages and do not store personal data.' },
          {
            type: 'p',
            text: "Suika Bot runs on WhatsApp, so its users must meet WhatsApp's minimum age (at least 13, or higher in some countries). Users under 18 need a parent's or guardian's permission to use features that store data, especially donations.",
          },
          {
            type: 'p',
            text: 'If you are a parent or guardian and learn that your child gave us data without permission, contact us at {email} and we will delete it.',
          },
        ],
      },
      changes: {
        title: 'Changes to this policy',
        blocks: [
          {
            type: 'p',
            text: 'We may update this policy when our services change, for example if we add analytics, forms, or ads. The "Last updated" date above will change with it. For significant changes, we will announce them on our website or official channels.',
          },
        ],
      },
      contact: {
        title: 'Contact',
        blocks: [
          { type: 'p', text: 'For questions, data requests, or privacy concerns, contact:' },
          { type: 'contact' },
        ],
      },
    },
  },
};
