// Hàm hiển thị thông báo khi bấm nút mua
function themVaoGio(tenCa) {
    alert("Chúc mừng! Bạn đã thêm " + tenCa + " vào giỏ hàng thành công.");
}

// Hàm cuộn màn hình xuống phần sản phẩm
function cuonXuong() {
    document.getElementById('san-pham').scrollIntoView({ 
        behavior: 'smooth' 
    });
}