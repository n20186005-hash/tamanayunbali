interface Operations {
  hours?: string;
  hoursSource?: string;
  fee?: string;
  feeSource?: string;
  rating?: { score: number; count: number; source: string; date: string };
}

export const operations: Partial<Record<string, Operations>> = {
  "sangeh-monkey-forest": {
    "hours": "Indonesia Travel mencantumkan 08.00–17.00 WITA setiap hari.",
    "hoursSource": "https://www.indonesia.travel/id/id/travel-ideas/adventure/yuk-melihat-habitat-ratusan-monyet-di-sangeh-monkey-forest-bali",
    "fee": "Domestik Rp15.000 dewasa dan Rp5.000 anak usia 3–10 tahun. Mancanegara Rp75.000 dewasa dan Rp50.000 anak usia 3–10 tahun.",
    "feeSource": "https://www.indonesia.travel/id/id/travel-ideas/adventure/yuk-melihat-habitat-ratusan-monyet-di-sangeh-monkey-forest-bali",
    "rating": {
      "score": 4.6,
      "count": 8658,
      "source": "https://mio.travel/p/sangeh-monkey-forest",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "nungnung-waterfall": {
    "hours": "08.00–18.00 WITA.",
    "hoursSource": "https://rutenaya.com/en/attractions/air-terjun-nungnung",
    "fee": "Tarif dewasa sejak 1 Januari 2026: Rp15.000 domestik dan Rp30.000 mancanegara.",
    "feeSource": "https://rutenaya.com/en/attractions/air-terjun-nungnung"
  },
  "museum-manusa-yadnya": {
    "hours": "Senin–Kamis 08.00–15.00 WITA; Jumat 08.00–12.30 WITA. Sabtu dan Minggu tutup.",
    "hoursSource": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Byadnya",
    "fee": "Gratis menurut jadwal Kementerian Kebudayaan.",
    "feeSource": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Byadnya"
  },
  "the-ogoh-ogoh-bali-museum": {
    "hours": "09.00–18.00 WITA setiap hari menurut listing Waze.",
    "hoursSource": "https://www.waze.com/live-map/directions/id/bali/the-ogoh-ogoh-bali-museum?to=place.ChIJa5VWJZc70i0R-2YvmAg9duA",
    "fee": "Galeri menerima sumbangan pengunjung.",
    "feeSource": "https://budayabali.com/the-ogoh-ogoh-bali-museum-integrating-with-balinese-culture-through-meaningful-art-exhibitions"
  },
  "tanah-lot": {
    "fee": "Wisatawan domestik Rp30.000 dewasa dan Rp20.000 anak usia 5–10 tahun. Mancanegara Rp75.000 dewasa dan Rp40.000 anak. Parkir motor Rp3.000 dan mobil Rp5.000.",
    "feeSource": "https://www.tanahlot.id/page/harga-tiket",
    "hours": "Untuk perjalanan pagi, jadwalkan tiba antara 07.00 dan 09.00 WITA. Panduan pengunjung mencantumkan waktu tutup 19.00 WITA.",
    "hoursSource": "https://tanahlot.org/hours-and-fees/"
  },
  "bali-botanic-garden": {
    "hours": "Senin–Jumat 08.00–16.00 WITA. Akhir pekan dan hari libur nasional 08.00–17.00 WITA.",
    "hoursSource": "https://kebunraya.id/r/bali/visitor-center",
    "fee": "Reguler Rp15.500 hari kerja atau Rp25.500 akhir pekan dan hari libur nasional. Bundel dengan shuttle Rp30.000 atau Rp40.000.",
    "feeSource": "https://kebunraya.id/r/bali/visitor-center"
  },
  "ulun-danu-beratan": {
    "fee": "Tarif sejak 1 Juli 2026: domestik Rp50.000 dewasa dan Rp25.000 anak; mancanegara Rp100.000 dewasa dan Rp75.000 anak.",
    "feeSource": "https://www.detik.com/bali/wisata/d-8541934/tiket-masuk-ulun-danu-beratan-naik-mulai-1-juli-2026-segini-harganya",
    "hours": "07.00–19.00 WITA menurut catatan kunjungan Roavina, 31 Agustus 2026.",
    "hoursSource": "https://roavina.com/en/indonesia/denpasar/ulun-danu-beratan-temple"
  },
  "lake-buyan": {
    "fee": "Gunakan pintu tepian yang dipilih dan pisahkan biaya akses, parkir, atau kegiatan yang ditawarkan penyedia setempat.",
    "feeSource": "https://sisparnas.kemenpar.go.id/p/17275"
  },
  "lake-tamblingan": {
    "fee": "Pembayaran kegiatan perahu ditanyakan di titik keberangkatan. Untuk jalan kaki, gunakan jalur darat yang dibuka untuk pengunjung.",
    "feeSource": "https://visitnorthbali.bulelengkab.go.id/informasi/detail?kode=34010101&slug=tamblingan-lake"
  },
  "jatiluwih": {
    "fee": "Rp25.000 dewasa dan Rp15.000 anak domestik; Rp75.000 dewasa dan Rp50.000 anak mancanegara. Tiket akses wisata mencakup jalur trekking sawah.",
    "feeSource": "https://jatiluwih.id/id/layanan-loket-tiket/"
  },
  "pura-luhur-batukaru": {
    "fee": "Siapkan uang tunai untuk sumbangan dan tanyakan peminjaman kain serta selendang di pintu.",
    "feeSource": "https://thebaliguideline.com/destination/tabanan/batukaru-temple"
  },
  "museum-subak-tabanan": {
    "hours": "08.00–16.30 WITA; Jumat sampai 12.30 WITA. Tutup pada hari libur nasional.",
    "hoursSource": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bsubak",
    "fee": "Profil Kementerian Kebudayaan mencantumkan Rp10.000 sebagai tarif kunjungan.",
    "feeSource": "https://museum.kemenbud.go.id/museum/profile/uptd%2Bmuseum%2Bsubak"
  },
  "bali-butterfly-park-tabanan": {
    "fee": "Gunakan loket taman di Wanasari untuk harga tiket dan hubungi taman melalui nomor yang terdaftar pada Perhimpunan Kebun Binatang Se-Indonesia.",
    "feeSource": "https://izaa.org/id/anggota/Bali"
  },
  "leke-leke-waterfall-bali": {
    "fee": "Panduan November 2026 mencantumkan Rp50.000 untuk akses air terjun. Wahana ayunan dibayar terpisah.",
    "feeSource": "https://ubudauthority.com/en/attractions/leke-leke-waterfall-bali"
  },
  "bali-museum-denpasar": {
    "fee": "Tarif lokal Rp25.000 dewasa dan Rp10.000 anak; tarif asing Rp50.000 dewasa dan Rp25.000 anak. Tarif yang dicantumkan untuk mahasiswa Rp5.000 dan pelajar Rp2.000. Foto pranikah memiliki tarif tersendiri.",
    "feeSource": "https://museumbali.nusaheritage.id/index.php",
    "rating": {
      "score": 4.3,
      "count": 3303,
      "source": "https://bali.live/places/bali-museum",
      "date": "Referensi dibaca 7 Desember 2026"
    },
    "hours": "07.30–15.30 WITA; Jumat 07.30–13.00 WITA. Tutup pada hari libur resmi.",
    "hoursSource": "https://museumbali.nusaheritage.id/index.php"
  },
  "bajra-sandhi-monument": {
    "hours": "Senin–Jumat 08.30–17.00 WITA; Sabtu–Minggu 09.30–17.00 WITA menurut Dinas Pariwisata Denpasar.",
    "hoursSource": "https://denpasartourism.com/id/destination/bajra-sandhi",
    "fee": "Kunjungan ke ruang diorama menggunakan tiket monumen; loket membedakan tarif umum dan pelajar.",
    "feeSource": "https://denpasartourism.com/id/destination/bajra-sandhi",
    "rating": {
      "score": 4.6,
      "count": 15824,
      "source": "https://disekitar.com/tempat-wisata/denpasar-kota/monumen-bajra-sandhi",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "lapangan-puputan-badung": {
    "fee": "Masuk ke lapangan gratis. Tiket Museum Bali di sebelahnya dibeli terpisah.",
    "feeSource": "https://denpasartourism.com/id/article/lapangan-puputan-badung",
    "rating": {
      "score": 4.7,
      "count": 4094,
      "source": "https://bali.live/places/lapangan-puputan-badung",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "pasar-badung": {
    "hours": "Gedung utama 08.00–17.00 WITA. Kuliner malam 15.30–23.00 WITA; pelataran 15.30–06.00 WITA.",
    "hoursSource": "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/pasar-badung",
    "fee": "Bayar barang dan makanan kepada pedagang. Bawa uang pecahan kecil bila berbelanja bahan pangan.",
    "feeSource": "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/pasar-badung"
  },
  "pasar-kumbasari": {
    "fee": "Bandingkan harga per barang atau per lembar kain di kios yang menjualnya.",
    "feeSource": "https://sisparnas.kemenpar.go.id/p/16372",
    "rating": {
      "score": 4.4,
      "count": 4097,
      "source": "https://www.instahop.com/hops/pasar-seni-kumbasari/",
      "date": "Referensi dibaca 7 Desember 2026"
    },
    "hours": "Panduan Pasar Seni Kumbasari mencantumkan 08.00–17.00 WITA untuk belanja kerajinan.",
    "hoursSource": "https://metroloka.com/bali/shops/pasar-kumbasari"
  },
  "taman-werdhi-budaya-art-centre-bali": {
    "fee": "Pertunjukan dan festival mengikuti ketentuan masuk tiap acara. Gunakan pengumuman penyelenggara untuk mengetahui panggung dan tiket.",
    "feeSource": "https://disbud.baliprov.go.id/kepegawaian/",
    "rating": {
      "score": 4.6,
      "count": 9772,
      "source": "https://www.instahop.com/hops/werdhi-budaya-art-centre/",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "pura-jagatnatha-denpasar": {
    "fee": "Ikuti petunjuk penerimaan pengunjung di gerbang, terutama jika datang saat upacara.",
    "feeSource": "https://ebooks.denpasartourism.com/pura-agung-jagatnata/"
  },
  "puri-saren-agung-ubud": {
    "hours": "07.00–17.00 WITA menurut catatan Maps 19 Oktober 2026 yang ditampilkan panduan Puri Saren.",
    "hoursSource": "https://palaceubud.com/en/",
    "fee": "Pertunjukan tari memiliki jadwal dan tiket tersendiri. Lihat pengumuman di pintu puri.",
    "feeSource": "https://palaceubud.com/en/",
    "rating": {
      "score": 4.3,
      "count": 20835,
      "source": "https://palaceubud.com/en/",
      "date": "Cuplikan 19 Oktober 2026"
    }
  },
  "pura-taman-saraswati-ubud": {
    "fee": "Tiket kunjungan Rp65.000 untuk dewasa dan Rp50.000 untuk anak. Tiket dan jadwal tari berlaku terpisah.",
    "feeSource": "https://ubudwaterpalace.com/visit-us",
    "rating": {
      "score": 4.2,
      "count": 5322,
      "source": "https://bali.live/places/saraswati-temple",
      "date": "Referensi dibaca 7 Desember 2026"
    },
    "hours": "Sabtu–Kamis 08.00–19.30 WITA; Jumat 08.00–21.30 WITA. Tutup saat Nyepi dan ketika kompleks digunakan untuk upacara tertutup.",
    "hoursSource": "https://ubudwaterpalace.com/"
  },
  "agung-rai-museum-of-art": {
    "hours": "09.00–18.00 WITA setiap hari menurut Indonesia Travel.",
    "hoursSource": "https://www.indonesia.travel/id/id/travel-ideas/heritage/mau-liat-karya-karya-keren-kunjungi-5-museum-dan-galeri-seni-di-bali-ini",
    "fee": "Rp150.000 per orang menurut Indonesia Travel, termasuk minuman dan buku panduan.",
    "feeSource": "https://www.indonesia.travel/id/id/travel-ideas/heritage/mau-liat-karya-karya-keren-kunjungi-5-museum-dan-galeri-seni-di-bali-ini",
    "rating": {
      "score": 4.5,
      "count": 1583,
      "source": "https://bali.live/places/arma-art-museum",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "neka-art-museum": {
    "hours": "09.00–17.00 WITA menurut situs museum.",
    "hoursSource": "https://nekaartmuseum.com/plan-your-visits-nam/",
    "fee": "Rp150.000 dewasa; Rp75.000 untuk anak usia 6–12 tahun dan pelajar yang menunjukkan kartu identitas.",
    "feeSource": "https://nekaartmuseum.com/"
  },
  "blanco-renaissance-museum": {
    "hours": "09.00–17.00 WITA menurut profil Kementerian Kebudayaan.",
    "hoursSource": "https://museum.kemenbud.go.id/museum/profile/the%2Bblanco%2Brenaissance%2Bmuseum",
    "fee": "Profil museum mencantumkan Rp30.000 sebagai tarif; tanyakan kategori pengunjung di loket.",
    "feeSource": "https://museum.kemenbud.go.id/museum/profile/the%2Bblanco%2Brenaissance%2Bmuseum"
  },
  "campuhan-ridge-walk": {
    "hours": "Jalur terbuka sepanjang hari. Berjalan pada siang hari atau saat cahaya masih cukup.",
    "hoursSource": "https://ubudauthority.com/en/attractions/campuhan-ridge-walk",
    "fee": "Gratis untuk jalur jalan kaki. Parkir sekitar pintu masuk mengikuti ketentuan setempat.",
    "feeSource": "https://ubudauthority.com/en/attractions/campuhan-ridge-walk",
    "rating": {
      "score": 4.3,
      "count": 18394,
      "source": "https://bali.live/places/campuhan-ridge-walk",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "goa-gajah-bali": {
    "fee": "Tarif dalam Perda Gianyar: domestik Rp30.000 dewasa dan Rp15.000 anak; mancanegara Rp50.000 dewasa dan Rp25.000 anak.",
    "feeSource": "https://aset5.gianyarkab.go.id/jdih_gianyar/2025/9/11/2023pd5104007_lampiran.pdf#page=130",
    "rating": {
      "score": 4.2,
      "count": 10646,
      "source": "https://dotryvisit.com/ubud/p/goa-gajah-wskf",
      "date": "Cuplikan November 2026"
    },
    "hours": "08.00–17.00 WITA setiap hari.",
    "hoursSource": "https://atourin.com/destination/bali/goa-gajah"
  },
  "tirta-empul-bali": {
    "hours": "08.00–18.00 WITA setiap hari menurut Indonesia Travel.",
    "hoursSource": "https://www.indonesia.travel/id/id/travel-ideas/pilgrimage/pura-tirta-empul",
    "fee": "Tarif dalam Perda Gianyar: domestik Rp30.000 dewasa dan Rp15.000 anak; mancanegara Rp50.000 dewasa dan Rp25.000 anak.",
    "feeSource": "https://aset5.gianyarkab.go.id/jdih_gianyar/2025/9/11/2023pd5104007_lampiran.pdf#page=130",
    "rating": {
      "score": 4.6,
      "count": 31111,
      "source": "https://www.google.com/maps/search/Tirta%2BEmpul%2BTemple%2C%2BUbud%2C%2BIndonesia",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  },
  "gunung-kawi-tampaksiring": {
    "fee": "Tarif dalam Perda Gianyar: domestik Rp30.000 dewasa dan Rp15.000 anak; mancanegara Rp50.000 dewasa dan Rp25.000 anak.",
    "feeSource": "https://aset5.gianyarkab.go.id/jdih_gianyar/2025/9/11/2023pd5104007_lampiran.pdf#page=130",
    "rating": {
      "score": 4.7,
      "count": 406,
      "source": "https://evendo.com/locations/indonesia/bali/landmark/candi-tebing-gunung-kawi",
      "date": "Referensi dibaca 7 Desember 2026"
    },
    "hours": "08.00–18.00 WITA setiap hari.",
    "hoursSource": "https://bobobox.com/blog/id/gunung-kawi-tampaksiring/"
  },
  "tegenungan-waterfall": {
    "hours": "06.30–18.30 WITA setiap hari.",
    "hoursSource": "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/tegenungan-waterfall",
    "fee": "Rp30.000 usia 10 tahun ke atas; Rp15.000 usia 5–9 tahun.",
    "feeSource": "https://www.indonesia.travel/id/id/destination/bali-nusa-tenggara/bali/tegenungan-waterfall"
  },
  "tegallalang-rice-terrace": {
    "fee": "Rute dan fasilitas komersial seperti ayunan memiliki ketentuan biaya masing-masing. Pilih pintu sesuai jalur yang hendak ditempuh.",
    "feeSource": "https://welcome-in-bali.com/visiting-tegallalang-rice-terrace/",
    "hours": "Listing Teras Sawah Tegalalang mencantumkan 08.00–18.00 WITA. Gunakan jadwal pintu yang dipilih untuk masuk ke jalur sawah.",
    "hoursSource": "https://www.tripadvisor.co.id/Attraction_Review-g608497-d1515658-Reviews-Tegalalang_Rice_Terrace-Tegalalang_Gianyar_Regency_Bali.html"
  },
  "pura-batuan-bali": {
    "fee": "Beli tiket kunjungan di pintu kompleks Banjar Pekandelan. Ikuti arahan petugas mengenai kain dan selendang.",
    "feeSource": "https://sisparnas.kemenpar.go.id/p/12553",
    "rating": {
      "score": 4.5,
      "count": 4451,
      "source": "https://bali.live/places/batuan-temple",
      "date": "Referensi dibaca 7 Desember 2026"
    },
    "hours": "09.00–17.00 WITA menurut panduan pengunjung.",
    "hoursSource": "https://www.havehalalwilltravel.com/id/aktivitas/ramah-muslim/pura-puseh-desa-batuan"
  },
  "bali-bird-park": {
    "hours": "09.00–17.30 WITA setiap hari menurut FAQ taman.",
    "hoursSource": "https://www.dev.balibirdpark.com/faq/",
    "fee": "Pilih tanggal dan kategori tiket di situs Bali Bird Park. Pemandu rombongan dapat menyusun urutan zona berdasarkan jadwal sesi.",
    "feeSource": "https://www.balibirdpark.com/find-us/",
    "rating": {
      "score": 4.6,
      "count": 14462,
      "source": "https://bali.live/places/bali-bird-park",
      "date": "Referensi dibaca 7 Desember 2026"
    }
  }
};
