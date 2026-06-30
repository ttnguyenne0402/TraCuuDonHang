document.addEventListener("DOMContentLoaded", function () {

    // ---- Lấy dữ liệu đơn hàng ----
    function getOrders() {
        return window.sampleOrders || [];
    }

    // ---- Hàm tiện ích ----
    function formatMoney(amount) {
        return Number(amount).toLocaleString("vi-VN") + " đ";
    }

    function formatDate(iso) {
        if (!iso) return 'Chưa cập nhật';
        const d = new Date(iso);
        return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    function getStatusClass(status) {
        const s = (status || "").toLowerCase();
        if (s.includes("hoàn tất")) return "success";
        if (s.includes("giao")) return "primary";
        if (s.includes("xử lý") || s.includes("tiếp nhận")) return "warning";
        if (s.includes("hủy")) return "danger";
        if (s.includes("trả")) return "secondary";
        return "dark";
    }

    // ---- Xây dựng thẻ đơn hàng (grid) ----
    function buildOrderCard(order) {
        const itemsHtml = (order.sanPham || []).slice(0, 2).map(item => `
            <div class="item-row">
                <img src="${item.anh || ''}" alt="${item.ten}" class="item-img" />
                <div class="item-info">
                    <div class="name">${item.ten}</div>
                    <div class="detail">${item.mauSac || ''} ${item.kichThuoc ? 'Size ' + item.kichThuoc : ''} · x${item.soLuong}</div>
                </div>
                <div class="item-price">${formatMoney(item.gia)}</div>
            </div>
        `).join('');

        const moreItems = (order.sanPham || []).length - 2;

        return `
            <div class="order-card">
                <div class="card-top">
                    <span class="order-code"><i class="bi bi-hash"></i>${order.ma}</span>
                    <span class="status-badge status-${getStatusClass(order.trangThai)}">${order.trangThai}</span>
                </div>
                <div class="card-body">
                    <div class="card-meta">
                        <span class="meta-item"><i class="bi bi-person"></i>${order.khachHang || 'Khách'}</span>
                        <span class="meta-item"><i class="bi bi-calendar"></i>${formatDate(order.ngayTao)}</span>
                        <span class="meta-item"><i class="bi bi-truck"></i>${order.ngayGiaoDuKien ? formatDate(order.ngayGiaoDuKien) : 'Chưa cập nhật'}</span>
                        <span class="meta-item full"><i class="bi bi-geo-alt"></i>${order.diaChiGiao || 'Không có'}</span>
                        ${order.ghiChu ? `<span class="meta-item full"><i class="bi bi-pencil"></i>${order.ghiChu}</span>` : ''}
                    </div>
                    <div class="order-items-preview">
                        ${itemsHtml}
                        ${moreItems > 0 ? `<div class="item-row" style="color:rgba(255,255,255,0.2);font-size:0.75rem;padding-left:4px;">+ ${moreItems} sản phẩm khác</div>` : ''}
                    </div>
                </div>
                <div class="card-footer">
                    <span class="total">Tổng <span>${formatMoney(order.tongTien)}</span></span>
                    <button class="btn-detail" onclick="viewOrderDetail('${order.ma}')">Xem chi tiết</button>
                </div>
            </div>
        `;
    }

    // ---- Hiển thị danh sách ----
    function renderOrders(statusFilter = 'all', keyword = '') {
        const orders = getOrders();
        const search = keyword.trim().toLowerCase();

        let filtered = orders.filter(order => {
            if (statusFilter !== 'all') {
                const s = (order.trangThai || '').toLowerCase();
                if (statusFilter === 'processing' && !(s.includes('xử lý') || s.includes('tiếp nhận'))) return false;
                if (statusFilter === 'shipping' && !s.includes('giao')) return false;
                if (statusFilter === 'completed' && !s.includes('hoàn tất')) return false;
                if (statusFilter === 'cancelled' && !s.includes('hủy')) return false;
                if (statusFilter === 'returned' && !s.includes('trả')) return false;
            }
            if (search) {
                const matchCode = order.ma.toLowerCase().includes(search);
                const matchCustomer = (order.khachHang || '').toLowerCase().includes(search);
                const matchProduct = (order.sanPham || []).some(p => (p.ten || '').toLowerCase().includes(search));
                if (!matchCode && !matchCustomer && !matchProduct) return false;
            }
            return true;
        });

        const countEl = document.getElementById('orderCount');
        if (countEl) countEl.innerHTML = `<i class="bi bi-cart-check"></i> ${filtered.length} đơn`;

        const container = document.getElementById('orderList');
        if (!container) return;

        if (filtered.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="bi bi-inbox"></i>
                    <p>Không tìm thấy đơn hàng nào</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filtered.map(order => buildOrderCard(order)).join('');
    }

    // ---- Xem chi tiết (Modal) ----
    window.viewOrderDetail = function (orderCode) {
        const order = getOrders().find(o => o.ma === orderCode);
        if (!order) return;

        const modalBody = document.getElementById('orderDetailContent');
        if (!modalBody) return;

        const itemsHtml = (order.sanPham || []).map(item => `
            <div class="product-item">
                <img src="${item.anh || ''}" alt="${item.ten}" />
                <div class="info">
                    <div class="name">${item.ten}</div>
                    <div class="sub">${item.mauSac || ''} ${item.kichThuoc ? 'Size ' + item.kichThuoc : ''} · Số lượng: ${item.soLuong}</div>
                </div>
                <div class="price">${formatMoney(item.gia)}</div>
            </div>
        `).join('');

        // Thêm dòng hiển thị vị trí nếu có
        const locationHtml = order.viTriHienTai
            ? `<div class="detail-row"><strong>Vị trí hiện tại</strong><span class="value">${order.viTriHienTai}</span></div>`
            : '';

        modalBody.innerHTML = `
            <div class="detail-row"><strong>Mã đơn</strong><span class="value">${order.ma}</span></div>
            <div class="detail-row"><strong>Trạng thái</strong><span class="value"><span class="status-badge status-${getStatusClass(order.trangThai)}" style="display:inline-block;padding:0.15rem 0.9rem;">${order.trangThai}</span></span></div>
            <div class="detail-row"><strong>Khách hàng</strong><span class="value">${order.khachHang || 'Khách'}</span></div>
            <div class="detail-row"><strong>Ngày đặt</strong><span class="value">${formatDate(order.ngayTao)}</span></div>
            <div class="detail-row"><strong>Ngày giao dự kiến</strong><span class="value">${order.ngayGiaoDuKien ? formatDate(order.ngayGiaoDuKien) : 'Chưa cập nhật'}</span></div>
            <div class="detail-row"><strong>Địa chỉ</strong><span class="value">${order.diaChiGiao || 'Không có'}</span></div>
            ${locationHtml}
            ${order.ghiChu ? `<div class="detail-row"><strong>Ghi chú</strong><span class="value">${order.ghiChu}</span></div>` : ''}
            <hr class="divider" />
            <div style="font-weight:600;margin-bottom:0.6rem;color:rgba(255,255,255,0.6);font-size:0.85rem;">DANH SÁCH SẢN PHẨM</div>
            <div class="product-list">${itemsHtml}</div>
            <hr class="divider" />
            <div class="modal-total">Tổng tiền <span>${formatMoney(order.tongTien)}</span></div>
        `;

        const modal = new bootstrap.Modal(document.getElementById('orderDetailModal'));
        modal.show();
    };

    // ---- Sự kiện tìm kiếm ----
    const searchInput = document.getElementById('orderSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const activeTab = document.querySelector('.tab-btn.active');
            const status = activeTab ? activeTab.dataset.target : 'all';
            renderOrders(status, this.value);
        });
    }

    // ---- Sự kiện chuyển tab ----
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const status = this.dataset.target;
            const keyword = document.getElementById('orderSearchInput')?.value || '';
            renderOrders(status, keyword);
        });
    });

    // ---- Chatbox ----
    function initChatBox() {
        const toggleBtn = document.getElementById("messenger-chat-toggle");
        const chatBox = document.getElementById("chat-box");
        const closeBtn = document.getElementById("chat-close");
        if (!toggleBtn || !chatBox || !closeBtn) return;
        toggleBtn.addEventListener("click", function (e) {
            e.preventDefault();
            chatBox.classList.toggle("open");
        });
        closeBtn.addEventListener("click", function () {
            chatBox.classList.remove("open");
        });
    }
    // ===== THEME TOGGLE =====
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;

    // Kiểm tra theme đã lưu
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        themeIcon.className = 'bi bi-sun';
    } else {
        themeIcon.className = 'bi bi-moon-stars';
    }

    themeToggle.addEventListener('click', function () {
        const isLight = body.classList.toggle('light-theme');
        if (isLight) {
            themeIcon.className = 'bi bi-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'bi bi-moon-stars';
            localStorage.setItem('theme', 'dark');
        }
    });
    // ---- Khởi tạo ----
    renderOrders('all', '');
    initChatBox();
});