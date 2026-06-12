// Seed and State Management
const STORAGE_KEY_SALARY = 'finlyft_salaries';
const STORAGE_KEY_GOODS_IN = 'finlyft_goods_in';
const STORAGE_KEY_GOODS_OUT = 'finlyft_goods_out';

const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const monthNamesFull = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

// Seed Data
const DEFAULT_SALARIES = [
    { id: 'SAL-001', date: '2026-05-25', employee: 'Budi Santoso', role: 'Staff Gudang', basic: 4000000, allowance: 500000, deduction: 100000, status: 'Paid' },
    { id: 'SAL-002', date: '2026-05-25', employee: 'Novi Fitriani', role: 'Admin Keuangan', basic: 4500000, allowance: 600000, deduction: 150000, status: 'Paid' },
    { id: 'SAL-003', date: '2026-05-25', employee: 'Rian Hidayat', role: 'Manager Operasional', basic: 7500000, allowance: 1000000, deduction: 200000, status: 'Paid' },
    { id: 'SAL-004', date: '2026-05-25', employee: 'Eko Prasetyo', role: 'Kurir / Driver', basic: 3500000, allowance: 400000, deduction: 100000, status: 'Pending' }
];

const DEFAULT_GOODS_IN = [
    { id: 'TX-IN-001', date: '2026-05-01', code: 'BRG-001', name: 'MacBook Pro M3', category: 'Elektronik', qty: 15, price: 22000000, supplier: 'PT Apple Distribution' },
    { id: 'TX-IN-002', date: '2026-05-03', code: 'BRG-002', name: 'Logitech MX Master 3S', category: 'Elektronik', qty: 30, price: 1500000, supplier: 'PT Logitech Indonesia' },
    { id: 'TX-IN-003', date: '2026-05-05', code: 'BRG-003', name: 'Meja Kerja Kayu Jati', category: 'Peralatan Kantor', qty: 10, price: 3000000, supplier: 'CV Jati Luhur' },
    { id: 'TX-IN-004', date: '2026-05-07', code: 'BRG-004', name: 'Kursi Ergonomis Steelcase', category: 'Peralatan Kantor', qty: 12, price: 8000000, supplier: 'PT Steelcase Office' },
    { id: 'TX-IN-005', date: '2026-05-12', code: 'BRG-005', name: 'Kabel Type-C Baseus', category: 'Elektronik', qty: 100, price: 80000, supplier: 'Shenzhen Tech Import' },
    { id: 'TX-IN-006', date: '2026-06-03', code: 'BRG-002', name: 'Logitech MX Master 3S', category: 'Elektronik', qty: 10, price: 1450000, supplier: 'PT Logitech Indonesia' }
];

const DEFAULT_GOODS_OUT = [
    { id: 'TX-OUT-001', date: '2026-05-10', code: 'BRG-001', name: 'MacBook Pro M3', category: 'Elektronik', qty: 5, price: 26500000, customer: 'Toko Baru Computer' },
    { id: 'TX-OUT-002', date: '2026-05-15', code: 'BRG-002', name: 'Logitech MX Master 3S', category: 'Elektronik', qty: 12, price: 1900000, customer: 'CV Surya Abadi' },
    { id: 'TX-OUT-003', date: '2026-05-18', code: 'BRG-003', name: 'Meja Kerja Kayu Jati', category: 'Peralatan Kantor', qty: 4, price: 4200000, customer: 'PT Maju Sukses' },
    { id: 'TX-OUT-004', date: '2026-05-22', code: 'BRG-004', name: 'Kursi Ergonomis Steelcase', category: 'Peralatan Kantor', qty: 6, price: 11000000, customer: 'Universitas Harapan' },
    { id: 'TX-OUT-005', date: '2026-05-28', code: 'BRG-005', name: 'Kabel Type-C Baseus', category: 'Elektronik', qty: 45, price: 125000, customer: 'Reseller Gadget MDN' },
    { id: 'TX-OUT-006', date: '2026-06-02', code: 'BRG-001', name: 'MacBook Pro M3', category: 'Elektronik', qty: 3, price: 27000000, customer: 'Toko Baru Computer' }
];

// App State
let salaries = [];
let goodsIn = [];
let goodsOut = [];
let currentView = 'dashboard';

// Charts Instances
let trendChartInstance = null;
let distChartInstance = null;

// Sorting state
let sortingState = {
    salaries: { column: 'date', order: 'desc' },
    goodsIn: { column: 'date', order: 'desc' },
    goodsOut: { column: 'date', order: 'desc' },
    stock: { column: 'code', order: 'asc' }
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initApp();
    renderAll();
});

// Load data from LocalStorage or seed defaults
function loadData() {
    const localSalaries = localStorage.getItem(STORAGE_KEY_SALARY);
    const localGoodsIn = localStorage.getItem(STORAGE_KEY_GOODS_IN);
    const localGoodsOut = localStorage.getItem(STORAGE_KEY_GOODS_OUT);

    if (localSalaries) {
        salaries = JSON.parse(localSalaries);
    } else {
        salaries = [...DEFAULT_SALARIES];
        saveSalaries();
    }

    if (localGoodsIn) {
        goodsIn = JSON.parse(localGoodsIn);
    } else {
        goodsIn = [...DEFAULT_GOODS_IN];
        saveGoodsIn();
    }

    if (localGoodsOut) {
        goodsOut = JSON.parse(localGoodsOut);
    } else {
        goodsOut = [...DEFAULT_GOODS_OUT];
        saveGoodsOut();
    }
}

// Save helpers
function saveSalaries() {
    localStorage.setItem(STORAGE_KEY_SALARY, JSON.stringify(salaries));
}

function saveGoodsIn() {
    localStorage.setItem(STORAGE_KEY_GOODS_IN, JSON.stringify(goodsIn));
}

function saveGoodsOut() {
    localStorage.setItem(STORAGE_KEY_GOODS_OUT, JSON.stringify(goodsOut));
}

