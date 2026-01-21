document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("survey");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        document.getElementById("message").innerText =
            "Thành công rồi! Cảm ơn bạn đã điền vào mẫu đơn của tôi!";
    });
});





