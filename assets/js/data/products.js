// ============================================================
// 1. DANH SÁCH SINH VIÊN  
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
// 2. CATALOG SẢN PHẨM (giữ nguyên từ TrainAI)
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
// 3. HÀM TẠO ĐƠN HÀNG NGẪU NHIÊN
// ============================================================
function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(start, end) {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString();
}

function getRandomStatus() {
  const statuses = ["Đã tiếp nhận", "Đang xử lý", "Hoàn tất", "Đã hủy", "Trả hàng"];
  return getRandomItem(statuses);
}

function getLocationForShipping() {
  const locations = [
    "Đang ở trạm trung chuyển Quận 3, dự kiến giao trong ngày",
    "Shipper đã nhận hàng, đang trên đường giao đến Quận 5",
    "Đã đến kho phân phối Thủ Đức, đang chờ chuyển đến bưu cục",
    "Đang giao đến địa chỉ, còn khoảng 2km nữa",
    "Đã qua trạm kiểm soát, đang tiến về khu vực giao hàng",
    "Đang vận chuyển từ tỉnh khác, dự kiến đến nơi trong 2 ngày",
    "Shipper đang trên đường, vui lòng chú ý điện thoại",
    "Đã đến bưu cục gần nhất, sẽ giao trong chiều nay",
    "Đang phân phối tại quận, dự kiến giao trong 1-2 giờ tới"
  ];
  return getRandomItem(locations);
}

function generateOrder(index, forceStatus = null) {
  const student = getRandomItem(studentNames);
  const numProducts = getRandomInt(1, 3);
  const products = [];
  let total = 0;
  const usedIds = new Set();
  for (let i = 0; i < numProducts; i++) {
    let prod;
    let attempts = 0;
    do {
      prod = getRandomItem(productCatalog);
      attempts++;
    } while (usedIds.has(prod.ma) && attempts < 20);
    usedIds.add(prod.ma);
    const qty = getRandomInt(1, 2);
    let color = "Đen";
    let size = "40";
    if (prod.mauSac && prod.mauSac.length > 0) {
      const colorObj = getRandomItem(prod.mauSac);
      color = colorObj.ten || "Đen";
    }
    if (prod.kichThuoc && prod.kichThuoc.length > 0) {
      size = getRandomItem(prod.kichThuoc);
    }
    products.push({
      ma: prod.ma,
      ten: prod.ten,
      anh: prod.anh,
      gia: prod.gia,
      soLuong: qty,
      mauSac: color,
      kichThuoc: size
    });
    total += prod.gia * qty;
  }

  // Nếu forceStatus được chỉ định thì dùng, không thì random
  const status = forceStatus || getRandomStatus();
  const isShipping = status === "Đang giao hàng";
  const isCompleted = status === "Hoàn tất";
  const isCancelled = status === "Đã hủy";
  const isReturned = status === "Trả hàng";

  const orderDate = new Date();
  orderDate.setDate(orderDate.getDate() - getRandomInt(1, 30));
  const orderDateStr = orderDate.toISOString();

  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(deliveryDate.getDate() + getRandomInt(3, 10));
  const deliveryDateStr = deliveryDate.toISOString();

  const addresses = [
    "140 Lê Trọng Tấn, Tây Thạnh, TP.HCM",
    "171 Huỳnh Văn Bánh, Phú Nhuận, TP.HCM",
    "123 Lê Văn Sỹ, Quận 3, TP.HCM",
    "15 Nguyễn Thị Minh Khai, Quận 1, TP.HCM",
    "88 Pasteur, Quận 3, TP.HCM",
    "22 Trần Hưng Đạo, Quận 5, TP.HCM",
    "56 Nguyễn Đình Chiểu, Quận 3, TP.HCM",
    "90 Võ Thị Sáu, Quận 1, TP.HCM",
    "30 Phạm Ngọc Thạch, Quận 3, TP.HCM",
    "12 Nguyễn Văn Cừ, Quận 5, TP.HCM"
  ];
  const address = getRandomItem(addresses);

  const order = {
    ma: `SS${String(100 + index).padStart(3, '0')}`,
    ngayTao: orderDateStr,
    ngayGiaoDuKien: deliveryDateStr,
    diaChiGiao: address,
    trangThai: status,
    khachHang: student,
    sanPham: products,
    tongTien: total,
    phiVanChuyen: total > 3000000 ? 0 : 30000,
    ghiChu: isCancelled ? "Khách hủy đơn" :
           isReturned ? "Yêu cầu đổi/trả hàng" :
           isCompleted ? "Đã nhận hàng" :
           isShipping ? "Giao nhanh" :
           getRandomItem(["", "Giao hàng giờ hành chính", "Giao trước 17h", "Liên hệ trước khi giao"])
  };

  if (isShipping) {
    order.viTriHienTai = getLocationForShipping();
  }

  return order;
}

// ============================================================
// 4. TẠO 25 ĐƠN HÀNG, trong đó 6 đơn "Đang giao hàng"
// ============================================================
const totalOrders = 25;
const shippingCount = 6;
const orders = [];

// Tạo 6 đơn đang giao trước
for (let i = 0; i < shippingCount; i++) {
  orders.push(generateOrder(i, "Đang giao hàng"));
}

// Tạo các đơn còn lại với trạng thái ngẫu nhiên (không bao gồm "Đang giao hàng")
for (let i = shippingCount; i < totalOrders; i++) {
  // Loại bỏ "Đang giao hàng" khỏi danh sách random
  const statuses = ["Đã tiếp nhận", "Đang xử lý", "Hoàn tất", "Đã hủy", "Trả hàng"];
  const randomStatus = getRandomItem(statuses);
  orders.push(generateOrder(i, randomStatus));
}

// Gán vào biến toàn cục
window.sampleOrders = orders;
window.productCatalog = productCatalog;