// Reset Data to Seed
function resetToDefaults() {
    if (confirm('Apakah Anda yakin ingin mereset semua data ke bawaan pabrik? Semua transaksi yang baru Anda tambahkan akan terhapus.')) {
        salaries = [...DEFAULT_SALARIES];
        goodsIn = [...DEFAULT_GOODS_IN];
        goodsOut = [...DEFAULT_GOODS_OUT];
        saveSalaries();
        saveGoodsIn();
        saveGoodsOut();
        renderAll();
        showToast('Data berhasil di-reset ke bawaan.', 'success');
    }
}

// Formatters
function formatCurrency(val) {
    const parsed = Number(val);
    if (isNaN(parsed)) return 'Rp 0';
    const isNegative = parsed < 0;
    const absVal = Math.abs(parsed);
    const formatted = 'Rp ' + absVal.toLocaleString('id-ID');
    return isNegative ? `-${formatted}` : formatted;
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const year = parts[0];
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    return `${day} ${monthNamesFull[month]} ${year}`;
}

// Init Event Listeners, UI interactions
function initApp() {
    // Current date in header
    const dateSpan = document.getElementById('current-date');
    if (dateSpan) {
        const today = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateSpan.innerText = today.toLocaleDateString('id-ID', options);
    }

    // Sidebar navigation collapsible & toggles
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    const mobileToggle = document.getElementById('sidebar-mobile-toggle');

    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('sidebar-collapsed');
            
            // Adjust toggle icon direction
            const icon = collapseBtn.querySelector('i');
            if (sidebar.classList.contains('collapsed')) {
                icon.className = 'fa-solid fa-chevron-right';
            } else {
                icon.className = 'fa-solid fa-chevron-left';
            }
        });
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('mobile-active');
        });
    }

    // Close mobile sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (sidebar && sidebar.classList.contains('mobile-active') && !sidebar.contains(e.target) && e.target !== mobileToggle) {
            sidebar.classList.remove('mobile-active');
        }
    });

    // Sidebar navigation menu routing
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.getAttribute('data-target');
            switchView(target);
            
            // On mobile, collapse menu after click
            sidebar.classList.remove('mobile-active');
        });
    });

    // Shortcut links (Recent Inflow/Outflow views in Dashboard)
    const shortcuts = document.querySelectorAll('.nav-shortcut');
    shortcuts.forEach(shortcut => {
        shortcut.addEventListener('click', () => {
            const target = shortcut.getAttribute('data-target');
            const correspondingMenu = document.querySelector(`.menu-item[data-target="${target}"]`);
            if (correspondingMenu) {
                correspondingMenu.click();
            }
        });
    });

    // Reset button
    const resetBtn = document.getElementById('btn-reset-data');
    if (resetBtn) resetBtn.addEventListener('click', resetToDefaults);

    // Export CSV
    const exportBtn = document.getElementById('btn-export-csv');
    if (exportBtn) exportBtn.addEventListener('click', exportActiveViewToCSV);

    // Setup Modals Toggle logic
    setupModalHandlers('salary');
    setupModalHandlers('goods-in');
    setupModalHandlers('goods-out');

    // Dynamic Select population for Goods Out
    const goodsOutCodeSelect = document.getElementById('goods-out-code');
    if (goodsOutCodeSelect) {
        goodsOutCodeSelect.addEventListener('change', () => {
            const selectedCode = goodsOutCodeSelect.value;
            const stockItems = getStockList();
            const selectedItem = stockItems.find(item => item.code === selectedCode);
            
            const nameInput = document.getElementById('goods-out-name');
            const catInput = document.getElementById('goods-out-category');
            const qtyInput = document.getElementById('goods-out-qty');
            const indicator = document.getElementById('max-stock-indicator');
            
            if (selectedItem) {
                nameInput.value = selectedItem.name;
                catInput.value = selectedItem.category;
                
                // Show max stock available
                indicator.innerText = `(Maks: ${selectedItem.stockEnd} unit)`;
                qtyInput.max = selectedItem.stockEnd;
                qtyInput.placeholder = `Maks. ${selectedItem.stockEnd}`;
            } else {
                nameInput.value = '';
                catInput.value = '';
                indicator.innerText = '';
                qtyInput.removeAttribute('max');
                qtyInput.placeholder = '10';
            }
        });
    }

    // Modal Forms Submission Handlers
    document.getElementById('form-salary').addEventListener('submit', handleSalarySubmit);
    document.getElementById('form-goods-in').addEventListener('submit', handleGoodsInSubmit);
    document.getElementById('form-goods-out').addEventListener('submit', handleGoodsOutSubmit);

    // Realtime search handlers
    document.getElementById('salary-search').addEventListener('input', () => renderSalariesTable());
    document.getElementById('goods-in-search').addEventListener('input', () => renderGoodsInTable());
    document.getElementById('goods-out-search').addEventListener('input', () => renderGoodsOutTable());
    document.getElementById('stock-search').addEventListener('input', () => renderStockTable());

    // Sorting Headers Listeners
    setupSortingHeaders();
}

// Switch between dashboard / lists views
function switchView(viewName) {
    currentView = viewName;
    
    // Hide all views
    const views = document.querySelectorAll('.content-view');
    views.forEach(v => v.classList.remove('active-view'));
    
    // Show selected view
    const activeView = document.getElementById(`view-${viewName}`);
    if (activeView) activeView.classList.add('active-view');

    // Update Header Text
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    
    switch (viewName) {
        case 'dashboard':
            pageTitle.innerText = 'Dashboard Overview';
            pageSubtitle.innerText = 'Analisis keuangan dan performa stok real-time.';
            break;
        case 'salaries':
            pageTitle.innerText = 'Gaji Karyawan';
            pageSubtitle.innerText = 'Kelola pembayaran gaji pokok, tunjangan, dan potongan.';
            break;
        case 'goods-in':
            pageTitle.innerText = 'Barang Masuk (Inflow)';
            pageSubtitle.innerText = 'Catatan pembelian barang, supplier, dan biaya pengeluaran.';
            break;
        case 'goods-out':
            pageTitle.innerText = 'Barang Keluar (Outflow)';
            pageSubtitle.innerText = 'Catatan penjualan barang, customer, dan pendapatan masuk.';
            break;
        case 'stock':
            pageTitle.innerText = 'Stok & Inventaris';
            pageSubtitle.innerText = 'Status persediaan barang, harga rata-rata, dan evaluasi aset.';
            break;
    }

    // Re-render the relevant content to ensure everything is fresh
    renderAll();
}

