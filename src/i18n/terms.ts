import type { Locale } from '@/types';
import type { TermsSectionId } from '@/data/terms';
import type { LegalContent } from './legal';

/** Terms of Service copy (design.md 12). Block format: see LegalBlock in ./legal. */
export type TermsContent = LegalContent<TermsSectionId>;

export const termsContent: Record<Locale, TermsContent> = {
  id: {
    metaDescription:
      'Ketentuan Layanan Suika Studio untuk suikastd.dev, Fekk Saldo, dan Suika Bot: aturan pemakaian, larangan, donasi, dan batasan tanggung jawab.',
    tag: 'Legal',
    title: 'Ketentuan Layanan',
    intro:
      'Ketentuan ini mengatur pemakaian layanan Suika Studio. Isinya sederhana: pakai layanan kami dengan wajar, jangan dipakai untuk merugikan orang lain, dan pahami batasannya.',
    effective: 'Berlaku sejak',
    updated: 'Terakhir diperbarui',
    tocLabel: 'Daftar isi',
    summaryLabel: 'Ringkasan',
    readMore: 'Baca selengkapnya',
    summary: [
      {
        id: 'general',
        name: 'Semua layanan',
        points: ['Proyek eksperimental, saat ini gratis, tanpa jaminan uptime.', 'Pakai dengan wajar dan sesuai hukum.'],
      },
      {
        id: 'fekk-saldo',
        name: 'Fekk Saldo',
        points: ['Hanya untuk hiburan, bukan bukti transaksi.', 'Dilarang keras dipakai untuk menipu.'],
      },
      {
        id: 'suika-bot',
        name: 'Suika Bot',
        points: ['Dilarang spam atau menyalahgunakan bot.', 'Jawaban AI bisa salah. Donasi bersifat sukarela.'],
      },
    ],
    sections: {
      about: {
        title: 'Tentang ketentuan ini',
        blocks: [
          {
            type: 'p',
            text: 'Ketentuan Layanan ini berlaku untuk website suikastd.dev, Fekk Saldo (fekk-saldo.suikastd.dev), dan Suika Bot, termasuk situsnya (bot.suikastd.dev) dan bot WhatsApp-nya. Semuanya dikelola Suika Studio ("kami").',
          },
          {
            type: 'p',
            text: 'Dengan memakai layanan kami, kamu menyetujui ketentuan ini. Kalau kamu tidak setuju, mohon jangan memakai layanan kami.',
          },
          {
            type: 'p',
            text: 'Cara kami memproses data pribadimu dijelaskan terpisah di [Kebijakan Privasi](/privacy-policy).',
          },
          {
            type: 'p',
            text: 'Suika Bot berjalan di WhatsApp, jadi kamu harus memenuhi batas usia minimum WhatsApp untuk memakainya. Jika kamu berusia di bawah 18 tahun, mintalah izin orang tua atau wali sebelum memakai fitur yang menyimpan data atau melakukan donasi.',
          },
        ],
      },
      general: {
        title: 'Aturan umum',
        blocks: [
          { type: 'p', text: 'Saat ini semua layanan kami gratis. Saat memakainya, kamu setuju untuk tidak:' },
          {
            type: 'list',
            items: [
              'memakai layanan untuk kegiatan yang melanggar hukum atau merugikan orang lain,',
              'mencoba meretas, mengganggu, atau membebani server dan sistem kami secara berlebihan,',
              'mengakses layanan dengan cara otomatis yang berlebihan tanpa izin,',
              'menyamar sebagai Suika Studio atau mengaku punya hubungan resmi dengan kami.',
            ],
          },
          {
            type: 'p',
            text: 'Di masa mendatang, kami mungkin menghadirkan fitur eksklusif. Ketentuan untuk fitur tersebut akan kami umumkan sebelum fiturnya tersedia. Fitur, tampilan, dan ketersediaan layanan bisa berubah, dibatasi, atau dihentikan kapan saja.',
          },
        ],
      },
      website: {
        title: 'Website suikastd.dev',
        blocks: [
          {
            type: 'p',
            text: 'Website ini berisi informasi tentang Suika Studio dan karya kami. Kami berusaha menjaga isinya tetap akurat, tetapi bisa saja ada informasi yang tidak lengkap atau sudah berubah.',
          },
          {
            type: 'p',
            text: 'Website ini juga berisi tautan ke situs pihak lain. Kami tidak bertanggung jawab atas isi atau kebijakan situs tersebut.',
          },
        ],
      },
      'fekk-saldo': {
        title: 'Fekk Saldo',
        blocks: [
          {
            type: 'p',
            text: 'Fekk Saldo dibuat hanya untuk hiburan dan bercanda dengan teman. Tampilan saldo dan transaksi yang dihasilkan adalah palsu, bukan bukti pembayaran, transfer, atau kepemilikan dana yang sah.',
          },
          { type: 'h3', text: 'Dilarang keras' },
          {
            type: 'list',
            items: [
              'memakai hasil Fekk Saldo untuk menipu, misalnya sebagai bukti transfer palsu kepada penjual, pembeli, atau siapa pun,',
              'memakainya untuk memeras, mengancam, atau menekan orang lain,',
              'memakainya untuk meyakinkan orang lain bahwa transaksi benar-benar terjadi,',
              'memakai data pribadi atau rekening milik orang lain tanpa izin.',
            ],
          },
          {
            type: 'p',
            text: 'Penyalahgunaan seperti di atas dapat melanggar hukum pidana. Tanggung jawab sepenuhnya ada pada pengguna, dan kami berhak memblokir akses pengguna yang menyalahgunakan layanan ini.',
          },
          {
            type: 'p',
            text: 'Fekk Saldo tidak berafiliasi dengan, didukung oleh, atau disponsori bank, e-wallet, atau penyedia pembayaran mana pun. Nama dan merek yang mungkin muncul tetap milik pemiliknya masing-masing. Nama dan logo di daftar pilihan aplikasi Fekk Saldo adalah plesetan untuk hiburan.',
          },
        ],
      },
      'suika-bot': {
        title: 'Suika Bot',
        blocks: [
          {
            type: 'p',
            text: 'Suika Bot berjalan di WhatsApp, jadi pemakaiannya juga tunduk pada ketentuan layanan WhatsApp. Saat memakai bot, kamu setuju untuk tidak:',
          },
          {
            type: 'list',
            items: [
              'mengirim spam atau perintah berulang-ulang secara berlebihan,',
              'memakai bot untuk menyebarkan konten ilegal, kebencian, pornografi, atau pelecehan,',
              'memakai bot untuk menyebarkan data pribadi orang lain,',
              'sengaja mencari dan memanfaatkan celah atau bug. Jika menemukannya, laporkan lewat fitur feedback atau email.',
            ],
          },
          {
            type: 'p',
            text: 'Admin yang menambahkan Suika Bot ke grup bertanggung jawab memastikan pemakaiannya di grup tersebut sesuai ketentuan ini.',
          },
          {
            type: 'p',
            text: 'Untuk menjaga bot tetap berjalan baik bagi semua orang, kami berhak membatasi, menonaktifkan sementara, atau memblokir nomor maupun grup yang melanggar ketentuan ini, tanpa pemberitahuan sebelumnya.',
          },
        ],
      },
      ai: {
        title: 'Fitur AI',
        blocks: [
          {
            type: 'p',
            text: 'Jawaban fitur AI Suika Bot dibuat otomatis oleh model AI dan bisa saja salah, tidak lengkap, atau tidak sesuai. Jawaban tersebut:',
          },
          {
            type: 'list',
            items: [
              'bukan nasihat profesional, misalnya medis, hukum, keuangan, atau psikologis,',
              'tidak mewakili pendapat Suika Studio,',
              'sebaiknya selalu kamu periksa ulang sebelum dijadikan dasar keputusan penting.',
            ],
          },
          {
            type: 'p',
            text: 'Kamu bertanggung jawab atas apa yang kamu kirim ke fitur AI dan bagaimana kamu memakai jawabannya. Jangan memakai fitur AI untuk membuat konten yang melanggar hukum atau merugikan orang lain.',
          },
        ],
      },
      donations: {
        title: 'Donasi',
        blocks: [
          {
            type: 'p',
            text: 'Donasi untuk Suika Bot dan Fekk Saldo bersifat sukarela dan dipakai untuk membantu biaya operasional dan pengembangan. Donasi tidak memberi imbalan berupa barang, layanan, atau fitur khusus, kecuali jika disebutkan secara jelas.',
          },
          {
            type: 'list',
            items: [
              'Pembayaran diproses Midtrans dan juga tunduk pada ketentuan Midtrans.',
              'Donasi yang sudah berhasil tidak dapat dikembalikan, kecuali terjadi transaksi ganda, yaitu tertagih atau terkirim dua kali. Pengembalian untuk transaksi ganda bisa dilakukan selama transaksinya tercatat di sistem Midtrans. Hubungi kami di {email} dengan menyertakan bukti transaksinya.',
              'Untuk donasi lewat bot WhatsApp Suika Bot, nama (atau "Anonim") dan nominal donasi bisa tampil di papan peringkat. Donasi di Fekk Saldo tidak ditampilkan di papan peringkat. Kami berhak menyembunyikan nama atau pesan yang tidak pantas.',
            ],
          },
        ],
      },
      'intellectual-property': {
        title: 'Hak kekayaan intelektual',
        blocks: [
          {
            type: 'p',
            text: 'Seluruh layanan Suika Studio, termasuk nama, logo, maskot, desain antarmuka, ilustrasi, tulisan, kode program, dan template tampilan (misalnya template Fekk Saldo), adalah milik Suika Studio dan dilindungi hukum hak kekayaan intelektual, kecuali disebutkan lain.',
          },
          { type: 'h3', text: 'Yang boleh' },
          {
            type: 'list',
            items: [
              'memakai layanan kami untuk keperluan pribadi dan non-komersial sesuai ketentuan ini,',
              'membagikan tautan ke layanan kami,',
              'menyebut atau menampilkan nama dan logo Suika Studio sesuai [Panduan Brand](/brand-guidelines), misalnya saat mengulas atau memperkenalkan karya kami.',
            ],
          },
          { type: 'h3', text: 'Yang tidak boleh, tanpa izin tertulis dari kami' },
          {
            type: 'list',
            items: [
              'menyalin, menjual ulang, atau menyebarkan ulang desain, kode, atau konten kami sebagai milikmu,',
              'membuat tiruan layanan kami dengan tampilan atau nama yang membingungkan,',
              'memakai nama atau logo Suika Studio seolah-olah kami mendukung, bekerja sama, atau terlibat dengan produk atau kegiatanmu,',
              'mengubah logo kami atau memakainya di luar aturan Panduan Brand.',
            ],
          },
          { type: 'h3', text: 'Open source dan merek pihak lain' },
          {
            type: 'p',
            text: 'Kode yang kami rilis sebagai open source boleh dipakai sesuai lisensi yang tercantum di repositori masing-masing. Merek pihak lain yang disebut di layanan kami, seperti WhatsApp, Midtrans, OpenAI, Google, serta nama bank dan e-wallet, adalah milik pemiliknya masing-masing dan disebut hanya sebagai keterangan.',
          },
          { type: 'h3', text: 'Konten darimu' },
          {
            type: 'p',
            text: 'Pesan, feedback, dan saran yang kamu kirim tetap milikmu. Dengan mengirimnya, kamu mengizinkan kami memakainya untuk menjalankan, memperbaiki, dan mengembangkan layanan tanpa kewajiban memberi imbalan. Pastikan konten yang kamu kirim tidak melanggar hak orang lain. Jawaban yang dihasilkan fitur AI boleh kamu pakai, dengan tanggung jawab ada padamu.',
          },
          {
            type: 'p',
            text: 'Jika kamu merasa ada konten di layanan kami yang melanggar hak kekayaan intelektualmu, hubungi kami di {email} beserta penjelasan dan buktinya.',
          },
        ],
      },
      disclaimer: {
        title: 'Penafian',
        blocks: [
          {
            type: 'p',
            text: 'Sebagian besar layanan Suika Studio adalah proyek eksperimental yang kami kembangkan sambil belajar dan bereksperimen. Karena itu, layanan kami disediakan "sebagaimana adanya" dan "sebagaimana tersedia". Kami berusaha menjaga layanan tetap berjalan, tetapi tidak menjamin layanan akan selalu tersedia, bebas gangguan, bebas bug, atau sesuai dengan kebutuhanmu.',
          },
          {
            type: 'list',
            items: [
              'Tidak ada jaminan uptime 100%. Layanan bisa sewaktu-waktu tidak dapat diakses, misalnya karena pemeliharaan, gangguan server, gangguan layanan pihak ketiga seperti WhatsApp atau Cloudflare, atau keadaan di luar kendali kami.',
              'Layanan atau fitur tertentu bisa dihentikan sementara maupun permanen, dengan atau tanpa pemberitahuan sebelumnya.',
              'Kami tidak memberi ganti rugi atau kompensasi dalam bentuk apa pun atas gangguan, downtime, kehilangan data, atau penghentian layanan tersebut, termasuk kepada pengguna yang pernah berdonasi.',
            ],
          },
        ],
      },
      liability: {
        title: 'Batasan tanggung jawab',
        blocks: [
          { type: 'p', text: 'Sejauh diizinkan hukum yang berlaku, Suika Studio tidak bertanggung jawab atas:' },
          {
            type: 'list',
            items: [
              'kerugian akibat penyalahgunaan layanan oleh pengguna, termasuk penyalahgunaan hasil Fekk Saldo,',
              'kerugian akibat mengandalkan jawaban fitur AI,',
              'gangguan atau kerugian yang disebabkan layanan pihak ketiga, seperti WhatsApp, Midtrans, atau penyedia hosting,',
              'kerugian tidak langsung yang timbul dari pemakaian atau ketidakmampuan memakai layanan kami.',
            ],
          },
        ],
      },
      termination: {
        title: 'Penghentian akses',
        blocks: [
          {
            type: 'p',
            text: 'Kamu bisa berhenti memakai layanan kami kapan saja. Kami berhak membatasi atau menghentikan akses siapa pun yang melanggar ketentuan ini, atau jika diperlukan untuk menjaga keamanan layanan dan pengguna lain.',
          },
        ],
      },
      'governing-law': {
        title: 'Hukum yang berlaku',
        blocks: [
          {
            type: 'p',
            text: 'Ketentuan ini diatur oleh hukum Republik Indonesia. Jika ada perselisihan, kami ingin menyelesaikannya secara musyawarah terlebih dahulu. Hubungi kami di {email}.',
          },
        ],
      },
      changes: {
        title: 'Perubahan ketentuan',
        blocks: [
          {
            type: 'p',
            text: 'Kami bisa memperbarui ketentuan ini saat layanan berubah. Tanggal "Terakhir diperbarui" di atas akan ikut diubah, dan perubahan penting akan kami umumkan di website atau kanal resmi kami. Dengan tetap memakai layanan setelah perubahan berlaku, kamu menyetujui ketentuan yang baru.',
          },
        ],
      },
      contact: {
        title: 'Kontak',
        blocks: [
          { type: 'p', text: 'Untuk pertanyaan tentang ketentuan ini atau laporan penyalahgunaan, hubungi:' },
          { type: 'contact' },
        ],
      },
    },
  },
  en: {
    metaDescription:
      'Suika Studio Terms of Service for suikastd.dev, Fekk Saldo, and Suika Bot: usage rules, prohibited uses, donations, and limits of liability.',
    tag: 'Legal',
    title: 'Terms of Service',
    intro:
      'These terms govern the use of Suika Studio services. In short: use our services fairly, never use them to harm others, and understand their limits.',
    effective: 'Effective from',
    updated: 'Last updated',
    tocLabel: 'Contents',
    summaryLabel: 'Summary',
    readMore: 'Read more',
    summary: [
      {
        id: 'general',
        name: 'All services',
        points: ['Experimental, currently free, with no uptime guarantee.', 'Use them fairly and lawfully.'],
      },
      {
        id: 'fekk-saldo',
        name: 'Fekk Saldo',
        points: ['For entertainment only, never proof of a transaction.', 'Using it to deceive anyone is strictly prohibited.'],
      },
      {
        id: 'suika-bot',
        name: 'Suika Bot',
        points: ['No spamming or abusing the bot.', 'AI answers can be wrong. Donations are voluntary.'],
      },
    ],
    sections: {
      about: {
        title: 'About these terms',
        blocks: [
          {
            type: 'p',
            text: 'These Terms of Service apply to the suikastd.dev website, Fekk Saldo (fekk-saldo.suikastd.dev), and Suika Bot, including its website (bot.suikastd.dev) and its WhatsApp bot. All are run by Suika Studio ("we").',
          },
          {
            type: 'p',
            text: 'By using our services, you agree to these terms. If you do not agree, please do not use our services.',
          },
          {
            type: 'p',
            text: 'How we handle your personal data is explained separately in our [Privacy Policy](/privacy-policy).',
          },
          {
            type: 'p',
            text: "Suika Bot runs on WhatsApp, so you must meet WhatsApp's minimum age to use it. If you are under 18, ask a parent or guardian for permission before using features that store data or making a donation.",
          },
        ],
      },
      general: {
        title: 'General rules',
        blocks: [
          { type: 'p', text: 'All our services are currently free. When using them, you agree not to:' },
          {
            type: 'list',
            items: [
              'use the services for anything unlawful or harmful to others,',
              'try to hack, disrupt, or overload our servers and systems,',
              'access the services through excessive automated means without permission,',
              'pretend to be Suika Studio or claim an official relationship with us.',
            ],
          },
          {
            type: 'p',
            text: 'In the future, we may introduce exclusive features. Terms for those features will be announced before they become available. Features, design, and availability may change, be limited, or be discontinued at any time.',
          },
        ],
      },
      website: {
        title: 'The suikastd.dev website',
        blocks: [
          {
            type: 'p',
            text: 'This website shares information about Suika Studio and our work. We try to keep it accurate, but some information may be incomplete or out of date.',
          },
          {
            type: 'p',
            text: 'It also links to third-party sites. We are not responsible for their content or policies.',
          },
        ],
      },
      'fekk-saldo': {
        title: 'Fekk Saldo',
        blocks: [
          {
            type: 'p',
            text: 'Fekk Saldo is made purely for entertainment and joking around with friends. The balance and transaction displays it creates are fake. They are not valid proof of payment, transfer, or funds.',
          },
          { type: 'h3', text: 'Strictly prohibited' },
          {
            type: 'list',
            items: [
              'using Fekk Saldo output to deceive anyone, for example as a fake transfer receipt for a seller, buyer, or anyone else,',
              'using it to extort, threaten, or pressure others,',
              'using it to convince others that a transaction actually happened,',
              "using someone else's personal or account details without permission.",
            ],
          },
          {
            type: 'p',
            text: 'Misuse like this may be a criminal offence. The user is fully responsible, and we may block access for anyone who misuses the service.',
          },
          {
            type: 'p',
            text: "Fekk Saldo is not affiliated with, endorsed by, or sponsored by any bank, e-wallet, or payment provider. Any names or brands that appear belong to their respective owners. The app names and logos in Fekk Saldo's app list are parodies made for fun.",
          },
        ],
      },
      'suika-bot': {
        title: 'Suika Bot',
        blocks: [
          {
            type: 'p',
            text: "Suika Bot runs on WhatsApp, so using it is also subject to WhatsApp's terms of service. When using the bot, you agree not to:",
          },
          {
            type: 'list',
            items: [
              'send spam or flood the bot with repeated commands,',
              'use the bot to spread illegal, hateful, pornographic, or harassing content,',
              "use the bot to share other people's personal data,",
              'deliberately look for and exploit bugs. If you find one, report it through the feedback feature or by email.',
            ],
          },
          {
            type: 'p',
            text: 'Admins who add Suika Bot to a group are responsible for making sure it is used in line with these terms there.',
          },
          {
            type: 'p',
            text: 'To keep the bot working well for everyone, we may limit, temporarily disable, or block numbers or groups that break these terms, without prior notice.',
          },
        ],
      },
      ai: {
        title: 'AI feature',
        blocks: [
          {
            type: 'p',
            text: "Answers from Suika Bot's AI feature are generated automatically by AI models and may be wrong, incomplete, or inappropriate. These answers:",
          },
          {
            type: 'list',
            items: [
              'are not professional advice, such as medical, legal, financial, or psychological advice,',
              'do not represent the views of Suika Studio,',
              'should always be double-checked before you rely on them for important decisions.',
            ],
          },
          {
            type: 'p',
            text: 'You are responsible for what you send to the AI feature and how you use its answers. Do not use it to create unlawful or harmful content.',
          },
        ],
      },
      donations: {
        title: 'Donations',
        blocks: [
          {
            type: 'p',
            text: "Donations to Suika Bot and Fekk Saldo are voluntary and help cover running and development costs. Donations do not come with goods, services, or special features in return, unless clearly stated.",
          },
          {
            type: 'list',
            items: [
              "Payments are processed by Midtrans and are also subject to Midtrans' terms.",
              'Completed donations are non-refundable, except for duplicate transactions, meaning you were charged or sent the donation twice. Duplicate transactions can be refunded as long as they are recorded in the Midtrans system. Contact us at {email} with proof of the transaction.',
              'For donations made through the Suika Bot WhatsApp bot, your name (or "Anonymous") and the amount may appear on the leaderboard. Donations on Fekk Saldo are not shown on the leaderboard. We may hide inappropriate names or messages.',
            ],
          },
        ],
      },
      'intellectual-property': {
        title: 'Intellectual property',
        blocks: [
          {
            type: 'p',
            text: 'All Suika Studio services, including the name, logo, mascot, interface design, illustrations, writing, source code, and display templates (such as the Fekk Saldo templates), belong to Suika Studio and are protected by intellectual property law, unless stated otherwise.',
          },
          { type: 'h3', text: 'You may' },
          {
            type: 'list',
            items: [
              'use our services for personal, non-commercial purposes in line with these terms,',
              'share links to our services,',
              'mention or show the Suika Studio name and logo following our [Brand Guidelines](/brand-guidelines), for example when reviewing or featuring our work.',
            ],
          },
          { type: 'h3', text: 'You may not, without our written permission' },
          {
            type: 'list',
            items: [
              'copy, resell, or redistribute our designs, code, or content as your own,',
              'create copies of our services with a confusingly similar look or name,',
              'use the Suika Studio name or logo in a way that suggests we endorse, partner with, or are involved in your product or activity,',
              'alter our logo or use it outside the rules of the Brand Guidelines.',
            ],
          },
          { type: 'h3', text: 'Open source and third-party marks' },
          {
            type: 'p',
            text: 'Code we release as open source may be used under the license stated in each repository. Third-party marks mentioned in our services, such as WhatsApp, Midtrans, OpenAI, Google, and bank or e-wallet names, belong to their respective owners and are mentioned for reference only.',
          },
          { type: 'h3', text: 'Your content' },
          {
            type: 'p',
            text: 'Messages, feedback, and suggestions you send remain yours. By sending them, you allow us to use them to run, improve, and develop our services without any obligation to compensate you. Make sure what you send does not infringe anyone else\u2019s rights. You may use answers generated by the AI feature, at your own responsibility.',
          },
          {
            type: 'p',
            text: 'If you believe content on our services infringes your intellectual property, contact us at {email} with an explanation and supporting evidence.',
          },
        ],
      },
      disclaimer: {
        title: 'Disclaimer',
        blocks: [
          {
            type: 'p',
            text: 'Most Suika Studio services are experimental projects that we build while learning and experimenting. For that reason, our services are provided "as is" and "as available". We work to keep them running, but we do not guarantee that they will always be available, uninterrupted, bug-free, or suited to your needs.',
          },
          {
            type: 'list',
            items: [
              'There is no 100% uptime guarantee. The services may become unavailable at any time, for example due to maintenance, server problems, outages at third-party services such as WhatsApp or Cloudflare, or events beyond our control.',
              'Some services or features may be suspended or discontinued, temporarily or permanently, with or without prior notice.',
              'We do not provide refunds, damages, or compensation of any kind for such disruptions, downtime, data loss, or discontinuation, including to users who have donated.',
            ],
          },
        ],
      },
      liability: {
        title: 'Limitation of liability',
        blocks: [
          { type: 'p', text: 'To the extent permitted by applicable law, Suika Studio is not liable for:' },
          {
            type: 'list',
            items: [
              'losses caused by users misusing the services, including misuse of Fekk Saldo output,',
              "losses caused by relying on the AI feature's answers,",
              'disruptions or losses caused by third-party services such as WhatsApp, Midtrans, or hosting providers,',
              'indirect losses arising from using, or being unable to use, our services.',
            ],
          },
        ],
      },
      termination: {
        title: 'Termination',
        blocks: [
          {
            type: 'p',
            text: 'You can stop using our services at any time. We may limit or end access for anyone who breaks these terms, or when needed to protect the services and other users.',
          },
        ],
      },
      'governing-law': {
        title: 'Governing law',
        blocks: [
          {
            type: 'p',
            text: 'These terms are governed by the laws of the Republic of Indonesia. If a dispute arises, we would like to resolve it amicably first. Contact us at {email}.',
          },
        ],
      },
      changes: {
        title: 'Changes to these terms',
        blocks: [
          {
            type: 'p',
            text: 'We may update these terms when our services change. The "Last updated" date above will change with it, and significant changes will be announced on our website or official channels. By continuing to use the services after a change takes effect, you accept the updated terms.',
          },
        ],
      },
      contact: {
        title: 'Contact',
        blocks: [
          { type: 'p', text: 'For questions about these terms or to report misuse, contact:' },
          { type: 'contact' },
        ],
      },
    },
  },
};
