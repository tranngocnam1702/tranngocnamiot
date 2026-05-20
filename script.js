// Kết nối đến Broker HiveMQ qua cổng bảo mật 8884
const client = mqtt.connect('wss://broker.hivemq.com:8884/mqtt');

// Khi kết nối thành công
client.on('connect', () => {
    console.log("Đã kết nối MQTT thành công!");
    // Đăng ký nhận dữ liệu từ xưởng (Tận dụng lại topic cũ)
    client.subscribe('namsmt/xuong/nhietdo');
    client.subscribe('namsmt/xuong/trangthai');
});

// Xử lý khi có dữ liệu từ ESP32 gửi về xưởng
client.on('message', (topic, message) => {
    const payload = message.toString();
    console.log(`Nhận dữ liệu từ [${topic}]: ${payload}`);

    // XỬ LÝ DỮ LIỆU CẢM BIẾN ÁNH SÁNG
    if (topic === 'namsmt/xuong/nhietdo') {
        const lightValue = parseFloat(payload);
        
        // Hiển thị con số (0 hoặc 100) kèm ký tự %
        const tempElement = document.getElementById('temp');
        if (tempElement) {
            tempElement.innerText = lightValue.toFixed(0) + " %";
            
            // Đổi màu chữ động để thầy cô chấm điểm trực quan hơn
            if (lightValue === 100) {
                tempElement.style.color = "#dfa500"; // Màu vàng ánh sáng khi TRỜI SÁNG
            } else {
                tempElement.style.color = "#555555"; // Màu xám tối khi TRỜI TỐI
            }
        }
    }

    // XỬ LÝ TRẠNG THÁI ĐÈN (Giữ nguyên logic của Nam)
    if (topic === 'namsmt/xuong/trangthai') {
        const statusElement = document.getElementById('status');
        if (statusElement) {
            statusElement.innerText = payload;
            
            // Đổi màu chữ trạng thái hệ thống cho đẹp mắt
            if (payload === "ON") {
                statusElement.style.color = "#2ecc71"; // Xanh lá
            } else {
                statusElement.style.color = "#e74c3c"; // Đỏ
            }
        }
    }
});

// Gửi lệnh điều khiển khi bấm nút trên giao diện Web (Giữ nguyên của Nam)
document.getElementById('btnOn').onclick = () => {
    client.publish('namsmt/xuong/dieukhien', '1');
    console.log("Đã gửi lệnh: BẬT ĐÈN (1)");
};

document.getElementById('btnOff').onclick = () => {
    client.publish('namsmt/xuong/dieukhien', '0');
    console.log("Đã gửi lệnh: TẮT ĐÈN (0)");
};