// Modal management utilities
function setupModalHandlers(type) {
    const modal = document.getElementById(`modal-${type}`);
    const openBtn = document.getElementById(`btn-add-${type}`);
    const closeBtn = document.getElementById(`modal-${type}-close`);
    const cancelBtn = document.getElementById(`btn-cancel-${type}`);
    const form = document.getElementById(`form-${type}`);

    if (openBtn) {
        openBtn.addEventListener('click', () => {
            form.reset();
            document.getElementById(`${type}-id`).value = ''; // clear hidden id
            
            // Set current date as default value
            const dateInput = document.getElementById(`${type}-date`);
            if (dateInput) {
                dateInput.value = new Date().toISOString().substring(0, 10);
            }

            // For goods out, populate options from available stock
            if (type === 'goods-out') {
                populateGoodsOutCodeSelect();
            }

            // Adjust Title
            const title = document.getElementById(`modal-${type}-title`);
            if (title) {
                title.innerText = type === 'salary' ? 'Tambah Pembayaran Gaji' : 
                                  type === 'goods-in' ? 'Tambah Transaksi Barang Masuk' : 
                                  'Tambah Transaksi Barang Keluar';
            }

            modal.classList.add('active');
        });
    }

    const closeModal = () => modal.classList.remove('active');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openEditModal(type, id) {
    const modal = document.getElementById(`modal-${type}`);
    const form = document.getElementById(`form-${type}`);
    const title = document.getElementById(`modal-${type}-title`);

    if (title) {
        title.innerText = type === 'salary' ? 'Edit Pembayaran Gaji' : 
                          type === 'goods-in' ? 'Edit Transaksi Barang Masuk' : 
                          'Edit Transaksi Barang Keluar';
    }

    form.reset();

    if (type === 'salary') {
        const item = salaries.find(s => s.id === id);
        if (item) {
            document.getElementById('salary-id').value = item.id;
            document.getElementById('salary-employee').value = item.employee;
            document.getElementById('salary-role').value = item.role;
            document.getElementById('salary-date').value = item.date;
            document.getElementById('salary-basic').value = item.basic;
            document.getElementById('salary-allowance').value = item.allowance;
            document.getElementById('salary-deduction').value = item.deduction;
            document.getElementById('salary-status').value = item.status;
        }
    } else if (type === 'goods-in') {
        const item = goodsIn.find(g => g.id === id);
        if (item) {
            document.getElementById('goods-in-id').value = item.id;
            document.getElementById('goods-in-code').value = item.code;
            document.getElementById('goods-in-name').value = item.name;
            document.getElementById('goods-in-category').value = item.category;
            document.getElementById('goods-in-date').value = item.date;
            document.getElementById('goods-in-qty').value = item.qty;
            document.getElementById('goods-in-price').value = item.price;
            document.getElementById('goods-in-supplier').value = item.supplier;
        }
    } else if (type === 'goods-out') {
        // First populate choices to include the item code even if stock is now 0
        populateGoodsOutCodeSelect(true, id);
        const item = goodsOut.find(g => g.id === id);
        if (item) {
            document.getElementById('goods-out-id').value = item.id;
            document.getElementById('goods-out-code').value = item.code;
            document.getElementById('goods-out-name').value = item.name;
            document.getElementById('goods-out-category').value = item.category;
            document.getElementById('goods-out-date').value = item.date;
            document.getElementById('goods-out-qty').value = item.qty;
            document.getElementById('goods-out-price').value = item.price;
            document.getElementById('goods-out-customer').value = item.customer;
            
            // Show stock helper details
            const stockItems = getStockList(id); // exclude current tx from calculation to know available stock
            const selectedItem = stockItems.find(s => s.code === item.code);
            const qtyInput = document.getElementById('goods-out-qty');
            const indicator = document.getElementById('max-stock-indicator');
            if (selectedItem) {
                indicator.innerText = `(Maks: ${selectedItem.stockEnd} unit)`;
                qtyInput.max = selectedItem.stockEnd;
            }
        }
    }

    modal.classList.add('active');
}

// Populate select codes for goods-out modal based on available stocks
function populateGoodsOutCodeSelect(isEdit = false, editingTxId = null) {
    const select = document.getElementById('goods-out-code');
    if (!select) return;

    // Clear previous dynamic items
    select.innerHTML = '<option value="" disabled selected>Pilih Barang (Dari Stok)</option>';

    // Get stock list. If editing, we ignore the current transaction's quantity consumed 
    // to calculate the true available stock before this edit.
    const stocks = getStockList(editingTxId);
    
    // Filter stocks that have quantity > 0
    stocks.forEach(stock => {
        if (stock.stockEnd > 0) {
            const option = document.createElement('option');
            option.value = stock.code;
            option.textContent = `${stock.code} - ${stock.name} (Stok: ${stock.stockEnd})`;
            select.appendChild(option);
        }
    });
}

// Calculate dynamic Stock List from Goods In and Goods Out
// Optional parameter: excludeOutflowTxId represents a Goods Out transaction ID we want to ignore in the calculations
// (useful when calculating maximum limit during editing that transaction)
function getStockList(excludeOutflowTxId = null) {
    const stockMap = {};

    // 1. Process Goods In (Increases stock)
    goodsIn.forEach(item => {
        if (!stockMap[item.code]) {
            stockMap[item.code] = {
                code: item.code,
                name: item.name,
                category: item.category,
                stockIn: 0,
                stockOut: 0,
                totalBuyCost: 0,
                buyTxCount: 0,
                lastSellPrice: 0,
                lastSellDate: ''
            };
        }
        stockMap[item.code].stockIn += Number(item.qty);
        stockMap[item.code].totalBuyCost += (Number(item.qty) * Number(item.price));
        stockMap[item.code].buyTxCount += Number(item.qty);
        
        // Ensure name/category matches latest entry
        stockMap[item.code].name = item.name;
        stockMap[item.code].category = item.category;
    });

    // 2. Process Goods Out (Decreases stock)
    goodsOut.forEach(item => {
        if (item.id === excludeOutflowTxId) return; // skip if excluded

        if (!stockMap[item.code]) {
            stockMap[item.code] = {
                code: item.code,
                name: item.name,
                category: item.category,
                stockIn: 0,
                stockOut: 0,
                totalBuyCost: 0,
                buyTxCount: 0,
                lastSellPrice: 0,
                lastSellDate: ''
            };
        }
        stockMap[item.code].stockOut += Number(item.qty);
        
        // Track last sell price and date
        if (!stockMap[item.code].lastSellDate || item.date >= stockMap[item.code].lastSellDate) {
            stockMap[item.code].lastSellPrice = Number(item.price);
            stockMap[item.code].lastSellDate = item.date;
        }
    });

    // Convert map to list and compute remaining fields
    const stockList = Object.values(stockMap).map(item => {
        const stockEnd = item.stockIn - item.stockOut;
        const avgBuyPrice = item.buyTxCount > 0 ? Math.round(item.totalBuyCost / item.buyTxCount) : 0;
        
        let status = 'Aman';
        if (stockEnd === 0) {
            status = 'Habis';
        } else if (stockEnd <= 5) {
            status = 'Menipis';
        }

        return {
            code: item.code,
            name: item.name,
            category: item.category,
            stockIn: item.stockIn,
            stockOut: item.stockOut,
            stockEnd: stockEnd,
            avgBuyPrice: avgBuyPrice,
            lastSellPrice: item.lastSellPrice,
            status: status
        };
    });

    return stockList;
}

// Form Validation and Submission Logic
function handleSalarySubmit(e) {
    e.preventDefault();
    const id = document.getElementById('salary-id').value;
    const employee = document.getElementById('salary-employee').value.trim();
    const role = document.getElementById('salary-role').value;
    const date = document.getElementById('salary-date').value;
    const basic = Number(document.getElementById('salary-basic').value);
    const allowance = Number(document.getElementById('salary-allowance').value || 0);
    const deduction = Number(document.getElementById('salary-deduction').value || 0);
    const status = document.getElementById('salary-status').value;

    // Validation
    if (!employee || !role || !date || basic < 0 || allowance < 0 || deduction < 0) {
        showToast('Validasi Gagal! Harap periksa input nominal.', 'danger');
        return;
    }

    if (id) {
        // Edit Mode
        const index = salaries.findIndex(s => s.id === id);
        if (index !== -1) {
            salaries[index] = { id, date, employee, role, basic, allowance, deduction, status };
            showToast('Transaksi gaji berhasil diperbarui.', 'success');
        }
    } else {
        // Add Mode
        const newId = `SAL-${Date.now().toString().slice(-4)}`;
        salaries.push({ id: newId, date, employee, role, basic, allowance, deduction, status });
        showToast('Transaksi gaji berhasil ditambahkan.', 'success');
    }

    saveSalaries();
    document.getElementById('modal-salary').classList.remove('active');
    renderAll();
}

function handleGoodsInSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('goods-in-id').value;
    const code = document.getElementById('goods-in-code').value.trim().toUpperCase();
    const name = document.getElementById('goods-in-name').value.trim();
    const category = document.getElementById('goods-in-category').value;
    const date = document.getElementById('goods-in-date').value;
    const qty = Number(document.getElementById('goods-in-qty').value);
    const price = Number(document.getElementById('goods-in-price').value);
    const supplier = document.getElementById('goods-in-supplier').value.trim();

    // Validation
    if (!code || !name || !category || !date || qty <= 0 || price < 0 || !supplier) {
        showToast('Validasi Gagal! Harap periksa kelengkapan input & Qty harus > 0.', 'danger');
        return;
    }

    if (id) {
        // Edit Mode
        const index = goodsIn.findIndex(g => g.id === id);
        if (index !== -1) {
            goodsIn[index] = { id, date, code, name, category, qty, price, supplier };
            showToast('Transaksi barang masuk diperbarui.', 'success');
        }
    } else {
        // Add Mode
        const newId = `TX-IN-${Date.now().toString().slice(-4)}`;
        goodsIn.push({ id: newId, date, code, name, category, qty, price, supplier });
        showToast('Transaksi barang masuk ditambahkan.', 'success');
    }

    saveGoodsIn();
    document.getElementById('modal-goods-in').classList.remove('active');
    renderAll();
}

function handleGoodsOutSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('goods-out-id').value;
    const code = document.getElementById('goods-out-code').value;
    const name = document.getElementById('goods-out-name').value;
    const category = document.getElementById('goods-out-category').value;
    const date = document.getElementById('goods-out-date').value;
    const qty = Number(document.getElementById('goods-out-qty').value);
    const price = Number(document.getElementById('goods-out-price').value);
    const customer = document.getElementById('goods-out-customer').value.trim();

    // Validation
    if (!code || !name || !date || qty <= 0 || price < 0 || !customer) {
        showToast('Validasi Gagal! Harap pilih barang & pastikan Qty > 0.', 'danger');
        return;
    }

    // Dynamic stock limit validation
    const stockItems = getStockList(id); // ignore this transaction if we are editing it
    const productStock = stockItems.find(s => s.code === code);
    const availableStock = productStock ? productStock.stockEnd : 0;

    if (qty > availableStock) {
        showToast(`Stok Tidak Cukup! Stok tersedia hanya ${availableStock} unit.`, 'danger');
        return;
    }

    if (id) {
        // Edit Mode
        const index = goodsOut.findIndex(g => g.id === id);
        if (index !== -1) {
            goodsOut[index] = { id, date, code, name, category, qty, price, customer };
            showToast('Transaksi barang keluar diperbarui.', 'success');
        }
    } else {
        // Add Mode
        const newId = `TX-OUT-${Date.now().toString().slice(-4)}`;
        goodsOut.push({ id: newId, date, code, name, category, qty, price, customer });
        showToast('Transaksi barang keluar ditambahkan.', 'success');
    }

    saveGoodsOut();
    document.getElementById('modal-goods-out').classList.remove('active');
    renderAll();
}

