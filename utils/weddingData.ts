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
      "Jln. Lama Tanjung Uban Tanjung Pinang, Desa Sri Bintan, Kecamatan Teluk Sebong, Kabupaten Bintan, Kampung Krabat, RT 02 / RW 01, No. 20 Gang Asoka",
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
    childOrder: "Putri Pertama dari",
    fatherName: "Bapak Jamaludin, anak dari Bapak Saiful",
    motherName: "Ibu Pristiwati",
    parentsLabel:
      "Putri Pertama dari Bapak Jamaludin, anak dari Bapak Saiful dan Ibu Pristiwati",
    city: "Pulau Bintan",
    instagram: "Melianis19",
    photo: "/aset_gambar/mempelai-bride.jpeg",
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
    photo: "/aset_gambar/mempelai-groom.jpeg",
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
        "Jln. Lama Tanjung Uban Tanjung Pinang, Desa Sri Bintan, Kecamatan Teluk Sebong, Kabupaten Bintan, Kampung Krabat, RT 02 / RW 01, No. 20 Gang Asoka",
      mapsUrl: "https://www.google.com/maps?q=1.119611,104.437889",
    },
    resepsi: {
      romanNumeral: "II",
      title: "RESEPSI",
      dayDate: "Sabtu, 26 Desember 2026",
      time: "13.00 WIB – Selesai",
      venue: "Kediaman Mempelai Wanita",
      address:
        "Jln. Lama Tanjung Uban Tanjung Pinang, Desa Sri Bintan, Kecamatan Teluk Sebong, Kabupaten Bintan, Kampung Krabat, RT 02 / RW 01, No. 20 Gang Asoka",
      mapsUrl: "https://www.google.com/maps?q=1.119611,104.437889",
    },
    mapsEmbedUrl:
      "https://www.google.com/maps?q=1.119611,104.437889&hl=id&z=16&output=embed",
    primaryVenueTitle: "Kediaman Mempelai Wanita",
    primaryLocationLabel:
      "Jln. Lama Tanjung Uban Tanjung Pinang, Desa Sri Bintan, Kecamatan Teluk Sebong, Kabupaten Bintan, Kampung Krabat, RT 02 / RW 01, No. 20 Gang Asoka",
    primaryMapsUrl: "https://www.google.com/maps?q=1.119611,104.437889",
  },

  // 4 Babak Love Story (sesuai koleksi foto asli Meli & Acok)
  loveStory: [
    {
      year: "Babak I",
      chapter: "Awal Kisah",
      title: "Awal Bertemu",
      description:
        "Dari pertemuan sederhana yang tak disangka, obrolan ringan dan senyum hangat perlahan menjadi awal dari cerita panjang yang selalu kami syukuri.",
      image: "/aset_gambar/story-awal-1.jpeg",
      images: [
        "/aset_gambar/story-awal-1.jpeg",
        "/aset_gambar/story-awal-2.jpeg",
        "/aset_gambar/story-awal-3.jpeg",
      ],
    },
    {
      year: "Babak II",
      chapter: "Tumbuh Bersama",
      title: "Waktu Pacaran",
      description:
        "Melewati hari demi hari penuh tawa, cerita sederhana di setiap sudut waktu, hingga saling menguatkan dan menemukan arti pulang yang sesungguhnya.",
      image: "/aset_gambar/story-pacaran-3.jpeg",
      images: [
        "/aset_gambar/story-pacaran-3.jpeg",
        "/aset_gambar/story-pacaran-2.jpeg",
        "/aset_gambar/story-pacaran-1.jpeg",
        "/aset_gambar/story-pacaran-4.jpeg",
        "/aset_gambar/story-pacaran-5.jpeg",
        "/aset_gambar/story-pacaran-6.jpeg",
        "/aset_gambar/story-pacaran-7.jpeg",
      ],
    },
    {
      year: "Babak III",
      chapter: "Ikatan Janji",
      title: "Waktu Lamaran",
      description:
        "Dengan restu hangat kedua keluarga besar, sebuah niat tulus pun diikat melalui cincin lamaran — melangkah lebih dekat menuju ikatan suci pernikahan.",
      image: "/aset_gambar/story-lamaran-4.jpeg",
      images: [
        "/aset_gambar/story-lamaran-4.jpeg",
        "/aset_gambar/story-lamaran-1.jpeg",
        "/aset_gambar/story-lamaran-2.jpeg",
        "/aset_gambar/story-lamaran-6.jpeg",
        "/aset_gambar/story-lamaran-5.jpeg",
        "/aset_gambar/story-lamaran-3.jpeg",
      ],
    },
    {
      year: "2026",
      chapter: "Babak IV",
      title: "Menuju Pernikahan",
      description:
        "Kini hari bahagia yang kami nantikan telah tiba. Dengan mengucap bismillah, kami siap merangkai babak baru kehidupan bersama dalam naungan cinta dan keberkahan.",
      image: "/aset_gambar/meliviki23.jpeg",
      images: [
        "/aset_gambar/meliviki23.jpeg",
        "/aset_gambar/meliviki11.jpeg",
        "/aset_gambar/meliviki15.jpeg",
        "/aset_gambar/meliviki6.jpeg",
      ],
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
        id: "bca-meli",
        bankName: "BANK BCA",
        bankLabel: "BCA",
        accountNumber: "8080 5919 01",
        rawAccountNumber: "8080591901",
        accountHolder: "Meliani Sukma",
      },
    ],
    physicalGift: {
      recipientName: "Meliani Sukma (Meli) & Vicky Delfian (Acok)",
      phone: "",
      address:
        "Jln. Lama Tanjung Uban Tanjung Pinang, Desa Sri Bintan, Kecamatan Teluk Sebong, Kabupaten Bintan, Kampung Krabat, RT 02 / RW 01, No. 20 Gang Asoka",
    },
  },

  // Penutup & Branding
  closing: {
    message:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Terima kasih telah menjadi bagian dari kisah indah kami.",
    brandLabel: "Maroon & Olive Botanical Edition",
    studioName: "Aksenraras & Subahgroup",
  },

  // Musik Latar (Kahitna - Sampai Nanti)
  musicSrc: "/aset_music/kahitna-sampai-nanti.mp3",
};
