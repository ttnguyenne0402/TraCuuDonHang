// ============================================================
// DANH SÁCH SINH VIÊN (chỉ lấy từ STT 40 đến 69)
// ============================================================
const studentNames = [
  "Lê Thị Ngọc Quỳnh",
  "Hồ Thị Thanh Thảo",
  "Trần Thị Minh Thư",
  "Trịnh Quốc Thuận",
  "Lê Thu Thương",
  "Trần Nguyễn Hoài Thương",
  "Nguyễn Ngọc Thuỷ",
  "Huỳnh Thị Ngọc Thúy",
  "Trần Thanh Thúy",
  "Nguyễn Hà Tiên",
  "Phan Thanh Tiên",
  "Nguyễn Bảo Tín",
  "Nguyễn Trung Tín (nguyentrungtin9a2020@gmail.com)",
  "Nguyễn Trung Tín (nguyenbinh9232@gmail.com)",
  "Thiều Nhật Toàn",
  "Đặng Thị Thùy Trâm",
  "Nguyễn Thị Quỳnh Trâm",
  "Phạm Quỳnh Trâm",
  "Đoàn Thanh Bảo Trân",
  "Hồ Thị Ngọc Trân",
  "Nguyễn Thị Ngọc Trân",
  "Nguyễn Thị Thùy Trang",
  "Phan Huỳnh Ngọc Trang",
  "Trần Thị Thùy Trang",
  "Nguyễn Thị Diễm Trinh",
  "Lê Hữu Trọng",
  "Nguyễn Phương Thảo Vy",
  "Trần Thảo Xương",
  "Nguyễn Hải Yến",
  "Trần Văn Thọ"
];

