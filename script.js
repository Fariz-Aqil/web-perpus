document.addEventListener("DOMContentLoaded", function () {
  
  // Data posting/buku (Pastikan semua data Anda memiliki properti 'category' dan 'bookLink' yang relevan)
  const posts = [
    {
      id: "post-1",
      title: "SISTEM OPERASI DAN UTILITY",
      date: "Maya Utami Dewi S.Kom, M.Kom.",
      summary: "Buku 'Sistem Operasi dan Utility' ini berfungsi sebagai panduan fundamental untuk memahami dan menguasai konsep dasar ilmu Sistem Operasi (SO) dan Utility.",
      image: "SISTEM OPERASI DAN UTILITY.jpg",
      category: "Teknologi",
      isRecommended: false, 
      bookLink: "admin,+Sistem+Operasi+-+Fix (1).pdf",
      pengarang: "Maya Utami Dewi S.Kom, M.Kom.", // Data Pengarang
      penerbit: "YAYASAN PRIMA AGUS TEKNIK",                  // Data Penerbit
      tahunTerbit: 2021,                          // Data Tahun Terbit
      tebalBuku: "221 halaman",                   // Data Tebal Buku
      sinopsis: "Buku 'Sistem Operasi dan Utility' ini berfungsi sebagai panduan fundamental untuk memahami dan menguasai konsep dasar ilmu Sistem Operasi (SO) dan Utility. Sistem Operasi didefinisikan sebagai perangkat lunak kompleks yang berperan sebagai perantara antara pengguna dan perangkat keras komputer.", 
      content: `Buku ini berjudul Sistem Operasi dan Utility dan ditulis oleh Maya Utami Dewi, S.Kom, M.Kom. Buku ini diterbitkan oleh Yayasan Prima Agus Teknik , dengan tanggal pengantar yang tercantum adalah April 2021 di Semarang. Buku ini memiliki kode ISBN 9786236 141359. Total halaman dalam dokumen ini mencapai 221 halaman, dengan bab terakhir (Bab XIII) berakhir di halaman 219 dan diikuti oleh Daftar Pustaka. Distributor tunggal buku ini adalah UNIVERSITAS STEKOM. Tujuan utama penyusunan buku ini adalah untuk memudahkan mahasiswa dalam memahami dan menguasai dasar ilmu mengenai Sistem Operasi & Utility.<br>`
    },

    {
      id: "post-2",
      title: "HTML, CSS dan Javascript",
      date: "Muhammad Sholikhan, S.Kom., M.Kom.",
      summary: "Buku ini merupakan panduan fundamental yang ditujukan bagi siapa pun yang ingin membuat sebuah website.",
      image: "html,css,js.png",
      category: "Teknologi",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/731110965/HTML-CSS-dan-Javascript-Muhammad-Sholikhan-S-Kom-M-Kom-SFILE-MOBI",
      pengarang: "Muhammad Sholikhan, S.Kom., M.Kom.", // Data Pengarang
      penerbit: "Yayasan Prima Agus Teknik",                  // Data Penerbit
      tahunTerbit: 2022,                          // Data Tahun Terbit
      tebalBuku: "325 halaman",                   // Data Tebal Buku
      sinopsis: "Buku ini merupakan panduan fundamental yang ditujukan bagi siapa pun yang ingin membuat sebuah website. Penulis menyajikan materi berdasarkan premis bahwa sebuah website yang profesional dan interaktif harus menggabungkan tiga bahasa pemrograman utama yang bekerja secara sinergis.", 
      content: `Buku ini merupakan panduan teknis yang berjudul HTML, CSS dan Javascript, ditulis oleh Muhammad Sholikhan, S.Kom., M.Kom.. Buku ini diterbitkan oleh Yayasan Prima Agus Teknik dan didistribusikan oleh Universitas STEKOM. 
                Tujuan utamanya adalah menjadi panduan bagi pembaca yang ingin memulai membuat website, dengan fokus pada tiga pilar utama frontend development: HTML (sebagai kerangka), CSS (untuk tampilan dan desain), dan JavaScript (untuk interaktivitas atau logika). 
                Buku ini menekankan pada aturan penulisan coding yang benar dan cara menghubungkan ketiga bahasa pemrograman tersebut. Dengan perkiraan total sekitar 325 halaman, buku ini menjadi referensi yang komprehensif untuk membangun fondasi pemrograman web yang kuat.`
    },

     {
      id: "post-3",
      title: "Buku Ajar Jaringan Komputer",
      date: "12 orang (Akademisi dari berbagai universitas)",
      summary: "Buku Ajar Jaringan Komputer ini adalah panduan komprehensif yang menjelajahi ilmu jaringan komputer, yang saat ini telah menjadi fondasi utama dalam revolusi teknologi informasi modern.",
      image: "jaringan komputer.png",
      category: "Teknologi",
      isRecommended: false, 
      bookLink: "BukuAjarJaringanKomputerSonpedia.pdf",
      pengarang: "12 orang (Akademisi dari berbagai universitas)", // Data Pengarang
      penerbit: "PT. Sonpedia Publishing Indonesia",                  // Data Penerbit
      tahunTerbit: 2024,                          // Data Tahun Terbit
      tebalBuku: "189 halaman",                   // Data Tebal Buku
      sinopsis: `Buku Ajar Jaringan Komputer ini adalah panduan komprehensif yang menjelajahi ilmu jaringan komputer, yang saat ini telah menjadi fondasi utama dalam revolusi teknologi informasi modern. Ditujukan sebagai panduan mengajar untuk perguruan tinggi, 
                  buku ini menguraikan kompleksitas jaringan mulai dari konsep dasar hingga teknologi terkini.`, 
      content: `Buku ini berjudul BUKU AJAR JARINGAN KOMPUTER dan merupakan karya kolaboratif dari Tim Penulis yang terdiri dari dua belas akademisi di bidang ilmu komputer. Diterbitkan oleh PT. Sonpedia Publishing Indonesia yang berlokasi di Kota Jambi, buku ini dirilis sebagai Cetakan Pertama pada Januari 2024. 
                Buku ini memiliki kode ISBN 978-623-8483-60-0. Sebagai buku ajar, tujuannya adalah menjadi panduan komprehensif bagi pendidik dan mahasiswa dalam mata kuliah jaringan komputer, mencakup fondasi dasar, model OSI/TCP/IP, hingga topik teknis seperti Subnetting, Routing, VLAN, dan teknologi Wireless LAN. 
                Total halamannya mencapai 189 halaman (hingga bagian Tentang Penulis).`
    },

    {
      id: "post-4",
      title: "Seporsi Mie Ayam Sebelum Mati",
      date: "Brian Khrisna",
      summary: "Ale, seorang lelaki berusia 37 tahun yang didiagnosa mengidap depresi akut ingin mengakhiri hidupnya. Ale merasa tak pernah bisa memilih sesuatu atas kehendaknya sendiri. Namun sebelum mati, ia ingin makan seporsi mie ayam terakhirnya.",
       image: "seporsi mie ayam.jpg",
      category: "Novel",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/911270522/Seporsi-Mie-Ayam-Sebelum-Mati-Brian-Khrisna",
      pengarang: "Brian Khrisna", // Data Pengarang
      penerbit: "Grasindo",                  // Data Penerbit
      tahunTerbit: 2025,                          // Data Tahun Terbit
      tebalBuku: "220 halaman",                   // Data Tebal Buku
      sinopsis: `Ale, seorang lelaki berusia 37 tahun yang didiagnosa mengidap depresi akut ingin mengakhiri hidupnya. Ale merasa tak pernah bisa memilih sesuatu atas kehendaknya sendiri. Namun sebelum mati, ia ingin makan seporsi mie ayam terakhirnya, setidaknya itu adalah keputusan yang ia ambil atas kehendaknya sendiri. Blurb: Seperti malam-malam lain, aku pulang selepas lembur. Orang-orang di kantor yang sudah menikah, mereka akan pulang ke keluarganya masing-masing. Sementara aku yang tidak punya siapa-siapa ini, sekarang masih duduk sendirian di parkiran mobil yang sudah lengang, bersama sebotol bir, rokok murah, dan sepotong kue ulang tahunku sendiri yang kubeli dari toko manisan dekat kantor.<br><br>
                 Aku takut kalau ternyata selama ini aku tidak pernah berhasil menjalani hidup seperti sebagaimana seharusnya. Di kepalaku sekarang, pertanyaan ini semakin lama semakin membesar. “Pantaskah hidup ini kulanjutkan?”<br><br>
                 Aku tidak tahu harus menjawab apa. Yang aku tahu, aku ingin mengakhiri hidup ini. Aku sudah tidak sanggup lagi menanggung beban yang terasa semakin berat ini sendirian. Aku ingin mati.<br><br>
                 Tapi sebelum itu, aku ingin makan seporsi mie ayam dulu. Mie ayam kesukaanku.<br>`, 
      content: `"Seporsi Mie Ayam Sebelum Mati" adalah novel karya Brian Khrisna yang mengangkat isu kesehatan mental, khususnya tentang depresi dan perundungan, dengan sentuhan yang akrab dan menggugah hati.`
    },

    {
      id: "post-5",
      title: "Teka-Teki Rumah Aneh",
      date: "Uketsu",
      summary: "Seorang kenalan ingin membeli rumah seken di Tokyo dan memperlihatkan denah rumahnya padaku karena merasa ada yang ganjil. Sekilas, rumah ini kelihatan seperti rumah-rumah lain pada umumnya dengan interior yang luas dan terang.",
       image: "rumah.avif",
      category: "Novel",
      isRecommended: false, 
      bookLink: "https://id.scribd.com/document/710317404/Teka-Teki-Rumah-Aneh",
      pengarang: "Uketsu", // Data Pengarang
      penerbit: "Gramedia Pustaka Utama",                  // Data Penerbit
      tahunTerbit: 2023,                          // Data Tahun Terbit
      tebalBuku: "224 halaman",                   // Data Tebal Buku
      sinopsis: `Seorang kenalan ingin membeli rumah seken di Tokyo dan memperlihatkan denah rumahnya padaku karena merasa ada yang ganjil. 
                 Sekilas, rumah ini kelihatan seperti rumah-rumah lain pada umumnya dengan interior yang luas dan terang. 
                 Namun, ketika mencermatinya baik-baik, aku mendapati bahwa memang ada keanehan di sana-sini. Keanehan demi keanehan itu bertumpuk, kemudian terjalin membentuk satu “kenyataan”. 
                 Kenyataan yang teramat sangat mengerikan, dan sama sekali tidak ingin kupercaya.<br><br>`, 
      content: `Uketsu (雨穴) adalah pengarang kisah horor yang aktif menulis di internet, juga seorang YouTuber yang populer.`
    },

    {
      id: "post-6",
      title: "Laut Bercerita",
      date: "Leila S. Chudori",
      summary: "Novel 'Laut Bercerita' adalah fiksi sejarah yang berlatar belakang masa genting Indonesia menjelang dan sesudah tahun 1998, yaitu periode akhir Orde Baru dan awal Reformasi.",
       image: "laut bercerita.jpg",
      category: "Novel",
      isRecommended: false, 
      bookLink: "pdfcoffee_com_sb-laut-bercerita-leila-s-chudoripdf-pdf-free.pdf",
      pengarang: "Leila S. Chudori", // Data Pengarang
      penerbit: "Kepustakaan Populer Gramedia",                  // Data Penerbit
      tahunTerbit: 2017,                          // Data Tahun Terbit
      tebalBuku: "394 halaman",                   // Data Tebal Buku
      sinopsis: `Novel "Laut Bercerita" adalah fiksi sejarah yang berlatar belakang masa genting Indonesia menjelang dan sesudah tahun 1998, 
                 yaitu periode akhir Orde Baru dan awal Reformasi. Novel ini menyoroti isu sensitif mengenai penghilangan paksa aktivis pro-demokrasi di masa tersebut.`, 
      content: `Novel "Laut Bercerita" karya Leila S. Chudori adalah sebuah karya fiksi sejarah yang bergenre misteri, roman, dan politik. 
                Novel ini secara mendalam membahas peristiwa sensitif dalam sejarah Indonesia, yaitu tentang penghilangan paksa aktivis pro-demokrasi di masa akhir Orde Baru hingga tahun 1998. 
                Kisah ini diceritakan dari dua sudut pandang: Biru Laut, seorang aktivis yang mengalami penyiksaan dan penghilangan, serta Asmara Jati (Rasti), adik Laut, 
                yang harus menghadapi trauma dan ketidakpastian abadi mencari kakaknya yang hilang. Novel yang diterbitkan oleh Kepustakaan Populer Gramedia (KPG) ini diakui karena kepiawaiannya dalam merekam persahabatan, 
                idealisme, dan pengorbanan para pemuda yang berjuang melawan kediktatoran, sekaligus menyoroti dampak traumatis yang dialami oleh keluarga korban.`
    },

    {
      id: "post-7",
      title: "STEPHEN HAWKING: Sejarah Singkat Waktu",
      date: "Stephen Hawking",
      summary: "Buku ini merupakan karya masterpiece dari fisikawan teoretis terkemuka, Stephen Hawking, yang ditulis dengan tujuan untuk menjelaskan konsep-konsep paling kompleks dalam kosmologi modern kepada pembaca umum tanpa perlu memahami persamaan matematika yang rumit.",
       image: "stephen hawking.jpg",
      category: "ilmu-pengetahuan",
      isRecommended: false, 
      bookLink: "https://id.scribd.com/document/673207027/A-Brief-History-of-Time",
      pengarang: "Stephen Hawking", // Data Pengarang
      penerbit: "Gramedia Pustaka Utama",                  // Data Penerbit
      tahunTerbit: 2017,                          // Data Tahun Terbit
      tebalBuku: "292 halaman",                   // Data Tebal Buku
      sinopsis: `Buku ini merupakan karya masterpiece dari fisikawan teoretis terkemuka, Stephen Hawking, yang ditulis dengan tujuan untuk menjelaskan konsep-konsep paling kompleks dalam kosmologi modern kepada pembaca umum tanpa perlu memahami persamaan matematika yang rumit.<br><br>
                 Hawking mengajak pembaca dalam sebuah perjalanan intelektual melintasi sejarah alam semesta, mulai dari momen penciptaan, yaitu Dentuman Besar (Big Bang), hingga potensi akhirnya. Ia membahas bagaimana pemahaman kita tentang ruang dan waktu telah berkembang, dimulai dari pandangan Aristoteles dan Newton hingga Teori Relativitas Umum karya Albert Einstein.<br><br>`, 
      content: `Buku ini merupakan karya fenomenal dalam genre Sains Populer dan Kosmologi yang ditulis oleh Stephen Hawking. Karya aslinya pertama kali diterbitkan pada tahun 1988. Di Indonesia, buku ini diterbitkan oleh Gramedia Pustaka Utama (GPU). 
                Tujuan utama penulisannya adalah menjelaskan konsep-konsep kompleks seperti Lubang Hitam, Teori Relativitas, Dentuman Besar, dan upaya mencari Teori Segalanya, kepada pembaca umum tanpa memerlukan latar belakang fisika yang mendalam. 
                Mengenai jumlah halaman, edisi umum terjemahan biasanya berjumlah 260 halaman. Namun, versi yang Anda miliki mencantumkan 292 halaman, yang kemungkinan merupakan edisi cetakan yang berbeda, edisi revisi, atau edisi yang menggunakan layout yang diperbarui, 
                meskipun isi inti dan tahun terbit asli buku ini tetap 1988.`
    },

    {
      id: "post-8",
      title: "Cosmos",
      date: "Carl Sagan",
      summary: "Buku “KOSMOS” adalah salah satu buku sains yang paling laris sepanjang sejarah. Dengan prosa jernih yang memukau, ahli astronomi Carl Sagan mengungkapkan alam semesta yang dihuni oleh suatu bentuk kehidupan yang baru saja mulai berpetualang menjelajahi luasnya antariksa.",
       image: "cosmos.avif",
      category: "ilmu-pengetahuan",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/660362963/Cosmos-Carl-Sagan",
      pengarang: "Carl Sagan", // Data Pengarang
      penerbit: "Kepustakaan Populer Gramedia",                  // Data Penerbit
      tahunTerbit: 2016,                          // Data Tahun Terbit
      tebalBuku: "389 halaman",                   // Data Tebal Buku
      sinopsis: `Buku “KOSMOS” adalah salah satu buku sains yang paling laris sepanjang sejarah. Dengan prosa jernih yang memukau, ahli astronomi Carl Sagan mengungkapkan alam semesta yang dihuni oleh suatu bentuk kehidupan yang baru saja mulai berpetualang menjelajahi luasnya antariksa.<br><br>
                 Kosmos sendiri akan menelusuri empat belas miliar tahun evolusi kosmik yang telah mengubah zat menjadi kesadaran, asal-usul kehidupan, misi wahana antariksa, rupa beraneka planet dan bintang, alur hidup tata surya dan galaksi, sampai awal dan akhir alam semesta itu sendiri.`, 
      content: `Buku ini ditulis oleh Carl Sagan yang merupakan seorang ahli astronomi, kosmologi, astrofisika, sekaligus seorang penulis sains populer yang berasal dari Amerika Serikat. Ia turut terlibat berbagai macam penelitian antariksa, termasuk juga penelitian ekspedisi wahana Mariner, 
                Viking, Voyager, dan Galileo ke planet-planet tata surya. Buku “Kosmos” ini merupakan salah satu karya terbesarnya yang terbit pertama kali sebagai buku dan juga serial TV berjudul “Cosmos: A Personal Voyage” di tahun 1980. Edisi terjemahan di Indonesia umumnya diterbitkan oleh Kepustakaan Populer Gramedia.`
    },

     {
      id: "post-9",
      title: "The Logical Fallacies ",
      date: "Siti Nur Indasah",
      summary: "Logical fallacy adalah kesalahan dalam menular sesuatu pemikiran secara logis. Saat ini kesalahan berlogika sering terjadi karena berasal dari asumsi yang keliru.  ",
       image: "logical falacies.avif",
      category: "ilmu-pengetahuan",
      isRecommended: false, 
      bookLink: "https://id.scribd.com/document/857087658/The-Logical-Fallacies-Kesalahan-Berlogika-Yang-Dianggap-Berfikir-Kritis-2023",
      pengarang: "Siti Nur Indasah", // Data Pengarang
      penerbit: "Anak Hebat Indonesia",                  // Data Penerbit
      tahunTerbit: 2023,                          // Data Tahun Terbit
      tebalBuku: "208 halaman",                   // Data Tebal Buku
      sinopsis: `Logical fallacy adalah kesalahan dalam menular sesuatu pemikiran secara logis. Saat ini kesalahan berlogika sering terjadi karena berasal dari asumsi yang keliru. 
                 Lalu apakah dampak logical fallacy dalam kehidupan sehari-hari? Apakah akan ada yang dirugikan jika seseorang terjebak dalam logical fallacy? Bagaimana sebaiknya menghindarkan diri agar tidak masuk dan terjerumus dalam logical fallacy? 
                 Akankah ada trik dan cara khusus untuk dapat menghindari logical fallacy dalam kehidupan sehari-hari?<br><br>
                 
                 Di dalam buku ini akan dibahas secara lebih detail macam-macam logical fallacy beserta contoh real yang sering kita temui di kehidupan sehari-hari atau bahkan yang mungkin belum banyak diketahui. Selain itu, buku ini juga membahas tentang hubungan logical fallacy menjadi pemikir kritis. 
                 Buku ini menjadi salah satu ikhtiar yang dapat kita lakukan untuk menghindarkan generasi masa depan yang lemah akan literasi sehingga harapannya dapat menjadi generasi yang memiliki kecerdasan optimal.`,
                 
      content: `Siti Nur Indasah, M.Psi. lahir di Tanjung Jabung Timur tahun 1995. la menyelesaikan pendidikan Magister Psikologi di Universitas Ahmad Dahlan Yogyakarta pada tahun 2021. 
                Sejak tahun 2013, ia telah malang melintang di dunia pendidikan hingga pada usianya yang ke-27 tahun, ia menjabat sebagai wakil kepala sekolah tingkat menengah. Ketertarikan dalam dunia pendidikan memotivasinya melebarkan sayap meraih 
                pendidikan yang lebih tinggi di jenjang pendidikan doktor Ilmu Psikologi. Bagi penulis, pendidikan adalah sebuah sarana dan jalan meraih kesuksesan dunia dan akhirat, maka selagi diberikan kemudahan, kelapangan waktu, dan tenaga, jangan 
                pernah sia-siakan kesempatan yang tidak akan datang kedua kalinya. la tumbuh di kota kecil yang berada di Jawa Timur, tepatnya di Kota Ponorogo dengan memulai pendidikan di Madrasah Ibtidaiyah Negeri (MIN) pada tahun 2001 hingga 2006. 
                Kemudian ia melanjutkan pendidikannya di Madrasah Tsanawiyah Negeri (MTsN) Sampung, Ponorogo, pada tahun 2007 hingga 2010 dan dilanjutkan dengan bersekolah di Madrasah Aliyah (MA) di Jambon, Ponorogo.<br><br>
                
                Pendidikan sarjananya ditempuh di Institut Agama Islam Sunan Giri Ponorogo (INSURI) pada tahun 2013 hingga 2017 dan memulai awal karier menjadi seorang guru di tahun yang sama. Ia kemudian melanjutkan pendidikan magisternya di
                Universitas Ahmad Dahlan (UAD) Yogyakarta dan lulus pada tahun 2021. Di tahun 2023 ini, penulis tengah fokus mempersiapkan pendidikan doktoralnya di bidang Ilmu Psikologi.`
    },

     {
      id: "post-10",
      title: "40 Resep Nusantara Praktis dari 5 Bumbu Dasar",
      date: "Kamikoki",
      summary: "Hidangan Indonesia kaya akan bumbu. Namun dengan menyiapkan 5 bumbu dasar merah, putih, kuning, oranye, dan hitam, Anda perlu takut lagi kerepotan dan kehabisan waktu untuk memasak.",
       image: "bumbu dasar.jpg",
      category: "tata-boga",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/673478711/40-Resep-Nusantara-Praktis-Dari-5-Bumbu-Dasar-Kamikoki-Z-lib-org",
      pengarang: "Kamikoki", // Data Pengarang
      penerbit: "Gramedia Pustaka Utama",                  // Data Penerbit
      tahunTerbit: 2016,                          // Data Tahun Terbit
      tebalBuku: "109 halaman",                   // Data Tebal Buku
      sinopsis: `Hidangan Indonesia kaya akan bumbu. Namun dengan menyiapkan 5 bumbu dasar merah, putih, kuning, oranye, dan hitam, Anda perlu takut lagi kerepotan dan kehabisan waktu untuk memasak.<br><br>
                 Buku ini berisi 40 resep masakan yang dapat dimasak praktis dengan 5 bumbu dasar, yaitu antara lain:<br>
                 - Buntut Masak Keluwek,<br>
                 - Nasi goreng Hitam,<br>
                 - Bandeng Masak Asam,<br>
                 - Steam Kerapu Bumbu Kuning,<br> 
                 - Spaghetti Balado Seafood,<br>
                 - Mangut Lele,<br>
                 - Onigiri Tuna Rendang,<br>
                 - Gulai Kepala Ikan,<br>
                 - Garang Asem Hati Ampela,<br>`, 
      content: `Penulis buku ini, Kamikoki, terdiri dari 3 anak muda dengan 3 profesi yang dipertemukan oleh hobi
                yang sama yaitu memasak dan menulis resep.`
    },

     {
      id: "post-11",
      title: "Buku - Sejarah Dunia Yang Disembunyikan",
      date: "Jonathan Black",
      summary: "Buku 'Sejarah Dunia Yang Disembunyikan' mengajak pembaca pada peninjauan ulang radikal terhadap sejarah manusia.",
       image: "sejarah.jpg",
      category: "sejarah",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/431644289/Buku-Sejarah-Dunia-yang-Disembunyikan-Jonathan-Black-pdf",
      pengarang: "Jonathan Black", // Data Pengarang
      penerbit: "Alvabet",                  // Data Penerbit
      tahunTerbit: 2015,                          // Data Tahun Terbit
      tebalBuku: "636 halaman",                   // Data Tebal Buku
      sinopsis: `Buku "Sejarah Dunia Yang Disembunyikan" mengajak pembaca pada peninjauan ulang radikal terhadap sejarah manusia, 
                 berargumen bahwa narasi yang diajarkan di sekolah hanyalah cerita permukaan. Penulis, Jonathan Black, mengklaim 
                 bahwa di balik tabir peristiwa sejarah terdapat ajaran-ajaran esoterik rahasia dan pengaruh dari ordo-ordo spiritual yang tersembunyi.<br><br>
                 
                 Dimulai dari zaman Atlantis dan mitologi kuno, buku ini berupaya mengungkap hubungan tersembunyi antara kisah-kisah penciptaan, filsafat spiritual, 
                 dan peristiwa besar dunia. Pembaca diajak untuk melihat para tokoh sejarah—dari filsuf Yunani kuno, tokoh Alkitab, hingga seniman Renaisans—bukan 
                 hanya sebagai figur sejarah, tetapi sebagai penerus atau anggota dari perkumpulan rahasia yang menyimpan pengetahuan kosmik dan kekuatan spiritual.`, 
      content: `Buku Sejarah Dunia yang Disembunyikan adalah terjemahan dari karya Jonathan Black berjudul  The Secret History of the World yang terbit tahun 2007. 
                Buku yang diterjemahkan oleh Isma B. Soekanto dan Adi Toha ini jadi salah satu buku dari sekian banyaknya buku yang menceritakan tentang sejarah. 
                Buku sejarah ini sangat menarik dan wajib untuk ditambahkan dalam koleksi bacaan sejarah karena topiknya yang menarik dan universal.`
    },

    {
      id: "post-12",
      title: "Kamus B. Inggris Extrakomplet",
      date: "Nanjar Tri Mukti",
      summary: "Kamus 'B. Inggris Extrakomplet' adalah referensi linguistik dwi-bahasa yang disusun secara komprehensif untuk memenuhi kebutuhan pelajar, mahasiswa, dan praktisi dalam menguasai Bahasa Inggris dan Bahasa Indonesia.",
       image: "kamus.jpg",
      category: "kamus",
      isRecommended: true, 
      bookLink: "https://id.scribd.com/document/415974137/E-Book-Kamus-B-Inggris-Extrakomplet-pdf",
      pengarang: "Nanjar Tri Mukti", // Data Pengarang
      penerbit: "Kamus B. Inggris Extrakomplet",                  // Data Penerbit
      tahunTerbit: 2021,                          // Data Tahun Terbit
      tebalBuku: "290 halaman",                   // Data Tebal Buku
      sinopsis: `Kamus "B. Inggris Extrakomplet" adalah referensi linguistik dwi-bahasa yang disusun secara komprehensif untuk memenuhi kebutuhan pelajar, 
                 mahasiswa, dan praktisi dalam menguasai Bahasa Inggris dan Bahasa Indonesia. Sesuai dengan klaim "Extrakomplet," kamus ini dirancang untuk 
                 menyajikan cakupan kosakata yang jauh lebih luas dan mendalam dibandingkan kamus umum.`, 
      content: `Buku kamus ini memiliki nilai edukasi yang tinggi. Dalam konteks ilmu bahasa (linguistik terapan), kamus yang diklaim 'ekstra komplet' 
                dapat menjadi alat penting untuk meningkatkan penguasaan kosa kata (leksikon), pemahaman makna ganda, dan penerapan kata dalam konteks yang tepat.<br><br>
                
                Di dalamnya, pengguna akan menemukan daftar kata yang lengkap, baik dari Bahasa Inggris ke Bahasa Indonesia maupun sebaliknya. 
                Kamus ini tidak hanya mencakup kata-kata dasar, tetapi juga berfokus pada kekayaan bahasa seperti idiom, phrasal verb, 
                dan istilah-istilah khusus dari berbagai disiplin ilmu, yang sangat penting untuk mencapai kefasihan. Selain terjemahan, 
                kamus ini juga kemungkinan dilengkapi dengan panduan pelengkap seperti petunjuk pelafalan, contoh-contoh kalimat yang memberikan 
                konteks penggunaan yang tepat, dan ringkasan aturan tata bahasa. Kamus ini berfungsi sebagai alat esensial untuk penerjemahan, penulisan, 
                dan memperkaya keterampilan berbahasa secara kritis dan kontekstual.`
    },

  
    
    // ... postingan lainnya
  ];

  // Element references
  const homeSection = document.getElementById("home");
  const postDetailSection = document.getElementById("post-detail");
  const anggotaSection = document.getElementById("anggota");
  const allSections = [homeSection, postDetailSection, anggotaSection]; 
  const postsListEl = document.getElementById("posts-list");
  
  // Element Header
  const pageHeader = document.querySelector('.page-header h1');
  const subTitle = document.querySelector('.page-header .subtitle');

  // Helper functions
  function escapeHtml(t) {
    const d = document.createElement("div");
    d.appendChild(document.createTextNode(t));
    return d.innerHTML;
  }
  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("id-ID", { year: "numeric", month: "long", day: "numeric" });
  }

  // FUNGSI RENDER UTAMA (Untuk default dan reset filter)
  function renderPosts(categoryFilter = null) { 
    postsListEl.innerHTML = "";
    
    let filteredPosts = posts;

    // --- UPDATE JUDUL HALAMAN (DEFAULT & KATEGORI) ---
    const defaultSubtitle = `Baca buku hari ini! Membaca bisa membuatmu bijaksana. Membaca bisa membuatmu lebih bahagia. Membaca dapat mengubah hidupmu.`;

    if (categoryFilter) {
        filteredPosts = posts.filter(post => post.category && post.category.toLowerCase() === categoryFilter.toLowerCase());
        pageHeader.textContent = `Katalog: ${categoryFilter}`;
        subTitle.textContent = `Menampilkan semua buku dalam kategori ${categoryFilter}.`;
    } else {
       pageHeader.textContent = `Halaman Utama`;
       subTitle.textContent = defaultSubtitle;
    }
    // ------------------------------------------------

    if (filteredPosts.length === 0) {
      postsListEl.innerHTML = '<p style="text-align: center; padding: 40px; font-size: 1.5rem;">Maaf, belum ada postingan/buku yang cocok.</p>';
      return;
    }
    
    filteredPosts.forEach(post => { 
      const card = document.createElement("div");
      card.className = "post-card clickable"; 
      card.setAttribute('data-id', post.id); 
      
      card.innerHTML = `
        <img src="${post.image}" alt="${escapeHtml(post.title)}">
        <div class="post-body">
          <h3>${escapeHtml(post.title)}</h3>
          <div class="post-meta">${escapeHtml(post.pengarang) || 'Penulis Tidak Diketahui'}</div>
          <p class="summary">${escapeHtml(post.summary)}</p>
        </div>`;
      postsListEl.appendChild(card);
    });

    // Pasang LISTENER ke KARTU (Memastikan Kartu bisa diklik)
    document.querySelectorAll(".post-card").forEach(card => {
      card.addEventListener("click", function () {
        const id = this.getAttribute("data-id");
        openPost(id); 
      });
    });
  }


  // Open post detail (Logika tombol Baca Buku Lengkap)
  function openPost(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;

    document.getElementById("post-title").textContent = post.title;
    document.getElementById("post-meta").textContent = `${post.pengarang || 'Penulis Tidak Diketahui'}`;
    
    const readBookButton = document.getElementById("read-book-btn");
    if (readBookButton) {
        if (post.bookLink && post.bookLink !== "#") {
            readBookButton.href = post.bookLink; 
            readBookButton.textContent = "Baca Buku Lengkap";
            readBookButton.style.display = 'inline-block'; 
        } else {
            readBookButton.textContent = "Link Buku Tidak Tersedia";
            readBookButton.href = "#";
            readBookButton.style.display = 'inline-block'; 
        }
    }

    document.getElementById("post-image").src = post.image;
    document.getElementById("post-content").innerHTML = post.content;
    document.getElementById("post-author").textContent = post.pengarang || "-";
    document.getElementById("post-publisher").textContent = post.penerbit || "-";
    document.getElementById("post-year").textContent = post.tahunTerbit || "-";
    document.getElementById("post-pages").textContent = post.tebalBuku || "-";
    document.getElementById("post-synopsis").innerHTML = post.sinopsis || "Sinopsis tidak tersedia.";

    transitionSections(homeSection, postDetailSection, "right");
  }


  // FUNGSI UNTUK MEMFILTER BERDASARKAN QUERY PENCARIAN
  function filterAndRenderSearch(query) {
      const lowerQuery = query.toLowerCase();
      
      const searchedPosts = posts.filter(post => 
          post.title.toLowerCase().includes(lowerQuery) || 
          post.summary.toLowerCase().includes(lowerQuery)
      );

      // --- UPDATE JUDUL HALAMAN (PENCARIAN) ---
      pageHeader.textContent = `Hasil Pencarian untuk: "${query}"`;
      subTitle.textContent = `Ditemukan ${searchedPosts.length} buku yang cocok dengan kriteria pencarian.`;

      // Render hasil pencarian
      renderSortedPostsList(searchedPosts); 
  }
  
  // Fungsi Render khusus untuk menampilkan list hasil pencarian/sorting
  function renderSortedPostsList(list) { 
      postsListEl.innerHTML = "";
      
      if (list.length === 0) {
        postsListEl.innerHTML = '<p style="text-align: center; padding: 40px; font-size: 1.5rem;">Maaf, tidak ada buku yang cocok dengan kriteria ini.</p>';
        return;
      }
      
      list.forEach(post => { 
        const card = document.createElement("div");
        card.className = "post-card clickable"; 
        card.setAttribute('data-id', post.id); 
        
        card.innerHTML = `
          <img src="${post.image}" alt="${escapeHtml(post.title)}">
          <div class="post-body">
            <h3>${escapeHtml(post.title)}</h3>
           <div class="post-meta">${escapeHtml(post.pengarang) || 'Penulis Tidak Diketahui'}</div>
            <p class="summary">${escapeHtml(post.summary)}</p>
          </div>`;
        postsListEl.appendChild(card);
      });

      document.querySelectorAll(".post-card").forEach(card => {
        card.addEventListener("click", function () {
          const id = this.getAttribute("data-id");
          openPost(id); 
        });
      });
  }


  // Back button (Dari Detail Post ke Beranda)
  document.getElementById("back-to-list").addEventListener("click", () => {
    transitionSections(postDetailSection, homeSection, "left");
    renderPosts(null); // Reset filter
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==========================================================
  // NAVIGATION HANDLERS (TERMASUK LOGIKA PENCARIAN & KATEGORI)
  // ==========================================================
  
  // LOGIKA PENCARIAN JUDUL BUKU (Listener paling penting)
  const searchForm = document.getElementById("search-form");
  if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
          e.preventDefault(); 
          
          const query = document.getElementById("search-input").value.trim();
          
          transitionSections(getVisibleSection(), homeSection, "left");
          window.scrollTo({ top: 0, behavior: "smooth" });

          if (query) {
              filterAndRenderSearch(query);
          } else {
              renderPosts(null); 
          }
      });
  }

  // HOME LINK & LOGO (Reset filter)
  function handleHomeNavigation(e) {
      e.preventDefault(); 
      transitionSections(getVisibleSection(), homeSection, "left");
      renderPosts(null); 
      window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("nav-home-link").addEventListener("click", handleHomeNavigation);
  document.getElementById("nav-home").addEventListener("click", handleHomeNavigation);


  // LISTENER KATEGORI (Dropdown)
  const navCategoryLink = document.getElementById("nav-category-link");
  if (navCategoryLink) {
      // Tombol Kategori utama (tidak transisi, hanya buka dropdown)
      navCategoryLink.addEventListener("click", (e) => {
          e.preventDefault(); 
      });
  }
  
  // LISTENER UNTUK ITEM DI DALAM DROPDOWN KATEGORI (Memicu Filter)
  document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.getAttribute('data-category'); 

        transitionSections(getVisibleSection(), homeSection, "left");
        window.scrollTo({ top: 0, behavior: "smooth" });

        renderPosts(category); // Memicu pemfilteran
    });
  });

  // ----------------------------------------------------
  // LOGIKA PERUBAHAN TATA LETAK GRID/LIST
  // ----------------------------------------------------
  const layoutListBtn = document.getElementById("layout-list");
  const layoutGridBtn = document.getElementById("layout-grid");

  function setViewLayout(layout) {
    if (layout === 'grid') {
      postsListEl.classList.add('posts-grid');
      layoutListBtn.classList.remove('active');
      layoutGridBtn.classList.add('active');
    } else {
      postsListEl.classList.remove('posts-grid');
      layoutGridBtn.classList.remove('active');
      layoutListBtn.classList.add('active');
    }
  }

  if (layoutListBtn) {
    layoutListBtn.addEventListener("click", () => setViewLayout('list'));
  }

  if (layoutGridBtn) {
    layoutGridBtn.addEventListener("click", () => setViewLayout('grid'));
  }

 
  // ----------------------------------------------------
  // LOGIKA FILTER DARI SIDEBAR (Buku Teratas, Terbaru, dll.)
  // ----------------------------------------------------

  document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", function () {
          const filterType = this.getAttribute("data-filter");
          const filterName = this.textContent; // AMBIL NAMA FILTER DARI TEKS TOMBOL

          // Hapus kelas 'active' dari semua tombol, lalu tambahkan ke tombol yang diklik (untuk gaya CSS)
          document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove('active'));
          this.classList.add('active');

          // Pindah ke Beranda jika belum di sana
          transitionSections(getVisibleSection(), homeSection, "left");
          window.scrollTo({ top: 0, behavior: "smooth" });

          if (filterType === 'all') {
              renderPosts(null); // Tampilkan semua, mengembalikan judul default
          } else {
              // Panggil fungsi sorting dan kirim nama filter
              sortAndRenderPosts(filterType, filterName); 
          }
      });
  });

  // FUNGSI SORTING (Pastikan fungsi ini ada, mengambil kriteria, dan memanggil renderSortedPostsList)
  function sortAndRenderPosts(criteria, filterName) {
      let sortedPosts = [...posts]; 

      // 1. UPDATE JUDUL HALAMAN SESUAI FILTER YANG DIKLIK
      pageHeader.textContent = filterName; 
      subTitle.textContent = `Menampilkan daftar buku berdasarkan kriteria ${filterName}.`;

      // 2. Lakukan Sorting Berdasarkan Kriteria (Contoh Logika)
      if (criteria === 'terbaru') {
          sortedPosts.sort((a, b) => (b.tahunTerbit || 0) - (a.tahunTerbit || 0));
          
      } else if (criteria === 'teratas' || criteria === 'populer') {
          sortedPosts.sort((a, b) => b.title.localeCompare(a.title));
          
      } else if (criteria === 'rekomendasi') {
          sortedPosts = posts.filter(post => post.isRecommended === true);
      }

      // 3. Render hasil sorting
      renderSortedPostsList(sortedPosts);
  }

  // Section transition logic (tetap sama)
  function transitionSections(fromEl, toEl, direction) {
    if (!fromEl || fromEl === toEl) return;

    const outClass = (direction === "right") ? "slide-out-left" : "slide-out-right";
    const inClass = (direction === "right") ? "slide-in-right" : "slide-in-left";

    fromEl.classList.remove("slide-in-left", "slide-in-right");
    fromEl.classList.add(outClass);

    fromEl.addEventListener("animationend", function handler() {
      fromEl.classList.add("hidden");
      fromEl.classList.remove(outClass);
      fromEl.removeEventListener("animationend", handler);

      toEl.classList.remove("hidden");
      toEl.classList.add(inClass);

      toEl.addEventListener("animationend", function endHandler() {
        toEl.classList.remove(inClass);
        toEl.removeEventListener("animationend", endHandler);
      }, { once: true });
    }, { once: true });
  }

  function getVisibleSection() {
    return allSections.find(s => !s.classList.contains("hidden"));
  }

  // Footer year
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  // Init
  renderPosts(null);
});