// Delete item confirmation and action
function deleteItem(type, id) {
    let confirmMsg = 'Apakah Anda yakin ingin menghapus transaksi ini?';
    if (type === 'goods-in') {
        // Extra check if deleting goods-in breaks stock consistency (goes negative)
        const item = goodsIn.find(g => g.id === id);
        if (item) {
            const stocks = getStockList();
            const prodStock = stocks.find(s => s.code === item.code);
            if (prodStock && (prodStock.stockEnd - item.qty < 0)) {
                showToast(`Tidak bisa menghapus! Penghapusan ini akan menyebabkan stok ${item.code} menjadi negatif.`, 'danger');
                return;
            }
        }
    }
    
    if (confirm(confirmMsg)) {
        if (type === 'salary') {
            salaries = salaries.filter(s => s.id !== id);
            saveSalaries();
            showToast('Pembayaran gaji dihapus.', 'success');
        } else if (type === 'goods-in') {
            goodsIn = goodsIn.filter(g => g.id !== id);
            saveGoodsIn();
            showToast('Transaksi barang masuk dihapus.', 'success');
        } else if (type === 'goods-out') {
            goodsOut = goodsOut.filter(g => g.id !== id);
            saveGoodsOut();
            showToast('Transaksi barang keluar dihapus.', 'success');
        }
        renderAll();
    }
}

// Render everything based on current state
function renderAll() {
    renderKPIs();
    renderCharts();
    
    if (currentView === 'dashboard') {
        renderDashboardRecentTables();
    } else if (currentView === 'salaries') {
        renderSalariesTable();
    } else if (currentView === 'goods-in') {
        renderGoodsInTable();
    } else if (currentView === 'goods-out') {
        renderGoodsOutTable();
    } else if (currentView === 'stock') {
        renderStockTable();
    }
}

// Updates KPI cards in dashboard
function renderKPIs() {
    // 1. Total Income (Barang Keluar)
    let totalIncome = goodsOut.reduce((sum, item) => sum + (Number(item.qty) * Number(item.price)), 0);
    
    // 2. Salary Expense
    let totalSalaryExpense = salaries.reduce((sum, item) => sum + (Number(item.basic) + Number(item.allowance) - Number(item.deduction)), 0);

    // 3. Purchase Expense (Barang Masuk)
    let totalPurchaseExpense = goodsIn.reduce((sum, item) => sum + (Number(item.qty) * Number(item.price)), 0);

    // 4. Total Expense = Purchase + Salaries
    let totalExpense = totalPurchaseExpense + totalSalaryExpense;

    // 5. Net Balance = Income - Expense
    let netBalance = totalIncome - totalExpense;

    // Apply values to UI
    document.getElementById('stat-total-inflow').innerText = formatCurrency(totalIncome);
    document.getElementById('stat-total-outflow').innerText = formatCurrency(totalExpense);
    document.getElementById('stat-total-salary').innerText = formatCurrency(totalSalaryExpense);
    
    const netBalanceEl = document.getElementById('stat-net-balance');
    const netBalanceStatusEl = document.getElementById('stat-net-balance-status');
    const balanceCard = document.querySelector('.balance-glow');

    netBalanceEl.innerText = formatCurrency(netBalance);
    
    if (netBalance >= 0) {
        netBalanceStatusEl.innerText = 'Profit Bersih';
        netBalanceStatusEl.className = 'stat-trend trend-balance';
        if (balanceCard) {
            balanceCard.classList.remove('balance-glow-negative');
        }
    } else {
        netBalanceStatusEl.innerText = 'Defisit / Rugi Bersih';
        netBalanceStatusEl.className = 'stat-trend trend-balance-negative';
        if (balanceCard) {
            balanceCard.classList.add('balance-glow-negative');
        }
    }

    // Update stock alert counter badge in navbar/stocks view
    const stockList = getStockList();
    const lowStockCount = stockList.filter(s => s.stockEnd <= 5).length;
    const lowStockCounter = document.getElementById('low-stock-counter');
    if (lowStockCounter) {
        lowStockCounter.innerText = `${lowStockCount} Barang Stok Rendah/Habis`;
        if (lowStockCount > 0) {
            lowStockCounter.className = 'badge badge-danger';
        } else {
            lowStockCounter.className = 'badge badge-success';
            lowStockCounter.innerHTML = '<i class="fa-solid fa-check-double"></i> Stok Aman';
        }
    }
}

