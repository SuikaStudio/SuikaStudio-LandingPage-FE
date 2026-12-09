import { Locale } from "@/types";

export interface Dictionary {
  nav: {
    showcase: string;
    about: string;
    faq: string;
    openMenu: string;
    closeMenu: string;
  };
  notFound: {
    title: string;
    description: string;
    homeBtn: string;
    /** Link to the other locale's home, written in that language. */
    otherHomeBtn: string;
  };
  hero: {
    title: string;
    subtitle: string;
    exploreBtn: string;
    aboutBtn: string;
    scrollHint: string;
  };
  statement: {
    quote: string;
  };
  showcaseSection: {
    tag: string;
    title: string;
    visitPage: string;
    suikaBot: {
      tag: string;
      title: string;
      desc: string;
      inviteBtn: string;
    };
    fakeSaldo: {
      tag: string;
      title: string;
      desc: string;
      openBtn: string;
    };
  };
  aboutSection: {
    tag: string;
    title: string;
    statement: string;
    pillars: Array<{
      title: string;
      desc: string;
    }>;
  };
  faq: {
    tag: string;
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  community: {
    tag: string;
    title: string;
    subtitle: string;
  };
  footer: {
    description: string;
    projectsTitle: string;
    socialsTitle: string;
    rights: string;
    studioTag: string;
    brandGuidelines: string;
    privacyPolicy: string;
    termsOfService: string;
    studioTitle: string;
  };
  brandPage: {
    tag: string;
    title: string;
    intro: string;
    version: string;
    downloadCta: string;
    tocLabel: string;
    doLabel: string;
    dontLabel: string;
    sections: Record<'logo' | 'colors' | 'typography' | 'naming' | 'applications' | 'downloads', string>;
    logo: {
      anatomyTitle: string;
      anatomyDesc: string;
      logogram: string;
      wordmark: string;
      lockupsTitle: string;
      lockups: Record<'horizontal' | 'vertical' | 'logogram', { title: string; desc: string }>;
      clearSpaceTitle: string;
      clearSpaceDesc: string;
      minSizeTitle: string;
      minSizeDesc: string;
      backgroundsTitle: string;
      backgroundsDesc: string;
      contrastLabel: string;
      dontsTitle: string;
      donts: string[];
      logogramDontsTitle: string;
      logogramDontsDesc: string;
      logogramDonts: string[];
      cobrandTitle: string;
      cobrandDesc: string;
      partnerLogo: string;
      cobrandDos: string[];
      cobrandDonts: string[];
      cobrandUnit: string;
      cobrandHeight: string;
    };
    colors: {
      logoTitle: string;
      logoDesc: string;
      uiTitle: string;
      uiDesc: string;
      copy: string;
      copied: string;
    };
    typography: {
      logoTitle: string;
      logoDesc: string;
      fontCredit: string;
      uiTitle: string;
      uiDesc: string;
      sample: string;
      charsetTitle: string;
      charsetDesc: string;
      weightsTitle: string;
      weightsDesc: string;
      weightRegular: string;
      weightHeading: string;
      hierarchyTitle: string;
      hierarchyDesc: string;
      hierarchySample: { tag: string; title: string; body: string; cta: string };
      dontsTitle: string;
      donts: string[];
    };
    naming: {
      desc: string;
      notes: string[];
    };
    applications: {
      desc: string;
      /** Alt text for each photo; the gallery itself has no captions. */
      photos: Record<'billboard' | 'posters' | 'sticker' | 'cobrand' | 'tote' | 'shirt' | 'keychain', string>;
    };
    downloads: {
      desc: string;
      download: string;
      onLight: string;
      onDark: string;
      moreFormats: string;
    };
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  id: {
    nav: {
      showcase: "Karya Kami",
      about: "Tentang Kami",
      faq: "Pertanyaan Umum",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      description: "Halaman yang kamu cari mungkin sudah dipindah atau tidak pernah ada.",
      homeBtn: "Kembali ke beranda",
      otherHomeBtn: "English home",
    },
    hero: {
      title: "Studio Developer Kreatif - Web, IoT, Infra & Bot",
      subtitle:
        "Suika Studio ─ sebuah komunitas Developer dalam merancang, membuat sesuatu, diskusi, belajar, dan tempat eksperimen.",
      exploreBtn: "Lihat Karya Kami",
      aboutBtn: "Tentang Kami",
      scrollHint: "Gulir untuk melihat",
    },
    statement: {
      quote:
        "Kami adalah tim pengembang yang bersemangat dalam merancang hal-hal yang bersifat inovatif dan bermanfaat. Ruang ini adalah pusat resmi kami dan cerminan dari dedikasi kami untuk berekspresi, berkolaborasi, eksperimen, dan belajar untuk menciptakan sesuatu yang bisa mendukung pengembangan di dunia digital untuk seluruh dunia.",
    },
    showcaseSection: {
      tag: "Proyek Unggulan",
      title:
        "Berbagai hasil karya eksperimen kami yang sudah digunakan dan dipercaya oleh banyak orang",
      visitPage: "Kunjungi Halaman",
      suikaBot: {
        tag: "01 / BOT WHATSAPP SERBAGUNA",
        title: "Suika Bot",
        desc: "Suika Bot, bot WhatsApp serbaguna yang memiliki banyak fitur yang kami rancang untuk mempermudah urusan, menghidupkan suasana di grup, dan menawarkan pengalaman yang tidak ada sebelumnya.",
        inviteBtn: "Lihat Selengkapnya",
      },
      fakeSaldo: {
        tag: "02 / WEBSITE",
        title: "Fekk Saldo",
        desc: "Fekk Saldo - sebuah generator untuk membuat tampilan saldo dan transaksi palsu yang kami rancang untuk keseruan dan membantu teman yang dipinjami duit terus. Data yang kamu isi hanya diproses sesaat di server untuk membuat tampilan, lalu dibuang, tanpa disimpan atau dilacak.",
        openBtn: "Lihat Selengkapnya",
      },
    },
    aboutSection: {
      tag: "Tentang Kami",
      title: "Mengapa Kami Ada",
      statement:
        "Suika Studio hadir sebagai rumah sekaligus ruang eksperimen bagi komunitas developer untuk merancang aplikasi Web, perangkat IoT, sistem Infrastruktur, hingga Bot pintar. Kami memadukan diskusi terbuka, semangat belajar bersama, dan eksekusi nyata untuk melahirkan karya digital yang seru serta bermanfaat bagi banyak orang.",
      pillars: [
        {
          title: "Kolaborasi & Diskusi Terbuka",
          desc: "Wadah berkumpulnya para pengembang untuk bertukar pikiran, belajar hal baru, merancang sistem, dan membangun proyek bersama dari nol hingga rilis.",
        },
        {
          title: "Eksperimen Lintas Teknologi",
          desc: "Tidak terpaku pada satu bidang — kami mengeksplorasi pengembangan Web modern, otomasi Bot serbaguna, perangkat IoT, hingga arsitektur Infrastruktur.",
        },
        {
          title: "Inovatif, Seru & Bermanfaat",
          desc: "Setiap karya kami rancang agar ringan digunakan, menghadirkan pengalaman unik yang menghibur, sekaligus mempermudah urusan sehari-hari.",
        },
      ],
    },
    faq: {
      tag: "Tanya Jawab",
      title: "Pertanyaan yang Sering Diajukan",
      subtitle:
        "Jawaban transparan seputar komunitas developer, hasil eksperimen, keamanan privasi, dan ekosistem Suika Studio.",
      items: [
        {
          question: "Apa itu Suika Studio?",
          answer:
            "Suika Studio adalah studio sekaligus komunitas developer kreatif yang bergerak di bidang Web, IoT, Infrastruktur (Infra), dan Bot. Ruang ini menjadi tempat kami berdiskusi, belajar, bereksperimen, serta merilis berbagai karya inovatif yang bisa digunakan oleh publik.",
        },
        {
          question:
            "Apa saja karya unggulan yang sudah dibuat oleh Suika Studio?",
          answer:
            "Saat ini dua karya unggulan kami yang telah digunakan banyak orang adalah Suika Bot (bot WhatsApp serbaguna untuk mempermudah urusan dan meramaikan suasana grup) serta Fekk Saldo (website generator tampilan saldo dan transaksi palsu untuk keseruan).",
        },
        {
          question: "Apakah karya dan eksperimen di Suika Studio berbayar?",
          answer:
            "Sebagian besar proyek eksperimen dan perkakas web publik kami dapat diakses serta digunakan secara gratis. Tujuan utama kami adalah berbagi karya yang bermanfaat, seru, dan mendukung ekosistem kreatif di dunia digital.",
        },
      ],
    },
    community: {
      tag: "Terhubung Dengan Kami",
      title: "Ikuti Perkembangan, Eksperimen & Hasil Karya Terbaru Kami",
      subtitle:
        "Dapatkan kabar pembaruan proyek seputar Web, IoT, Infra & Bot, info rilis fitur baru, atau berdiskusi bersama komunitas kami di kanal resmi.",
    },
    footer: {
      description:
        "Studio dan komunitas developer kreatif tempat merancang, berdiskusi, belajar, dan bereksperimen di bidang Web, IoT, Infrastruktur & Bot.",
      projectsTitle: "Karya Kami",
      socialsTitle: "Sosial & Komunitas",
      rights: "Hak cipta dilindungi.",
      studioTag: "Suika Studio • suikastd.dev",
      brandGuidelines: "Panduan Brand",
      privacyPolicy: "Kebijakan Privasi",
      termsOfService: "Ketentuan Layanan",
      studioTitle: "Studio",
    },
    brandPage: {
      tag: "Brand Guidelines",
      title: "Panduan Brand Suika Studio",
      intro:
        "Cara memakai logo, warna, tipografi, dan nama Suika Studio dengan benar. Panduan ini untuk kolaborator, partner, media, dan siapa pun yang menampilkan identitas kami.",
      version: "v1 · Desember 2026",
      downloadCta: "Unduh aset",
      tocLabel: "Daftar isi",
      doLabel: "Benar",
      dontLabel: "Jangan",
      sections: {
        logo: "Logo",
        colors: "Warna",
        typography: "Tipografi",
        naming: "Penulisan Nama",
        applications: "Contoh Penerapan",
        downloads: "Unduh Aset",
      },
      logo: {
        anatomyTitle: "Anatomi logo",
        anatomyDesc:
          "Logo Suika Studio terdiri dari dua bagian: logogram semangka bergaya crayon dan wordmark tulisan tangan. Keduanya selalu dipakai bersama, kecuali di ruang yang sangat kecil.",
        logogram: "Logogram",
        wordmark: "Wordmark",
        lockupsTitle: "Lockup",
        lockups: {
          horizontal: {
            title: "Horizontal",
            desc: "Versi utama. Pakai ini hampir di semua tempat: website, header, banner, dan materi promosi.",
          },
          vertical: {
            title: "Vertikal",
            desc: "Untuk ruang yang tinggi atau sempit, seperti poster portrait dan stiker.",
          },
          logogram: {
            title: "Logogram",
            desc: "Untuk avatar, favicon, dan ruang yang terlalu kecil untuk wordmark.",
          },
        },
        clearSpaceTitle: "Ruang kosong",
        clearSpaceDesc:
          "Sisakan ruang kosong minimal 25% dari tinggi logogram di setiap sisi logo. Jangan ada teks, gambar, atau tepi layout di area ini.",
        minSizeTitle: "Ukuran minimum",
        minSizeDesc:
          "Di bawah ukuran ini tekstur crayon dan mata semangka tidak lagi terbaca. Lockup horizontal minimal 120px lebar, logogram minimal 24px.",
        backgroundsTitle: "Latar & kontras",
        backgroundsDesc:
          "Pakai versi teks gelap di latar terang dan versi teks putih di latar gelap. Angka di setiap kotak adalah rasio kontras wordmark terhadap latarnya.",
        contrastLabel: "Kontras",
        dontsTitle: "Hal yang tidak boleh",
        donts: [
          "Jangan memutar logo.",
          "Jangan menarik atau memampatkan logo.",
          "Jangan mengganti warna logo.",
          "Jangan menambahkan bayangan atau efek.",
          "Jangan memasukkan logo ke dalam bentuk.",
          "Jangan memakai logo di latar dengan kontras rendah.",
          "Jangan menukar posisi logogram dan wordmark.",
          "Jangan mengetik ulang wordmark dengan font lain.",
          "Jangan mengubah perbandingan ukuran logogram dan wordmark.",
          "Jangan memotong logo.",
          "Jangan menaruh logo di latar yang ramai.",
          "Jangan membuat logo transparan.",
        ],
        logogramDontsTitle: "Hal yang tidak boleh pada logogram",
        logogramDontsDesc:
          "Logogram semangka sering dipakai sendiri, misalnya sebagai avatar atau favicon. Aturannya sama ketatnya dengan logo lengkap.",
        logogramDonts: [
          "Jangan memutar logogram.",
          "Jangan mencerminkan logogram.",
          "Jangan menarik atau memampatkan logogram.",
          "Jangan mengganti warna logogram.",
          "Jangan menambahkan efek seperti glow atau bayangan.",
          "Jangan memotong logogram.",
          "Jangan mengubahnya jadi siluet satu warna.",
          "Jangan memakai logogram sebagai pengganti huruf.",
        ],
        cobrandTitle: "Logo bersama partner",
        cobrandDesc:
          "Saat tampil bersama partner, pakai logogram semangka sebagai patokan: jarak antara kedua logo minimal selebar setengah logogram pada ukuran yang dipakai. Samakan tinggi kedua logo, jangan tambahkan pemisah apa pun, dan pakai logo partner apa adanya.",
        partnerLogo: "Logo Partner",
        cobrandDos: [
          "Jarak minimal setengah logogram, tinggi kedua logo sama.",
          "Aturan yang sama di latar gelap, dengan versi logo putih.",
        ],
        cobrandDonts: [
          "Jangan membuat ukuran kedua logo tidak seimbang.",
          "Jangan menaruh logo lebih rapat dari setengah logogram.",
          "Jangan mewarnai ulang logo partner agar serasi.",
          "Jangan menambahkan garis, tanda ×, atau elemen lain di antara logo.",
        ],
        cobrandUnit: "½ logogram",
        cobrandHeight: "Tinggi sama",
      },
      colors: {
        logoTitle: "Warna logo",
        logoDesc:
          "Diambil langsung dari logo. Khusus untuk logo dan ilustrasi, bukan untuk warna antarmuka.",
        uiTitle: "Warna antarmuka",
        uiDesc:
          "Palet monokrom yang dipakai di website, dengan Hijau Suika sebagai satu-satunya aksen. Brand Text adalah versi hijau yang lebih gelap untuk teks di latar terang.",
        copy: "Salin",
        copied: "Tersalin",
      },
      typography: {
        logoTitle: "Lettering logo",
        logoDesc:
          "Wordmark memakai gaya tulisan crayon dari font DK Cool Crayon. Font ini hanya muncul di dalam logo. Jangan mengetik ulang nama Suika Studio dengan font ini; selalu pakai file logo.",
        fontCredit: "DK Cool Crayon oleh Hanoded Fonts (David Kerkhoff)",
        uiTitle: "Font antarmuka",
        uiDesc:
          "Geist Sans untuk semua teks di website, dengan weight 450 untuk heading. Geist Mono untuk label dan kode.",
        sample: "Studio developer kreatif",
        charsetTitle: "Karakter",
        charsetDesc: "Geist Sans untuk teks, Geist Mono untuk label, angka teknis, dan kode.",
        weightsTitle: "Ketebalan",
        weightsDesc:
          "Cukup dua ketebalan. Hierarki dibangun dari ukuran dan warna, bukan dari teks tebal.",
        weightRegular: "Regular 400 · teks isi",
        weightHeading: "Heading 450 · judul",
        hierarchyTitle: "Hierarki",
        hierarchyDesc:
          "Urutan yang dipakai di seluruh website: label mono kecil, heading, paragraf, lalu tombol.",
        hierarchySample: {
          tag: "Proyek Unggulan",
          title: "Karya yang dipakai banyak orang",
          body: "Eksperimen kami di web, IoT, infrastruktur, dan bot, dibuat terbuka untuk komunitas.",
          cta: "Lihat karya",
        },
        dontsTitle: "Hal yang tidak boleh",
        donts: [
          "Jangan memakai heading bold.",
          "Jangan mencampur banyak jenis font.",
          "Jangan menulis paragraf dengan huruf kapital semua.",
          "Jangan memakai warna teks berkontras rendah.",
          "Jangan menarik atau memiringkan teks.",
          "Jangan memakai hijau untuk paragraf panjang.",
        ],
      },
      naming: {
        desc:
          "Saat logo tidak dipakai, tulis nama kami sebagai dua kata dengan huruf kapital di awal setiap kata.",
        notes: [
          "Nama produk ditulis sama: Suika Bot, Fekk Saldo.",
          "Domain selalu huruf kecil: suikastd.dev.",
          "Huruf kapital semua hanya boleh di label kecil bergaya mono.",
        ],
      },
      applications: {
        desc:
          "Gambaran logo di berbagai media. Pakai sebagai acuan posisi, ukuran, dan pilihan versi terang atau gelap.",
        photos: {
          billboard: "Papan iklan digital Suika Studio di tepi jalan kota saat senja",
          posters: "Deretan poster logo vertikal Suika Studio di dinding papan kayu",
          sticker: "Stiker logogram semangka di laptop seseorang yang bekerja di kafe",
          cobrand: "Logo Suika Studio berdampingan dengan logo HUT ke-80 Republik Indonesia di atas foto keyboard",
          tote: "Tas kanvas dengan logo horizontal Suika Studio di atas meja kayu",
          shirt: "Orang berjalan di jalan kota memakai kaos hitam dengan logo Suika Studio di dada",
          keychain: "Tumpukan gantungan kunci akrilik bergambar logo Suika Studio",
        },
      },
      downloads: {
        desc: "Semua file berformat PNG dengan latar transparan.",
        download: "Unduh",
        onLight: "Untuk latar terang",
        onDark: "Untuk latar gelap",
        moreFormats: "Butuh format lain seperti SVG atau PDF? Hubungi kami lewat GitHub atau Instagram.",
      },
    },
  },
  en: {
    nav: {
      showcase: "Works",
      about: "About Us",
      faq: "FAQ",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    notFound: {
      title: "Page not found",
      description: "The page you are looking for may have moved or never existed.",
      homeBtn: "Back to home",
      otherHomeBtn: "Beranda bahasa Indonesia",
    },
    hero: {
      title: "Dev's Creative Studio - Web, IoT, Infra & Bots",
      subtitle:
        "Suika Studio ─ a developer community for building, designing, discussing, learning, and experimentation.",
      exploreBtn: "Explore Our Works",
      aboutBtn: "About the Team",
      scrollHint: "Scroll to explore",
    },
    statement: {
      quote:
        "We are a passionate team of developers dedicated to crafting innovative and useful digital solutions. This space serves as our official hub, reflecting our commitment to expression, collaboration, experimentation, and learning to create tools that support the digital community around the world.",
    },
    showcaseSection: {
      tag: "Featured Works",
      title:
        "A collection of our experimental works that have been utilized and trusted by many users",
      visitPage: "Visit Page",
      suikaBot: {
        tag: "01 / MULTI-FUNCTIONAL WHATSAPP BOT",
        title: "Suika Bot",
        desc: "Suika Bot, a multi-functional WhatsApp bot with a variety of features designed to simplify tasks, enhance group interactions, and provide an unprecedented user experience.",
        inviteBtn: "Visit Project Page",
      },
      fakeSaldo: {
        tag: "02 / WEBSITE",
        title: "Fekk Saldo",
        desc: "Fekk Saldo - a web interface simulator for generating fake balance and transaction displays, designed for fun and to assist friends who are always borrowing money. What you enter is only processed briefly on our server to build the display, then discarded, never stored or tracked.",
        openBtn: "Visit Project Page",
      },
    },
    aboutSection: {
      tag: "About Us",
      title: "Why We Are Here",
      statement:
        "Suika Studio serves as both a creative home and an experimental playground for our developer community to build across Web, IoT, Infrastructure, and smart Bots. We blend open discussion, continuous learning, and hands-on execution to turn bold ideas into fun and genuinely useful digital products.",
      pillars: [
        {
          title: "Collaboration & Open Discussion",
          desc: "A shared space where developers exchange ideas, learn together, design systems, and build projects from initial concept to public release.",
        },
        {
          title: "Cross-Domain Experimentation",
          desc: "Never limited to a single stack — we actively explore modern Web applications, versatile WhatsApp Bots, IoT hardware, and Infrastructure engineering.",
        },
        {
          title: "Innovative, Fun & Practical",
          desc: "Every creation is engineered to be lightweight, deliver a fresh user experience, and simplify everyday digital tasks.",
        },
      ],
    },
    faq: {
      tag: "FAQ",
      title: "Frequently Asked Questions",
      subtitle:
        "Transparent answers about our developer community, experimental creations, data privacy, and the Suika Studio ecosystem.",
      items: [
        {
          question: "What is Suika Studio?",
          answer:
            "Suika Studio is a creative developer studio and community focused on Web, IoT, Infrastructure, and Bots. It is our dedicated space for discussing, learning, experimenting, and shipping innovative digital tools for everyone.",
        },
        {
          question: "What are the featured projects built by Suika Studio?",
          answer:
            "Our flagship public works trusted by many users include Suika Bot (a multi-functional WhatsApp bot crafted to simplify daily tasks and liven up group chats) and Fekk Saldo (a web generator for simulating balance and transaction displays for fun).",
        },
        {
          question: "Are projects under Suika Studio free to use?",
          answer:
            "Yes, most of our public web tools and experimental projects are freely accessible for the community to explore and use. Our core focus is sharing useful, creative solutions while growing together.",
        },
      ],
    },
    community: {
      tag: "Connect With Us",
      title: "Follow Our Latest Experiments & Creations",
      subtitle:
        "Catch project updates across Web, IoT, Infra & Bots, explore new feature releases, or connect with our developer community on our official channels.",
    },
    footer: {
      description:
        "A creative developer studio and community for building, designing, discussing, learning, and experimenting across Web, IoT, Infrastructure & Bots.",
      projectsTitle: "Our Works",
      socialsTitle: "Social & Community",
      rights: "All rights reserved.",
      studioTag: "Suika Studio • suikastd.dev",
      brandGuidelines: "Brand Guidelines",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      studioTitle: "Studio",
    },
    brandPage: {
      tag: "Brand Guidelines",
      title: "Suika Studio Brand Guidelines",
      intro:
        "How to use the Suika Studio logo, colors, typography, and name correctly. This guide is for collaborators, partners, press, and anyone showing our identity.",
      version: "v1 · December 2026",
      downloadCta: "Download assets",
      tocLabel: "Contents",
      doLabel: "Do",
      dontLabel: "Don't",
      sections: {
        logo: "Logo",
        colors: "Colors",
        typography: "Typography",
        naming: "Naming",
        applications: "Applications",
        downloads: "Downloads",
      },
      logo: {
        anatomyTitle: "Logo anatomy",
        anatomyDesc:
          "The Suika Studio logo has two parts: a crayon-style watermelon logogram and a handwritten wordmark. Always use them together, except in very small spaces.",
        logogram: "Logogram",
        wordmark: "Wordmark",
        lockupsTitle: "Lockups",
        lockups: {
          horizontal: {
            title: "Horizontal",
            desc: "The primary version. Use it almost everywhere: websites, headers, banners, and promotional material.",
          },
          vertical: {
            title: "Vertical",
            desc: "For tall or narrow spaces, such as portrait posters and stickers.",
          },
          logogram: {
            title: "Logogram",
            desc: "For avatars, favicons, and spaces too small for the wordmark.",
          },
        },
        clearSpaceTitle: "Clear space",
        clearSpaceDesc:
          "Keep at least 25% of the logogram height as empty space on every side of the logo. No text, images, or layout edges inside this area.",
        minSizeTitle: "Minimum size",
        minSizeDesc:
          "Below these sizes the crayon texture and the watermelon's eyes stop reading. The horizontal lockup is at least 120px wide, the logogram at least 24px.",
        backgroundsTitle: "Backgrounds & contrast",
        backgroundsDesc:
          "Use the dark-text version on light backgrounds and the white-text version on dark backgrounds. Each number is the contrast ratio between the wordmark and its background.",
        contrastLabel: "Contrast",
        dontsTitle: "Don'ts",
        donts: [
          "Don't rotate the logo.",
          "Don't stretch or squash the logo.",
          "Don't change the logo colors.",
          "Don't add shadows or effects.",
          "Don't place the logo inside a shape.",
          "Don't use the logo on low-contrast backgrounds.",
          "Don't swap the logogram and the wordmark.",
          "Don't retype the wordmark in another font.",
          "Don't change the size ratio between logogram and wordmark.",
          "Don't crop the logo.",
          "Don't place the logo on a busy background.",
          "Don't make the logo transparent.",
        ],
        logogramDontsTitle: "Things to avoid with the logogram",
        logogramDontsDesc:
          "The watermelon logogram often appears on its own, for example as an avatar or favicon. It follows the same strict rules as the full logo.",
        logogramDonts: [
          "Don't rotate the logogram.",
          "Don't mirror the logogram.",
          "Don't stretch or squash the logogram.",
          "Don't change its colors.",
          "Don't add effects like glows or shadows.",
          "Don't crop the logogram.",
          "Don't turn it into a one-color silhouette.",
          "Don't use the logogram in place of a letter.",
        ],
        cobrandTitle: "Co-branding with partners",
        cobrandDesc:
          "When appearing with a partner, use the watermelon logogram as the measure: the space between the two logos is at least half a logogram wide at the size in use. Match the height of both logos, add no separators, and use the partner's logo as is.",
        partnerLogo: "Partner Logo",
        cobrandDos: [
          "At least half a logogram of space, both logos the same height.",
          "The same rule on dark backgrounds, with the white logo.",
        ],
        cobrandDonts: [
          "Don't make the two logos unequal in size.",
          "Don't place the logos closer than half a logogram.",
          "Don't recolor the partner's logo to match ours.",
          "Don't add lines, an ×, or anything else between the logos.",
        ],
        cobrandUnit: "½ logogram",
        cobrandHeight: "Equal height",
      },
      colors: {
        logoTitle: "Logo colors",
        logoDesc:
          "Sampled directly from the logo. Reserved for the logo and illustrations, not for interface colors.",
        uiTitle: "Interface colors",
        uiDesc:
          "The monochrome palette used across the website, with Hijau Suika as the only accent. Brand Text is a darker green for text on light backgrounds.",
        copy: "Copy",
        copied: "Copied",
      },
      typography: {
        logoTitle: "Logo lettering",
        logoDesc:
          "The wordmark uses the crayon lettering of the DK Cool Crayon font. This font only appears inside the logo. Never retype the Suika Studio name in it; always use the logo files.",
        fontCredit: "DK Cool Crayon by Hanoded Fonts (David Kerkhoff)",
        uiTitle: "Interface fonts",
        uiDesc:
          "Geist Sans for all website text, with weight 450 for headings. Geist Mono for labels and code.",
        sample: "A creative developer studio",
        charsetTitle: "Characters",
        charsetDesc: "Geist Sans for text, Geist Mono for labels, technical numbers, and code.",
        weightsTitle: "Weights",
        weightsDesc:
          "Two weights are enough. Build hierarchy with size and color, not bold text.",
        weightRegular: "Regular 400 · body text",
        weightHeading: "Heading 450 · headings",
        hierarchyTitle: "Hierarchy",
        hierarchyDesc:
          "The order used across the website: a small mono label, a heading, a paragraph, then a button.",
        hierarchySample: {
          tag: "Featured Projects",
          title: "Work that people actually use",
          body: "Our experiments across web, IoT, infrastructure, and bots, built in the open for the community.",
          cta: "See our work",
        },
        dontsTitle: "Things to avoid",
        donts: [
          "Don't set headings in bold.",
          "Don't mix many typefaces.",
          "Don't set paragraphs in all caps.",
          "Don't use low-contrast text colors.",
          "Don't stretch or slant text.",
          "Don't use green for long paragraphs.",
        ],
      },
      naming: {
        desc:
          "When the logo isn't used, write our name as two words, each starting with a capital letter.",
        notes: [
          "Product names follow the same rule: Suika Bot, Fekk Saldo.",
          "The domain is always lowercase: suikastd.dev.",
          "All caps is only allowed in small mono-style labels.",
        ],
      },
      applications: {
        desc:
          "How the logo looks across different media. Use these as a reference for placement, size, and light or dark versions.",
        photos: {
          billboard: "Suika Studio digital billboard by a city road at dusk",
          posters: "A row of vertical Suika Studio logo posters on a wooden hoarding",
          sticker: "Watermelon logogram sticker on the laptop of someone working in a cafe",
          cobrand: "Suika Studio logo next to the logo for Indonesia's 80th Independence Day, over a keyboard photo",
          tote: "Canvas tote bag with the horizontal Suika Studio logo on a wooden table",
          shirt: "Person walking down a city street in a black tee with the Suika Studio logo on the chest",
          keychain: "A pile of acrylic keychains with the Suika Studio logo",
        },
      },
      downloads: {
        desc: "All files are PNG with a transparent background.",
        download: "Download",
        onLight: "For light backgrounds",
        onDark: "For dark backgrounds",
        moreFormats: "Need another format such as SVG or PDF? Reach us on GitHub or Instagram.",
      },
    },
  },
};