// ============================================================
// CATALOG SẢN PHẨM (giữ nguyên)
// ============================================================
const productCatalog = [
  { ma: 1, ten: "Giày Nike Air Jordan 1 Retro High OG", gia: 3990000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (4) (16).png" },
  { ma: 2, ten: "Giày Adidas Ultraboost 2026 Running", gia: 4290000, anh: "assets/img/image (5).png" },
  { ma: 3, ten: "Chuck Taylor All Star", gia: 1700000, anh: "assets/img/image (4).png" },
  { ma: 4, ten: "Nike P-6000", gia: 2929000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (10).png" },
  { ma: 5, ten: "Giày bóng đá ULTRA 6 MATCH TT Unisex", gia: 1260000, anh: "assets/img/Giày-bóng-đá-ULTRA-6-MATCH-TT-Unisex.avif" },
  { ma: 6, ten: "Dép Adidas Adilette Comfort", gia: 990000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (17).png" },
  { ma: 7, ten: "Giày Adidas Grand Court 3.0 Sneakers", gia: 2000000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (17)_ma2.png" },
  { ma: 8, ten: "ADIZERO EVO SL SHOES", gia: 4000000, anh: "assets/img/Adizero_EVO_SL_Shoes_Grey_KI9542_06_standard.avif" },
  { ma: 9, ten: "Giày New Balance 530 Essential", gia: 2390000, anh: "assets/img/mr530asm_nb_03_i.webp" },
  { ma: 10, ten: "Air Jordan Mule Golf Shoes", gia: 2929000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (15).png" },
  { ma: 15, ten: "Adizero EVO SL Woven Shoes", gia: 3600000, anh: "assets/img/Giay_Chay_Bo_Runfalcon_5_Mau_xanh_da_troi_JR5521_06_standard.avif" },
  { ma: 16, ten: "Nike Pegasus 1 Golf Shoes", gia: 4699000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3).png" },
  { ma: 17, ten: "Converse X 1908 Jogger", gia: 2800000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (2).png" },
  { ma: 18, ten: "PUMA x HYROX Deviate NITRO™ Elite 4 Shoes Men", gia: 6300000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (3).png" },
  { ma: 19, ten: "ADIZERO EVO SL EXO SHOES", gia: 4300000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (4).png" },
  { ma: 20, ten: "Sabrina 3 EP Basketball Shoes", gia: 3829000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (5).png" },
  { ma: 21, ten: "Converse Wave Motion Trainer", gia: 3100000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (6).png" },
  { ma: 22, ten: "Puma Flyer Lite 3", gia: 1200000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (7).png" },
  { ma: 23, ten: "ADIZERO TAKUMI SEN 11 SHOES", gia: 5000000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (8).png" },
  { ma: 24, ten: "Nike SB Dunk Low Pro Skate Shoes", gia: 3239000, anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (9).png" },
  { ma: 25, ten: "Adidas Lifestyle Sneakers", gia: 480000, anh: "assets/img/Cap_adidas.avif" },
  { ma: 26, ten: "Túi thể thao PUMA Buzz Small", gia: 800000, anh: "assets/img/Tui_Puma.avif" },
  { ma: 27, ten: "Converse Backpack", gia: 1250000, anh: "assets/img/Tui_CV.webp" },
  { ma: 28, ten: "Adidas Essentials Linear Duffel Bag Medium", gia: 645000, anh: "assets/img/tui_adidas1.avif" },
  { ma: 29, ten: "Converse X Hello Kitty And Friends Go 2 Backpack", gia: 1550000, anh: "assets/img/0882-CONWA5874023005OSA-1.webp" },
  { ma: 30, ten: "Real Madrid Baseball Cap", gia: 650000, anh: "assets/img/REAL_MADRID_BASEBALL_CAP_Black_KQ9575_01_00_standard.avif" },
  { ma: 31, ten: "Mũ Lưỡi Trai Replica Đội Đua Scuderia Ferrari HP", gia: 1100000, anh: "assets/img/Mũ-Lưỡi-Trai-Replica-Đội-Đua-Scuderia-Ferrari-HP.avif" },
  { ma: 32, ten: "Adimule Slides", gia: 2700000, anh: "assets/img/image (7).png" },
  { ma: 33, ten: "Dép Quai Ngang MCLAREN RACING Leadcat 2.0 Unisex", gia: 770000, anh: "assets/img/Dép-Quai-Ngang-McLAREN-RACING-Leadcat-2.0-Unisex" },
  { ma: 34, ten: "Manchester United Baseball Cap", gia: 650000, anh: "assets/img/MANCHESTER_UNITED_BASEBALL_CAP_Red_KT0648_01_00_standard.avif" },
  { ma: 35, ten: "Classic Cotton Bucket Hat", gia: 550000, anh: "assets/img/Classic_Cotton_Bucket_Hat_Black_HT2029_01_00_standard_3.avif" },
  { ma: 36, ten: "Day 1 Chuck Bucket Hat", gia: 550000, anh: "assets/img/0882-CONMA5712023005O_S-1_1778955309_3.webp" },
  { ma: 37, ten: "Unwind NITROcat™ Unisex", gia: 1260000, anh: "assets/img/Unwind-NITROcat™-Unisex.avif" },
  { ma: 38, ten: "ADIFOM IINFINITY MULES", gia: 1400000, anh: "assets/img/ADIFOM_Iinfinity_Mules_Black_KJ9516_01_00_standard.png" },
  { ma: 39, ten: "Dép sandal quai hậu", gia: 420000, anh: "assets/img/Dép-sandal-quai-hậu.avif" },
  { ma: 40, ten: "Giày 574 Core", gia: 1900000, anh: "assets/img/ml574evg_nb_03_i.jpg" },
  { ma: 41, ten: "FuelCell Rebel v5", gia: 3700000, anh: "assets/img/mfcx2pp_nb_03_i.webp" },
  { ma: 42, ten: "Fresh Foam X RCVRY", gia: 2500000, anh: "assets/img/rcvryegy_nb_03_i_2.webp" },
  { ma: 43, ten: "'47 Classic Tri-logo", gia: 1000000, anh: "assets/img/ac40718bk_nb_03_i_2.webp" },
  { ma: 44, ten: "Shohei Signature Hitch", gia: 950000, anh: "assets/img/ac0089wsnw_nb_03_i.webp" },
  { ma: 45, ten: "Túi du lịch Basketball Duffle Bag", gia: 1900000, anh: "assets/img/ac4497ktre_nb_03_i.webp" },
  { ma: 46, ten: "Balo RC Pack", gia: 2500000, anh: "assets/img/ac8227ubk_nb_03_i.webp" },
  { ma: 47, ten: "Nike ACG 'DAYMAX'", gia: 3569000, anh: "assets/img/ACG+DAYMAX+BKPK.avif" },
  { ma: 48, ten: "Nike Brasilia Backpack (Medium, 24L)", gia: 1399000, anh: "assets/img/NK+BRSLA+M+BKPK+-+X+AOP+SU26.avif" },
  { ma: 49, ten: "Nike Dri-FIT Club Structured Swoosh Cap", gia: 559000, anh: "assets/img/U+NK+DF+CLUB+CAP+S+CB+P.avif" },
  { ma: 50, ten: "Nike Apex Futura Washed Bucket Hat", gia: 659000, anh: "assets/img/U+NK+APEX+BUCKET+SQ+FUT+WSH+L.avif" },
  { ma: 51, ten: "200XL", gia: 1000000, anh: "assets/img/suf2xla1_nb_02_i.jpg" },
  { ma: 52, ten: "Nike ReactX Rejuven8", gia: 2069000, anh: "assets/img/NIKE+REACTX+REJUVEN8.avif" },
  { ma: 53, ten: "Jordan Franchise", gia: 889000, anh: "assets/img/JORDAN+FRANCHISE+SLIDE_3.avif" }
];

// ============================================================
// DỮ LIỆU ĐƠN HÀNG CỐ ĐỊNH (30 đơn)
// ============================================================
const sampleOrders = [
  // ---- 1. Đang giao hàng (có vị trí) ----
  {
    ma: "SS001",
    ngayTao: "2026-06-20T10:30:00",
    ngayGiaoDuKien: "2026-06-25T14:00:00",
    diaChiGiao: "140 Lê Trọng Tấn, Tây Thạnh, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Lê Thị Ngọc Quỳnh",
    sanPham: [
      { ma: 1, ten: "Giày Nike Air Jordan 1 Retro High OG", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (4) (16).png", gia: 3990000, soLuong: 1, mauSac: "Hồng phấn", kichThuoc: 41 }
    ],
    tongTien: 3990000,
    phiVanChuyen: 0,
    ghiChu: "Giao hàng giờ hành chính",
    viTriHienTai: "Đang ở trạm trung chuyển Quận 3, dự kiến giao trong ngày"
  },
  {
    ma: "SS002",
    ngayTao: "2026-06-18T09:15:00",
    ngayGiaoDuKien: "2026-06-23T11:30:00",
    diaChiGiao: "171 Huỳnh Văn Bánh, Phú Nhuận, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Hồ Thị Thanh Thảo",
    sanPham: [
      { ma: 6, ten: "Dép Adidas Adilette Comfort", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (17).png", gia: 990000, soLuong: 2, mauSac: "Đen", kichThuoc: 40 },
      { ma: 7, ten: "Giày Adidas Grand Court 3.0 Sneakers", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (17)_ma2.png", gia: 2000000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 3980000,
    phiVanChuyen: 30000,
    ghiChu: "Giao nhanh",
    viTriHienTai: "Shipper đã nhận hàng, đang trên đường giao đến Quận 5"
  },
  {
    ma: "SS003",
    ngayTao: "2026-06-22T08:00:00",
    ngayGiaoDuKien: "2026-06-27T16:00:00",
    diaChiGiao: "22 Trần Hưng Đạo, Quận 5, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Trần Thị Minh Thư",
    sanPham: [
      { ma: 9, ten: "Giày New Balance 530 Essential", anh: "assets/img/mr530asm_nb_03_i.webp", gia: 2390000, soLuong: 1, mauSac: "Be", kichThuoc: 41 },
      { ma: 3, ten: "Chuck Taylor All Star", anh: "assets/img/image (4).png", gia: 1700000, soLuong: 1, mauSac: "Đen", kichThuoc: 42 }
    ],
    tongTien: 4090000,
    phiVanChuyen: 0,
    ghiChu: "Giao trước 17h",
    viTriHienTai: "Đã đến kho phân phối Thủ Đức, đang chờ chuyển đến bưu cục"
  },
  {
    ma: "SS004",
    ngayTao: "2026-06-19T14:30:00",
    ngayGiaoDuKien: "2026-06-24T10:00:00",
    diaChiGiao: "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Trịnh Quốc Thuận",
    sanPham: [
      { ma: 2, ten: "Giày Adidas Ultraboost 2026 Running", anh: "assets/img/image (5).png", gia: 4290000, soLuong: 1, mauSac: "Đen", kichThuoc: 42 }
    ],
    tongTien: 4290000,
    phiVanChuyen: 0,
    ghiChu: "Liên hệ trước khi giao",
    viTriHienTai: "Đang giao đến địa chỉ, còn khoảng 2km nữa"
  },
  {
    ma: "SS005",
    ngayTao: "2026-06-21T11:20:00",
    ngayGiaoDuKien: "2026-06-26T15:00:00",
    diaChiGiao: "56 Nguyễn Đình Chiểu, Quận 3, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Lê Thu Thương",
    sanPham: [
      { ma: 4, ten: "Nike P-6000", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (10).png", gia: 2929000, soLuong: 1, mauSac: "Be", kichThuoc: 41 }
    ],
    tongTien: 2929000,
    phiVanChuyen: 30000,
    ghiChu: "",
    viTriHienTai: "Đã qua trạm kiểm soát, đang tiến về khu vực giao hàng"
  },
  {
    ma: "SS006",
    ngayTao: "2026-06-23T07:45:00",
    ngayGiaoDuKien: "2026-06-28T09:00:00",
    diaChiGiao: "90 Võ Thị Sáu, Quận 1, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Trần Nguyễn Hoài Thương",
    sanPham: [
      { ma: 8, ten: "ADIZERO EVO SL SHOES", anh: "assets/img/Adizero_EVO_SL_Shoes_Grey_KI9542_06_standard.avif", gia: 4000000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 4000000,
    phiVanChuyen: 0,
    ghiChu: "Giao nhanh",
    viTriHienTai: "Shipper đang trên đường, vui lòng chú ý điện thoại"
  },

  // ---- 7. Đã tiếp nhận ----
  {
    ma: "SS007",
    ngayTao: "2026-06-20T10:00:00",
    ngayGiaoDuKien: "2026-06-25T14:00:00",
    diaChiGiao: "140 Lê Trọng Tấn, Tây Thạnh, TP.HCM",
    trangThai: "Đã tiếp nhận",
    khachHang: "Nguyễn Ngọc Thuỷ",
    sanPham: [
      { ma: 10, ten: "Air Jordan Mule Golf Shoes", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (15).png", gia: 2929000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 2929000,
    phiVanChuyen: 30000,
    ghiChu: ""
  },
  {
    ma: "SS008",
    ngayTao: "2026-06-22T16:30:00",
    ngayGiaoDuKien: "2026-06-27T12:00:00",
    diaChiGiao: "15 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    trangThai: "Đã tiếp nhận",
    khachHang: "Huỳnh Thị Ngọc Thúy",
    sanPham: [
      { ma: 5, ten: "Giày bóng đá ULTRA 6 MATCH TT Unisex", anh: "assets/img/Giày-bóng-đá-ULTRA-6-MATCH-TT-Unisex.avif", gia: 1260000, soLuong: 1, mauSac: "Vàng neon", kichThuoc: 43 }
    ],
    tongTien: 1260000,
    phiVanChuyen: 30000,
    ghiChu: "Giao hàng giờ hành chính"
  },

  // ---- 9. Đang xử lý ----
  {
    ma: "SS009",
    ngayTao: "2026-06-24T09:30:00",
    ngayGiaoDuKien: "2026-06-29T16:00:00",
    diaChiGiao: "88 Pasteur, Quận 3, TP.HCM",
    trangThai: "Đang xử lý",
    khachHang: "Trần Thanh Thúy",
    sanPham: [
      { ma: 15, ten: "Adizero EVO SL Woven Shoes", anh: "assets/img/Giay_Chay_Bo_Runfalcon_5_Mau_xanh_da_troi_JR5521_06_standard.avif", gia: 3600000, soLuong: 1, mauSac: "Xanh navy đậm", kichThuoc: 42 }
    ],
    tongTien: 3600000,
    phiVanChuyen: 0,
    ghiChu: ""
  },
  {
    ma: "SS010",
    ngayTao: "2026-06-23T14:00:00",
    ngayGiaoDuKien: "2026-06-28T10:00:00",
    diaChiGiao: "30 Phạm Ngọc Thạch, Quận 3, TP.HCM",
    trangThai: "Đang xử lý",
    khachHang: "Nguyễn Hà Tiên",
    sanPham: [
      { ma: 16, ten: "Nike Pegasus 1 Golf Shoes", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3).png", gia: 4699000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 4699000,
    phiVanChuyen: 0,
    ghiChu: "Liên hệ trước khi giao"
  },

  // ---- 11. Hoàn tất ----
  {
    ma: "SS011",
    ngayTao: "2026-06-15T08:00:00",
    ngayGiaoDuKien: "2026-06-20T10:00:00",
    diaChiGiao: "171 Huỳnh Văn Bánh, Phú Nhuận, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Phan Thanh Tiên",
    sanPham: [
      { ma: 17, ten: "Converse X 1908 Jogger", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (2).png", gia: 2800000, soLuong: 1, mauSac: "Xanh lam", kichThuoc: 41 }
    ],
    tongTien: 2800000,
    phiVanChuyen: 30000,
    ghiChu: "Đã nhận hàng"
  },
  {
    ma: "SS012",
    ngayTao: "2026-06-17T12:30:00",
    ngayGiaoDuKien: "2026-06-22T14:00:00",
    diaChiGiao: "12 Nguyễn Văn Cừ, Quận 5, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Nguyễn Bảo Tín",
    sanPham: [
      { ma: 18, ten: "PUMA x HYROX Deviate NITRO™ Elite 4 Shoes Men", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (3).png", gia: 6300000, soLuong: 1, mauSac: "Xanh teal", kichThuoc: 42 }
    ],
    tongTien: 6300000,
    phiVanChuyen: 0,
    ghiChu: "Đã nhận hàng"
  },
  {
    ma: "SS013",
    ngayTao: "2026-06-16T09:00:00",
    ngayGiaoDuKien: "2026-06-21T11:00:00",
    diaChiGiao: "56 Nguyễn Đình Chiểu, Quận 3, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Nguyễn Trung Tín (nguyentrungtin9a2020@gmail.com)",
    sanPham: [
      { ma: 19, ten: "ADIZERO EVO SL EXO SHOES", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (4).png", gia: 4300000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 4300000,
    phiVanChuyen: 0,
    ghiChu: "Đã nhận hàng"
  },

  // ---- 14. Đã hủy ----
  {
    ma: "SS014",
    ngayTao: "2026-06-18T16:00:00",
    ngayGiaoDuKien: "2026-06-23T09:00:00",
    diaChiGiao: "90 Võ Thị Sáu, Quận 1, TP.HCM",
    trangThai: "Đã hủy",
    khachHang: "Nguyễn Trung Tín (nguyenbinh9232@gmail.com)",
    sanPham: [
      { ma: 20, ten: "Sabrina 3 EP Basketball Shoes", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (5).png", gia: 3829000, soLuong: 1, mauSac: "Hồng", kichThuoc: 41 }
    ],
    tongTien: 3829000,
    phiVanChuyen: 0,
    ghiChu: "Khách hủy đơn"
  },
  {
    ma: "SS015",
    ngayTao: "2026-06-20T13:15:00",
    ngayGiaoDuKien: "2026-06-25T17:00:00",
    diaChiGiao: "22 Trần Hưng Đạo, Quận 5, TP.HCM",
    trangThai: "Đã hủy",
    khachHang: "Thiều Nhật Toàn",
    sanPham: [
      { ma: 21, ten: "Converse Wave Motion Trainer", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (6).png", gia: 3100000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 3100000,
    phiVanChuyen: 0,
    ghiChu: "Khách hủy đơn"
  },

  // ---- 16. Trả hàng ----
  {
    ma: "SS016",
    ngayTao: "2026-06-21T10:30:00",
    ngayGiaoDuKien: "2026-06-26T14:00:00",
    diaChiGiao: "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    trangThai: "Trả hàng",
    khachHang: "Đặng Thị Thùy Trâm",
    sanPham: [
      { ma: 22, ten: "Puma Flyer Lite 3", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (7).png", gia: 1200000, soLuong: 1, mauSac: "Trắng kem", kichThuoc: 40 }
    ],
    tongTien: 1200000,
    phiVanChuyen: 30000,
    ghiChu: "Yêu cầu đổi size"
  },
  {
    ma: "SS017",
    ngayTao: "2026-06-22T08:45:00",
    ngayGiaoDuKien: "2026-06-27T12:00:00",
    diaChiGiao: "15 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    trangThai: "Trả hàng",
    khachHang: "Nguyễn Thị Quỳnh Trâm",
    sanPham: [
      { ma: 23, ten: "ADIZERO TAKUMI SEN 11 SHOES", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (8).png", gia: 5000000, soLuong: 1, mauSac: "Xanh dương", kichThuoc: 42 }
    ],
    tongTien: 5000000,
    phiVanChuyen: 0,
    ghiChu: "Yêu cầu trả hàng"
  },

  // ---- 18. Đã tiếp nhận (thêm) ----
  {
    ma: "SS018",
    ngayTao: "2026-06-24T07:00:00",
    ngayGiaoDuKien: "2026-06-29T16:00:00",
    diaChiGiao: "140 Lê Trọng Tấn, Tây Thạnh, TP.HCM",
    trangThai: "Đã tiếp nhận",
    khachHang: "Phạm Quỳnh Trâm",
    sanPham: [
      { ma: 24, ten: "Nike SB Dunk Low Pro Skate Shoes", anh: "assets/img/Untitled - June 20, 2026 at 02.06.14 (3) (9).png", gia: 3239000, soLuong: 1, mauSac: "Trắng", kichThuoc: 42 }
    ],
    tongTien: 3239000,
    phiVanChuyen: 0,
    ghiChu: ""
  },
  {
    ma: "SS019",
    ngayTao: "2026-06-25T11:20:00",
    ngayGiaoDuKien: "2026-06-30T15:00:00",
    diaChiGiao: "88 Pasteur, Quận 3, TP.HCM",
    trangThai: "Đã tiếp nhận",
    khachHang: "Đoàn Thanh Bảo Trân",
    sanPham: [
      { ma: 25, ten: "Adidas Lifestyle Sneakers", anh: "assets/img/Cap_adidas.avif", gia: 480000, soLuong: 2, mauSac: "Đen", kichThuoc: 42 }
    ],
    tongTien: 960000,
    phiVanChuyen: 30000,
    ghiChu: "Giao hàng giờ hành chính"
  },

  // ---- 20. Đang xử lý (thêm) ----
  {
    ma: "SS020",
    ngayTao: "2026-06-26T09:15:00",
    ngayGiaoDuKien: "2026-07-01T10:00:00",
    diaChiGiao: "171 Huỳnh Văn Bánh, Phú Nhuận, TP.HCM",
    trangThai: "Đang xử lý",
    khachHang: "Hồ Thị Ngọc Trân",
    sanPham: [
      { ma: 26, ten: "Túi thể thao PUMA Buzz Small", anh: "assets/img/Tui_Puma.avif", gia: 800000, soLuong: 1, mauSac: "Đen", kichThuoc: "OSFA" }
    ],
    tongTien: 800000,
    phiVanChuyen: 30000,
    ghiChu: ""
  },
  {
    ma: "SS021",
    ngayTao: "2026-06-27T14:30:00",
    ngayGiaoDuKien: "2026-07-02T14:00:00",
    diaChiGiao: "22 Trần Hưng Đạo, Quận 5, TP.HCM",
    trangThai: "Đang xử lý",
    khachHang: "Nguyễn Thị Ngọc Trân",
    sanPham: [
      { ma: 27, ten: "Converse Backpack", anh: "assets/img/Tui_CV.webp", gia: 1250000, soLuong: 1, mauSac: "Đen", kichThuoc: "One Size" }
    ],
    tongTien: 1250000,
    phiVanChuyen: 30000,
    ghiChu: "Liên hệ trước khi giao"
  },

  // ---- 22. Hoàn tất (thêm) ----
  {
    ma: "SS022",
    ngayTao: "2026-06-14T08:30:00",
    ngayGiaoDuKien: "2026-06-19T12:00:00",
    diaChiGiao: "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Nguyễn Thị Thùy Trang",
    sanPham: [
      { ma: 28, ten: "Adidas Essentials Linear Duffel Bag Medium", anh: "assets/img/tui_adidas1.avif", gia: 645000, soLuong: 1, mauSac: "Xanh dương", kichThuoc: "Medium" }
    ],
    tongTien: 645000,
    phiVanChuyen: 30000,
    ghiChu: "Đã nhận hàng"
  },
  {
    ma: "SS023",
    ngayTao: "2026-06-16T15:00:00",
    ngayGiaoDuKien: "2026-06-21T09:00:00",
    diaChiGiao: "56 Nguyễn Đình Chiểu, Quận 3, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Phan Huỳnh Ngọc Trang",
    sanPham: [
      { ma: 29, ten: "Converse X Hello Kitty And Friends Go 2 Backpack", anh: "assets/img/0882-CONWA5874023005OSA-1.webp", gia: 1550000, soLuong: 1, mauSac: "Đen", kichThuoc: "One Size" }
    ],
    tongTien: 1550000,
    phiVanChuyen: 30000,
    ghiChu: "Đã nhận hàng"
  },

  // ---- 24. Đã hủy (thêm) ----
  {
    ma: "SS024",
    ngayTao: "2026-06-19T13:20:00",
    ngayGiaoDuKien: "2026-06-24T16:00:00",
    diaChiGiao: "90 Võ Thị Sáu, Quận 1, TP.HCM",
    trangThai: "Đã hủy",
    khachHang: "Trần Thị Thùy Trang",
    sanPham: [
      { ma: 30, ten: "Real Madrid Baseball Cap", anh: "assets/img/REAL_MADRID_BASEBALL_CAP_Black_KQ9575_01_00_standard.avif", gia: 650000, soLuong: 1, mauSac: "Đen", kichThuoc: "OSFM" }
    ],
    tongTien: 650000,
    phiVanChuyen: 30000,
    ghiChu: "Khách hủy đơn"
  },

  // ---- 25. Trả hàng (thêm) ----
  {
    ma: "SS025",
    ngayTao: "2026-06-20T11:00:00",
    ngayGiaoDuKien: "2026-06-25T10:00:00",
    diaChiGiao: "12 Nguyễn Văn Cừ, Quận 5, TP.HCM",
    trangThai: "Trả hàng",
    khachHang: "Nguyễn Thị Diễm Trinh",
    sanPham: [
      { ma: 31, ten: "Mũ Lưỡi Trai Replica Đội Đua Scuderia Ferrari HP", anh: "assets/img/Mũ-Lưỡi-Trai-Replica-Đội-Đua-Scuderia-Ferrari-HP.avif", gia: 1100000, soLuong: 1, mauSac: "Đỏ", kichThuoc: "OSFA" }
    ],
    tongTien: 1100000,
    phiVanChuyen: 30000,
    ghiChu: "Yêu cầu đổi màu"
  },

  // ---- 26. Thêm vài đơn nữa cho đủ 30 ----
  {
    ma: "SS026",
    ngayTao: "2026-06-21T14:45:00",
    ngayGiaoDuKien: "2026-06-26T11:00:00",
    diaChiGiao: "171 Huỳnh Văn Bánh, Phú Nhuận, TP.HCM",
    trangThai: "Đang xử lý",
    khachHang: "Lê Hữu Trọng",
    sanPham: [
      { ma: 32, ten: "Adimule Slides", anh: "assets/img/image (7).png", gia: 2700000, soLuong: 1, mauSac: "Be", kichThuoc: "8 UK" }
    ],
    tongTien: 2700000,
    phiVanChuyen: 30000,
    ghiChu: ""
  },
  {
    ma: "SS027",
    ngayTao: "2026-06-22T10:30:00",
    ngayGiaoDuKien: "2026-06-27T15:00:00",
    diaChiGiao: "15 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    trangThai: "Đã tiếp nhận",
    khachHang: "Nguyễn Phương Thảo Vy",
    sanPham: [
      { ma: 33, ten: "Dép Quai Ngang MCLAREN RACING Leadcat 2.0 Unisex", anh: "assets/img/Dép-Quai-Ngang-McLAREN-RACING-Leadcat-2.0-Unisex", gia: 770000, soLuong: 2, mauSac: "Cam", kichThuoc: "42" }
    ],
    tongTien: 1540000,
    phiVanChuyen: 30000,
    ghiChu: "Giao hàng giờ hành chính"
  },
  {
    ma: "SS028",
    ngayTao: "2026-06-23T08:20:00",
    ngayGiaoDuKien: "2026-06-28T12:00:00",
    diaChiGiao: "88 Pasteur, Quận 3, TP.HCM",
    trangThai: "Đang giao hàng",
    khachHang: "Trần Thảo Xương",
    sanPham: [
      { ma: 34, ten: "Manchester United Baseball Cap", anh: "assets/img/MANCHESTER_UNITED_BASEBALL_CAP_Red_KT0648_01_00_standard.avif", gia: 650000, soLuong: 1, mauSac: "Đỏ", kichThuoc: "OSFM" }
    ],
    tongTien: 650000,
    phiVanChuyen: 30000,
    ghiChu: "Giao nhanh",
    viTriHienTai: "Đã đến bưu cục gần nhất, sẽ giao trong chiều nay"
  },
  {
    ma: "SS029",
    ngayTao: "2026-06-24T12:00:00",
    ngayGiaoDuKien: "2026-06-29T10:00:00",
    diaChiGiao: "140 Lê Trọng Tấn, Tây Thạnh, TP.HCM",
    trangThai: "Hoàn tất",
    khachHang: "Nguyễn Hải Yến",
    sanPham: [
      { ma: 35, ten: "Classic Cotton Bucket Hat", anh: "assets/img/Classic_Cotton_Bucket_Hat_Black_HT2029_01_00_standard_3.avif", gia: 550000, soLuong: 1, mauSac: "Be", kichThuoc: "OSFM" }
    ],
    tongTien: 550000,
    phiVanChuyen: 30000,
    ghiChu: "Đã nhận hàng"
  },
  {
    ma: "SS030",
    ngayTao: "2026-06-25T15:30:00",
    ngayGiaoDuKien: "2026-06-30T16:00:00",
    diaChiGiao: "22 Trần Hưng Đạo, Quận 5, TP.HCM",
    trangThai: "Đã hủy",
    khachHang: "Trần Văn Thọ",
    sanPham: [
      { ma: 36, ten: "Day 1 Chuck Bucket Hat", anh: "assets/img/0882-CONMA5712023005O_S-1_1778955309_3.webp", gia: 550000, soLuong: 1, mauSac: "Kem", kichThuoc: "One Size" }
    ],
    tongTien: 550000,
    phiVanChuyen: 30000,
    ghiChu: "Khách hủy đơn"
  }
];

// ============================================================
// EXPORT RA GLOBAL
// ============================================================
window.sampleOrders = sampleOrders;
window.productCatalog = productCatalog;