// ============================================================================
// DATA KLIEN UNDANGAN PERNIKAHAN (MAROON & OLIVE EDITION — MELI & ACOK)
// ============================================================================

export const WEDDING_DATA = {
  // Identitas Ringkas
  coupleShort: "Meli & Acok",
  coupleInitials: "M & A",
  monogramLeft: "M",
  monogramRight: "A",
  shortDate: "26 . 12 . 2026",
  fullDateDisplay: "SABTU, 26 DESEMBER 2026",
  romanDate: "XXVI · XII · MMXXVI",
  yearOnly: "2026",
  eventIsoDate: "2026-12-26T09:00:00+07:00", // WIB (+07:00)

  // Data Google Calendar (Format UTC: WIB - 7 jam -> 09:00 - 17:00 WIB)
  calendar: {
    title: "The Wedding of Meli & Acok",
    details:
      "Undangan Pernikahan Meliani Sukma (Meli) & Vicky Delfian (Acok). Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kehormatan bagi kami.",
    location:
      "Jl. Tanjung Uban, RT 02 / RW 01, No. 20 Gang Asoka, Sri Bintan, Teluk Sebong, Pulau Bintan",
    datesUtc: "20261226T020000Z/20261226T100000Z",
  },

  // Kutipan Ayat / Quote
  quote: {
    text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "Q.S. Ar-Rum : 21",
  },

  // Data Mempelai Wanita
  bride: {
    nickname: "Meli",
    fullName: "Meliani Sukma",
    childOrder: "Putri Pertama dari pasangan",
    fatherName: "Bapak Jamaludin, Bapak Saiful",
    motherName: "Ibu Pristiwati",
    city: "Pulau Bintan",
    instagram: "Melianis19",
    photo: "/aset_gambar/meliviki18.jpeg",
  },

  // Data Mempelai Pria
  groom: {
    nickname: "Acok",
    fullName: "Vicky Delfian",
    childOrder: "Putra Kedua dari 6 saudara laki-laki, pasangan",
    fatherName: "Bapak Ridwan",
    motherName: "Ibu Sapinah",
    city: "Pulau Bintan",
    instagram: "aacok_",
    photo: "/aset_gambar/meliviki1.jpeg",
  },

  // Jadwal Acara
  events: {
    akad: {
      romanNumeral: "I",
      title: "AKAD NIKAH",
      dayDate: "Sabtu, 26 Desember 2026",
      time: "09.00 WIB – Selesai",
      venue: "Kediaman Mempelai Wanita",
      address:
        "Jl. Tanjung Uban, RT 02 / RW 01, No. 20 Gang Asoka, Sri Bintan, Teluk Sebong, Pulau Bintan",
      mapsUrl:
        "https://maps.google.com/?q=Gang+Asoka+Sri+Bintan+Teluk+Sebong+Pulau+Bintan",
    },
    resepsi: {
      romanNumeral: "II",
      title: "RESEPSI",
      dayDate: "Sabtu, 26 Desember 2026",
      time: "13.00 WIB – Selesai",
      venue: "Kediaman Mempelai Wanita",
      address:
        "Jl. Tanjung Uban, RT 02 / RW 01, No. 20 Gang Asoka, Sri Bintan, Teluk Sebong, Pulau Bintan",
      mapsUrl:
        "https://maps.google.com/?q=Gang+Asoka+Sri+Bintan+Teluk+Sebong+Pulau+Bintan",
    },
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Sri+Bintan,+Teluk+Sebong,+Kabupaten+Bintan,+Kepulauan+Riau&hl=id&z=15&output=embed",
    primaryVenueTitle: "Kediaman Mempelai Wanita",
    primaryLocationLabel:
      "Jl. Tanjung Uban, RT 02 / RW 01, No. 20 Gang Asoka, Sri Bintan, Teluk Sebong, Pulau Bintan",
    primaryMapsUrl:
      "https://maps.google.com/?q=Gang+Asoka+Sri+Bintan+Teluk+Sebong+Pulau+Bintan",
  },

  // 4 Babak Love Story
  loveStory: [
    {
      year: "2021",
      chapter: "Babak I",
      title: "Pertemuan Pertama",
      description:
        "Di sebuah sore yang teduh, percakapan sederhana pertama kami mengalir begitu alami — seakan waktu sengaja melambat untuk mempertemukan dua hati.",
      image: "/aset_gambar/meliviki6.jpeg",
    },
    {
      year: "2023",
      chapter: "Babak II",
      title: "Tumbuh Bersama",
      description:
        "Melewati musim demi musim dengan tawa, perjalanan kecil, dan saling menguatkan dalam setiap langkah hingga menemukan makna pulang yang sesungguhnya.",
      image: "/aset_gambar/meliviki15.jpeg",
    },
    {
      year: "2025",
      chapter: "Babak III",
      title: "Janji & Lamaran",
      description:
        "Diiringi doa hangat kedua keluarga besar, sebuah niat tulus pun diikrarkan untuk melangkah lebih dekat menuju ikatan suci dengan penuh syukur.",
      image: "/aset_gambar/meliviki11.jpeg",
    },
    {
      year: "2026",
      chapter: "Babak IV",
      title: "Menuju Pernikahan",
      description:
        "Kini kami bersiap memulai babak baru bersama keluarga dan orang-orang terdekat dalam naungan cinta dan keberkahan.",
      image: "/aset_gambar/meliviki23.jpeg",
    },
  ],

  // Amplop Digital & Alamat Kirim Kado
  gifts: {
    introText:
      "Doa restu Bapak/Ibu/Saudara/i merupakan karunia yang sangat berarti bagi kami. Namun apabila memberi merupakan ungkapan tanda kasih, Anda dapat menyampaikannya melalui:",
    accounts: [
      {
        id: "bca",
        bankName: "BANK BCA",
        bankLabel: "BCA",
        accountNumber: "8080 5766 00",
        rawAccountNumber: "8080576600",
        accountHolder: "Viki Delfian",
      },
      {
        id: "mandiri",
        bankName: "BANK MANDIRI",
        bankLabel: "Mandiri",
        accountNumber: "1090 0262 20046",
        rawAccountNumber: "1090026220046",
        accountHolder: "Meliani Sukma",
      },
    ],
    physicalGift: {
      recipientName: "Meliani Sukma (Meli) & Vicky Delfian (Acok)",
      phone: "",
      address:
        "Jl. Tanjung Uban, RT 02 / RW 01, No. 20 Gang Asoka, Sri Bintan, Teluk Sebong, Pulau Bintan",
    },
  },

  // Penutup & Branding
  closing: {
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Terima kasih telah menjadi bagian dari kisah indah kami.",
    brandLabel: "Maroon & Olive Botanical Edition",
    studioName: "Aksenraras & Subahgroup",
  },

  // Musik Latar
  musicSrc: "/aset_music/wedding-theme.mp3",
};
