function upDate(previewPic) {
    console.log("Sự kiện di chuột (hover) đã được kích hoạt!");

    console.log("Alt của ảnh: " + previewPic.alt);
    console.log("Source của ảnh: " + previewPic.src);

    document.getElementById('image').innerHTML = previewPic.alt;

    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    document.getElementById('image').style.backgroundImage = "url('')";

    document.getElementById('image').innerHTML = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}