// Render interactive charts using Chart.js
function renderCharts() {
    if (currentView !== 'dashboard') return;

    const ctxTrend = document.getElementById('financialTrendChart');
    const ctxDist = document.getElementById('financialDistributionChart');

    if (!ctxTrend || !ctxDist) return;

    // Destroy existing instances to prevent overlays
    if (trendChartInstance) trendChartInstance.destroy();
    if (distChartInstance) distChartInstance.destroy();

    // 1. Process data for trend chart (Pemasukan vs Pengeluaran per bulan)
    const monthlyData = getMonthlyData();

    // Custom dark-theme styling helper for charts
    const gridColor = 'rgba(255, 255, 255, 0.05)';
    const textColor = '#94a3b8'; // Slate grey

    trendChartInstance = new Chart(ctxTrend, {
        type: 'bar',
        data: {
            labels: monthlyData.labels,
            datasets: [
                {
                    label: 'Pemasukan (Inflow)',
                    data: monthlyData.incomeData,
                    backgroundColor: '#10b981', // Emerald Dark Green
                    borderRadius: 6,
                    maxBarThickness: 32
                },
                {
                    label: 'Pengeluaran (Outflow)',
                    data: monthlyData.expenseData,
                    backgroundColor: '#1e293b', // Grey Navy
                    borderColor: '#4b5563',
                    borderWidth: 1.5,
                    borderRadius: 6,
                    maxBarThickness: 32
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor, font: { family: 'Plus Jakarta Sans', weight: '500' } }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return ` ${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: textColor, font: { family: 'Plus Jakarta Sans' } }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: {
                        color: textColor,
                        font: { family: 'Plus Jakarta Sans' },
                        callback: function(value) {
                            return 'Rp ' + (value >= 1e6 ? (value / 1e6) + 'jt' : value.toLocaleString('id-ID'));
                        }
                    }
                }
            }
        }
    });

    // 2. Process data for distribution chart (Expenses distribution: Salaries vs Goods category purchase)
    const distData = getDistributionData();
    const colorsArr = [
        '#047857', // Primary Dark Green
        '#10b981', // Success Emerald
        '#0284c7', // Navy Blue
        '#f59e0b', // Warning Amber
        '#f43f5e', // Rose Red
        '#6366f1', // Indigo
        '#8b5cf6'  // Purple
    ];

    distChartInstance = new Chart(ctxDist, {
        type: 'doughnut',
        data: {
            labels: distData.labels,
            datasets: [{
                data: distData.data,
                backgroundColor: colorsArr.slice(0, distData.labels.length),
                borderWidth: 2,
                borderColor: '#141a2e', // Card background color
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        padding: 15,
                        font: { family: 'Plus Jakarta Sans', size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            const val = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percent = ((val / total) * 100).toFixed(1);
                            return ` ${context.label}: ${formatCurrency(val)} (${percent}%)`;
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });
}

// Helpers to group transactions by month
function getMonthlyData() {
    const monthlyMap = {}; // key: "YYYY-MM"
    
    goodsOut.forEach(item => {
        const monthKey = item.date.substring(0, 7); // "YYYY-MM"
        if (!monthlyMap[monthKey]) monthlyMap[monthKey] = { income: 0, expense: 0 };
        monthlyMap[monthKey].income += Number(item.qty) * Number(item.price);
    });
    
    goodsIn.forEach(item => {
        const monthKey = item.date.substring(0, 7);
        if (!monthlyMap[monthKey]) monthlyMap[monthKey] = { income: 0, expense: 0 };
        monthlyMap[monthKey].expense += Number(item.qty) * Number(item.price);
    });
    
    salaries.forEach(item => {
        const monthKey = item.date.substring(0, 7);
        if (!monthlyMap[monthKey]) monthlyMap[monthKey] = { income: 0, expense: 0 };
        const totalSalary = Number(item.basic) + Number(item.allowance) - Number(item.deduction);
        monthlyMap[monthKey].expense += totalSalary;
    });
    
    // Sort chronological
    const sortedKeys = Object.keys(monthlyMap).sort();
    
    const labels = [];
    const incomeData = [];
    const expenseData = [];
    
    sortedKeys.forEach(key => {
        const [year, month] = key.split("-");
        const monthName = monthNames[parseInt(month, 10) - 1];
        labels.push(`${monthName} ${year}`);
        incomeData.push(monthlyMap[key].income);
        expenseData.push(monthlyMap[key].expense);
    });
    
    // Fallback if empty
    if (labels.length === 0) {
        labels.push('Tanpa Data');
        incomeData.push(0);
        expenseData.push(0);
    }

    return { labels, incomeData, expenseData };
}

// Helpers to get expenses split by Categories (Salaries vs Goods types)
function getDistributionData() {
    let totalSalary = salaries.reduce((sum, item) => sum + (Number(item.basic) + Number(item.allowance) - Number(item.deduction)), 0);
    
    const categoryExpenses = {};
    if (totalSalary > 0) {
        categoryExpenses["Gaji Karyawan"] = totalSalary;
    }
    
    goodsIn.forEach(item => {
        const cat = `Belanja ${item.category || "Lainnya"}`;
        const totalCost = Number(item.qty) * Number(item.price);
        if (!categoryExpenses[cat]) {
            categoryExpenses[cat] = 0;
        }
        categoryExpenses[cat] += totalCost;
    });
    
    const labels = Object.keys(categoryExpenses);
    const data = Object.values(categoryExpenses);

    // Fallback if empty
    if (labels.length === 0) {
        labels.push('Belum Ada Pengeluaran');
        data.push(0);
    }
    
    return { labels, data };
}

// Render dashboard home recent lists
function renderDashboardRecentTables() {
    const recentGoodsInBody = document.getElementById('recent-goods-in-tbody');
    const recentGoodsOutBody = document.getElementById('recent-goods-out-tbody');

    if (!recentGoodsInBody || !recentGoodsOutBody) return;

    // 1. Sort goods in by date desc and limit to 5
    const latestIn = [...goodsIn].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    recentGoodsInBody.innerHTML = '';
    
    if (latestIn.length === 0) {
        recentGoodsInBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Belum ada barang masuk.</td></tr>';
    } else {
        latestIn.forEach(item => {
            const tr = document.createElement('tr');
            const totalCost = Number(item.qty) * Number(item.price);
            tr.innerHTML = `
                <td>${formatDate(item.date)}</td>
                <td><span class="text-bold">${item.name}</span><br><small class="text-muted">${item.code}</small></td>
                <td>${item.supplier}</td>
                <td><span class="text-danger">${formatCurrency(totalCost)}</span></td>
            `;
            recentGoodsInBody.appendChild(tr);
        });
    }

    // 2. Sort goods out by date desc and limit to 5
    const latestOut = [...goodsOut].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    recentGoodsOutBody.innerHTML = '';

    if (latestOut.length === 0) {
        recentGoodsOutBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Belum ada barang keluar.</td></tr>';
    } else {
        latestOut.forEach(item => {
            const tr = document.createElement('tr');
            const totalValue = Number(item.qty) * Number(item.price);
            tr.innerHTML = `
                <td>${formatDate(item.date)}</td>
                <td><span class="text-bold">${item.name}</span><br><small class="text-muted">${item.code}</small></td>
                <td>${item.customer}</td>
                <td><span class="text-success">${formatCurrency(totalValue)}</span></td>
            `;
            recentGoodsOutBody.appendChild(tr);
        });
    }
}

// Render Salaries view Table with Search, Filter & Sort
function renderSalariesTable() {
    const tbody = document.getElementById('salary-tbody');
    const searchVal = document.getElementById('salary-search').value.toLowerCase();
    if (!tbody) return;

    let filtered = salaries.filter(item => 
        item.employee.toLowerCase().includes(searchVal) ||
        item.role.toLowerCase().includes(searchVal) ||
        item.id.toLowerCase().includes(searchVal)
    );

    // Apply Sorting
    const sortCol = sortingState.salaries.column;
    const sortOrder = sortingState.salaries.order;

    filtered.sort((a, b) => {
        let valA = a[sortCol];
        let valB = b[sortCol];

        if (sortCol === 'basic' || sortCol === 'allowance' || sortCol === 'deduction') {
            valA = Number(valA);
            valB = Number(valB);
        } else if (sortCol === 'total') {
            valA = Number(a.basic) + Number(a.allowance) - Number(a.deduction);
            valB = Number(b.basic) + Number(b.allowance) - Number(b.deduction);
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="text-center text-muted">Tidak ada data gaji karyawan ditemukan.</td></tr>';
        return;
    }

    filtered.forEach(item => {
        const total = Number(item.basic) + Number(item.allowance) - Number(item.deduction);
        const tr = document.createElement('tr');
        
        const statusBadge = item.status === 'Paid' ? 
            `<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> Paid</span>` : 
            `<span class="badge badge-warning"><i class="fa-solid fa-circle-pause"></i> Pending</span>`;

        tr.innerHTML = `
            <td><code>${item.id}</code></td>
            <td>${formatDate(item.date)}</td>
            <td class="text-bold">${item.employee}</td>
            <td><span class="role-badge">${item.role}</span></td>
            <td>${formatCurrency(item.basic)}</td>
            <td>${formatCurrency(item.allowance)}</td>
            <td>${formatCurrency(item.deduction)}</td>
            <td class="text-bold text-danger">${formatCurrency(total)}</td>
            <td>${statusBadge}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="openEditModal('salary', '${item.id}')" title="Edit Transaksi">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteItem('salary', '${item.id}')" title="Hapus Transaksi">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Goods In view Table with Search, Filter & Sort
function renderGoodsInTable() {
    const tbody = document.getElementById('goods-in-tbody');
    const searchVal = document.getElementById('goods-in-search').value.toLowerCase();
    if (!tbody) return;

    let filtered = goodsIn.filter(item => 
        item.name.toLowerCase().includes(searchVal) ||
        item.code.toLowerCase().includes(searchVal) ||
        item.supplier.toLowerCase().includes(searchVal) ||
        item.category.toLowerCase().includes(searchVal) ||
        item.id.toLowerCase().includes(searchVal)
    );

    // Apply Sorting
    const sortCol = sortingState.goodsIn.column;
    const sortOrder = sortingState.goodsIn.order;

    filtered.sort((a, b) => {
        let valA = a[sortCol];
        let valB = b[sortCol];

        if (sortCol === 'qty' || sortCol === 'price') {
            valA = Number(valA);
            valB = Number(valB);
        } else if (sortCol === 'total') {
            valA = Number(a.qty) * Number(a.price);
            valB = Number(b.qty) * Number(b.price);
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="text-center text-muted">Tidak ada transaksi barang masuk ditemukan.</td></tr>';
        return;
    }

    filtered.forEach(item => {
        const total = Number(item.qty) * Number(item.price);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><code>${item.id}</code></td>
            <td>${formatDate(item.date)}</td>
            <td><code>${item.code}</code></td>
            <td class="text-bold">${item.name}</td>
            <td><span class="category-badge">${item.category}</span></td>
            <td class="text-center">${item.qty}</td>
            <td>${formatCurrency(item.price)}</td>
            <td class="text-bold text-danger">${formatCurrency(total)}</td>
            <td>${item.supplier}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="openEditModal('goods-in', '${item.id}')" title="Edit Transaksi">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteItem('goods-in', '${item.id}')" title="Hapus Transaksi">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Goods Out view Table with Search, Filter & Sort
function renderGoodsOutTable() {
    const tbody = document.getElementById('goods-out-tbody');
    const searchVal = document.getElementById('goods-out-search').value.toLowerCase();
    if (!tbody) return;

    let filtered = goodsOut.filter(item => 
        item.name.toLowerCase().includes(searchVal) ||
        item.code.toLowerCase().includes(searchVal) ||
        item.customer.toLowerCase().includes(searchVal) ||
        item.category.toLowerCase().includes(searchVal) ||
        item.id.toLowerCase().includes(searchVal)
    );

    // Apply Sorting
    const sortCol = sortingState.goodsOut.column;
    const sortOrder = sortingState.goodsOut.order;

    filtered.sort((a, b) => {
        let valA = a[sortCol];
        let valB = b[sortCol];

        if (sortCol === 'qty' || sortCol === 'price') {
            valA = Number(valA);
            valB = Number(valB);
        } else if (sortCol === 'total') {
            valA = Number(a.qty) * Number(a.price);
            valB = Number(b.qty) * Number(b.price);
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="10" class="text-center text-muted">Tidak ada transaksi barang keluar ditemukan.</td></tr>';
        return;
    }

    filtered.forEach(item => {
        const total = Number(item.qty) * Number(item.price);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><code>${item.id}</code></td>
            <td>${formatDate(item.date)}</td>
            <td><code>${item.code}</code></td>
            <td class="text-bold">${item.name}</td>
            <td><span class="category-badge">${item.category}</span></td>
            <td class="text-center">${item.qty}</td>
            <td>${formatCurrency(item.price)}</td>
            <td class="text-bold text-success">${formatCurrency(total)}</td>
            <td>${item.customer}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="openEditModal('goods-out', '${item.id}')" title="Edit Transaksi">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteItem('goods-out', '${item.id}')" title="Hapus Transaksi">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Stock summary table
function renderStockTable() {
    const tbody = document.getElementById('stock-tbody');
    const searchVal = document.getElementById('stock-search').value.toLowerCase();
    if (!tbody) return;

    const stocks = getStockList();
    
    let filtered = stocks.filter(item => 
        item.name.toLowerCase().includes(searchVal) ||
        item.code.toLowerCase().includes(searchVal) ||
        item.category.toLowerCase().includes(searchVal)
    );

    // Apply Sorting
    const sortCol = sortingState.stock.column;
    const sortOrder = sortingState.stock.order;

    filtered.sort((a, b) => {
        let valA = a[sortCol];
        let valB = b[sortCol];

        if (sortCol === 'stockIn' || sortCol === 'stockOut' || sortCol === 'stockEnd' || sortCol === 'avgBuyPrice' || sortCol === 'lastSellPrice') {
            valA = Number(valA);
            valB = Number(valB);
        }

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center text-muted">Data stok kosong atau tidak ditemukan.</td></tr>';
        return;
    }

    filtered.forEach(item => {
        const tr = document.createElement('tr');
        
        let statusBadge = `<span class="badge badge-success"><i class="fa-solid fa-check"></i> Aman</span>`;
        if (item.status === 'Habis') {
            statusBadge = `<span class="badge badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Habis (0)</span>`;
        } else if (item.status === 'Menipis') {
            statusBadge = `<span class="badge badge-warning"><i class="fa-solid fa-circle-exclamation"></i> Menipis (<=5)</span>`;
        }

        tr.innerHTML = `
            <td><code>${item.code}</code></td>
            <td class="text-bold">${item.name}</td>
            <td><span class="category-badge">${item.category}</span></td>
            <td class="text-center text-info">${item.stockIn}</td>
            <td class="text-center text-warning">${item.stockOut}</td>
            <td class="text-center text-bold ${item.stockEnd <= 5 ? 'text-danger' : 'text-success'}">${item.stockEnd}</td>
            <td>${formatCurrency(item.avgBuyPrice)}</td>
            <td>${item.lastSellPrice > 0 ? formatCurrency(item.lastSellPrice) : '-'}</td>
            <td>${statusBadge}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Setup sorting header indicators and triggers
function setupSortingHeaders() {
    const tableHeaders = document.querySelectorAll('th[data-sort]');
    
    tableHeaders.forEach(th => {
        // Add sorting indicator element
        const indicator = document.createElement('span');
        indicator.className = 'sort-indicator';
        indicator.innerHTML = ' <i class="fa-solid fa-sort"></i>';
        th.appendChild(indicator);
        th.style.cursor = 'pointer';

        th.addEventListener('click', () => {
            const tableType = th.getAttribute('data-table'); // 'salaries', 'goodsIn', 'goodsOut', 'stock'
            const column = th.getAttribute('data-sort');
            
            // Toggle order
            const currentOrder = sortingState[tableType].column === column ? sortingState[tableType].order : '';
            const newOrder = currentOrder === 'asc' ? 'desc' : 'asc';
            
            // Reset indicators on siblings
            const parentTable = th.closest('table');
            parentTable.querySelectorAll('th[data-sort] .sort-indicator i').forEach(icon => {
                icon.className = 'fa-solid fa-sort';
            });

            // Update icon on current header
            const icon = th.querySelector('.sort-indicator i');
            if (newOrder === 'asc') {
                icon.className = 'fa-solid fa-caret-up';
            } else {
                icon.className = 'fa-solid fa-caret-down';
            }

            // Save sorting state & re-render
            sortingState[tableType].column = column;
            sortingState[tableType].order = newOrder;

            if (tableType === 'salaries') renderSalariesTable();
            else if (tableType === 'goodsIn') renderGoodsInTable();
            else if (tableType === 'goodsOut') renderGoodsOutTable();
            else if (tableType === 'stock') renderStockTable();
        });
    });
}

// Show Toast Notification
function showToast(message, type = 'primary') {
    const container = document.getElementById('notification-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-solid fa-bell';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    else if (type === 'danger') iconClass = 'fa-solid fa-circle-exclamation';
    else if (type === 'warning') iconClass = 'fa-solid fa-triangle-exclamation';

    toast.innerHTML = `
        <i class="${iconClass}"></i>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove toast after 3.5s
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(15px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}

// Export active view data to CSV
function exportActiveViewToCSV() {
    let filename = '';
    let csvContent = '';
    
    if (currentView === 'dashboard') {
        showToast('Untuk mengexport CSV, harap masuk ke menu tabel detail (Gaji/Barang/Stok).', 'warning');
        return;
    }

    if (currentView === 'salaries') {
        filename = `Laporan_Gaji_Karyawan_${new Date().toISOString().substring(0, 10)}.csv`;
        csvContent = 'ID Pembayaran,Tanggal Transaksi,Nama Karyawan,Jabatan,Gaji Pokok (Rp),Tunjangan (Rp),Potongan (Rp),Total Diterima (Rp),Status Pembayaran\n';
        salaries.forEach(item => {
            const total = item.basic + item.allowance - item.deduction;
            csvContent += `"${item.id}","${item.date}","${item.employee}","${item.role}",${item.basic},${item.allowance},${item.deduction},${total},"${item.status}"\n`;
        });
    } else if (currentView === 'goods-in') {
        filename = `Laporan_Barang_Masuk_${new Date().toISOString().substring(0, 10)}.csv`;
        csvContent = 'ID Transaksi,Tanggal,Kode Barang,Nama Barang,Kategori,Jumlah (Qty),Harga Beli (Rp),Total Pengeluaran (Rp),Supplier\n';
        goodsIn.forEach(item => {
            const total = item.qty * item.price;
            csvContent += `"${item.id}","${item.date}","${item.code}","${item.name}","${item.category}",${item.qty},${item.price},${total},"${item.supplier}"\n`;
        });
    } else if (currentView === 'goods-out') {
        filename = `Laporan_Barang_Keluar_${new Date().toISOString().substring(0, 10)}.csv`;
        csvContent = 'ID Transaksi,Tanggal,Kode Barang,Nama Barang,Kategori,Jumlah (Qty),Harga Jual (Rp),Total Pendapatan (Rp),Pelanggan\n';
        goodsOut.forEach(item => {
            const total = item.qty * item.price;
            csvContent += `"${item.id}","${item.date}","${item.code}","${item.name}","${item.category}",${item.qty},${item.price},${total},"${item.customer}"\n`;
        });
    } else if (currentView === 'stock') {
        filename = `Laporan_Stok_Barang_${new Date().toISOString().substring(0, 10)}.csv`;
        csvContent = 'Kode Barang,Nama Barang,Kategori,Stok Masuk,Stok Keluar,Stok Akhir,Harga Beli Rata-rata (Rp),Harga Jual Terakhir (Rp),Status Stok\n';
        const stocks = getStockList();
        stocks.forEach(item => {
            csvContent += `"${item.code}","${item.name}","${item.category}",${item.stockIn},${item.stockOut},${item.stockEnd},${item.avgBuyPrice},${item.lastSellPrice},"${item.status}"\n`;
        });
    }

    // Download processing
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Berhasil mendownload CSV: ${filename}`, 'success');
    }
}
