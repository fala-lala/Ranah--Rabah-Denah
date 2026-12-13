/*
 * DATA GEDUNG RANAH (RABA DENAH)
 * Lantai 1 - 5 & Jalur Evakuasi
 */

const DATA_RANAH = {
    info_sistem: {
        nama: 'RANAH',
        sub: 'Raba Denah Digital',
        slogan: 'Kenali Gedung, Temukan Ruangan, Lebih Mandiri'
    },

    // Titik lokasi papan denah berada (bisa diganti lewat URL ?dari=...)
    titik_awal: {
        'lobi-1': 'Lobi Utama Lantai 1 (Titik Anda di Sini)',
        'kiosk': 'Lobi Utama Lantai 1 (Titik Anda di Sini)'
    },

    // Daftar Lantai 1 - 5 beserta ruangan dan langkah panduannya
    gedung: {
        '1': {
            nama_lantai: 'Lantai 1',
            keterangan: 'Lobi Utama, Toilet Disabilitas, Perpustakaan, Musala, dan Ruang 101',
            ruangan: {
                'toilet': {
                    nama: 'Toilet Disabilitas',
                    langkah: [
                        'Berdirilah membelakangi papan denah Ranah di Lobi Utama.',
                        'Berjalan lurus sekitar dua puluh langkah. Di sebelah kiri Anda ada dinding dengan jalur pemandu di lantai.',
                        'Ikuti jalur pemandu sampai ujung lorong, lalu belok kanan.',
                        'Toilet ada di sisi kiri, sekitar sepuluh langkah dari belokan. Raba papan nama Braille di samping pintu.'
                    ]
                },
                'perpustakaan': {
                    nama: 'Perpustakaan',
                    langkah: [
                        'Berdirilah membelakangi papan denah Ranah.',
                        'Berjalan lurus sekitar lima belas langkah sampai bertemu tangga kecil di depan Anda.',
                        'Belok kiri, lalu jalan sekitar delapan langkah.',
                        'Pintu perpustakaan ada di sebelah kanan. Pintunya kaca geser.'
                    ]
                },
                'musala': {
                    nama: 'Musala',
                    langkah: [
                        'Berdirilah membelakangi papan denah Ranah.',
                        'Belok kanan, lalu berjalan lurus sekitar dua belas langkah mengikuti dinding di sisi kanan.',
                        'Di ujung dinding ada rak sepatu. Musala tepat di sebelahnya.'
                    ]
                },
                'ruang-101': {
                    nama: 'Ruang 101',
                    langkah: [
                        'Berdirilah membelakangi papan denah Ranah.',
                        'Berjalan lurus sekitar dua puluh langkah, lalu belok kiri di ujung lorong.',
                        'Ruang 101 adalah pintu pertama di sebelah kanan.'
                    ]
                }
            }
        },
        '2': {
            nama_lantai: 'Lantai 2',
            keterangan: 'Ruang Administrasi dan Ruang Pelayanan',
            ruangan: {
                'administrasi': {
                    nama: 'Ruang Administrasi',
                    langkah: [
                        'Dari papan denah Ranah, berjalan lurus sepuluh langkah lalu belok kiri menuju area Lift.',
                        'Masuk ke dalam lift dan tekan tombol angka 2. Tombol memiliki huruf Braille di sebelahnya.',
                        'Keluar dari lift di Lantai 2, belok kanan dan berjalan lurus delapan langkah.',
                        'Pintu Ruang Administrasi berada di sisi kiri Anda.'
                    ]
                }
            }
        },
        '3': {
            nama_lantai: 'Lantai 3',
            keterangan: 'Ruang Rapat Utama',
            ruangan: {
                'ruang-rapat': {
                    nama: 'Ruang Rapat Utama',
                    langkah: [
                        'Menuju ke area Lift di sisi kiri lobi, lalu naik ke Lantai 3.',
                        'Keluar dari lift di Lantai 3, belok kiri dan ikuti jalur pemandu sejauh sepuluh langkah.',
                        'Pintu ganda Ruang Rapat Utama berada di sebelah kanan Anda.'
                    ]
                }
            }
        },
        '4': {
            nama_lantai: 'Lantai 4',
            keterangan: 'Ruang Arsip dan Dokumentasi',
            ruangan: {
                'ruang-arsip': {
                    nama: 'Ruang Arsip',
                    langkah: [
                        'Menuju ke area Lift di sisi kiri lobi, lalu naik ke Lantai 4.',
                        'Keluar dari lift di Lantai 4, berjalan lurus delapan langkah.',
                        'Pintu Ruang Arsip berada tepat di depan Anda.'
                    ]
                }
            }
        },
        '5': {
            nama_lantai: 'Lantai 5',
            keterangan: 'Aula Serbaguna',
            ruangan: {
                'aula': {
                    nama: 'Aula Serbaguna',
                    langkah: [
                        'Menuju ke area Lift di sisi kiri lobi, lalu naik ke Lantai 5.',
                        'Keluar dari lift di Lantai 5, belok kanan dan berjalan lurus enam langkah.',
                        'Pintu utama Aula Serbaguna berada di sebelah kiri Anda.'
                    ]
                }
            }
        }
    },

    // Rute Khusus Jalur Evakuasi & Titik Kumpul
    rute_evakuasi: {
        nama: 'Jalur Evakuasi & Titik Kumpul',
        langkah: [
            'Tetap tenang. Jangan menggunakan lift saat keadaan darurat.',
            'Dari papan denah Ranah di Lantai 1, hadap ke kanan dan ikuti jalur pemandu lurus sejauh lima belas langkah menuju pintu keluar darurat.',
            'Dorong palang pintu darurat ke arah luar.',
            'Berjalan lurus menyusuri jalur luar sejauh dua puluh langkah ke area halaman terbuka. Anda telah sampai di Titik Kumpul.'
        ]
    }
};