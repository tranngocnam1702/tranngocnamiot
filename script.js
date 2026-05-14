// Kết nối đến Broker HiveMQ
const client = mqtt.connect('wss://broker.hivemq.com:8081/mqtt');

// Khi kết nối thành công
client.on('connect', () => {
    console.log("Đã kết nối MQTT thành công!");
    // Đăng ký nhận dữ liệu từ xưởng
    client.subscribe('namsmt/xuong/nhietdo');
    client.subscribe('namsmt/xuong/trangthai');
});

// Xử lý khi có tin nhắn gửi về (Nhiệt độ hoặc Trạng thái)
client.on('message', (topic, message) => {
    if (topic === 'namsmt/xuong/nhietdo') {
        document.getElementById('temp').innerText = message.toString();
    }
    if (topic === 'namsmt/xuong/trangthai') {
        document.getElementById('status').innerText = message.toString();
    }
});

// Gửi lệnh khi bấm nút
document.getElementById('btnOn').onclick = () => {
    client.publish('namsmt/xuong/dieukhien', '1');
};
document.getElementById('btnOff').onclick = () => {
    client.publish('namsmt/xuong/dieukhien', '0');
};