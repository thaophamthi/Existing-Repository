// File kịch bản dùng chung cho JavaScript-Labs Portfolio

document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript Labs Portfolio - Đã khởi chạy thành công!");

    // Thêm hiệu ứng hiển thị thời gian truy cập ở footer
    const footer = document.querySelector("footer");

    if (footer) {
        const timeInfo = document.createElement("p");
        timeInfo.style.fontSize = "0.8rem";
        timeInfo.style.marginTop = "5px";
        timeInfo.style.color = "#888";

        const now = new Date();

        timeInfo.textContent = "Thời gian tải trang: " +
            now.toLocaleDateString("vi-VN") + " " +
            now.toLocaleTimeString("vi-VN");

        footer.appendChild(timeInfo);
    }
});
