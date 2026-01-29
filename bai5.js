
let Namebook = prompt("tên sách là: ").trim();

let trangThaiBook = Number(prompt("trạng thái sách là: "));

switch (trangThaiBook) {
    case 1:
        console.log("có sẵn");
        break;
    case 2:
        console.log("đã mượn");
        break;

    default:
        console.log("khong hợp lệ nhập lại đi !");
        break;
}

let Yearpublish = Number(prompt("năm xuất bản là: "));

const year = new Date().getFullYear();

const tuoiSach = year - Yearpublish;

if (trangThaiBook === 1) {
        if (tuoiSach <= 5) {
            console.log("→ Sách này mới và CÓ SẴN để mượn ngay!");
        } else {
            console.log("→ Sách này CÓ SẴN nhưng đã lâu năm.");
        }
    } 
    else if (trangThaiBook === 2) {
        if (tuoiSach <= 10) {
            console.log("→ Sách này đã mượn nhưng khá mới, có thể mượn lại sau.");
        } else {
            console.log("→ Sách này đã mượn và khá cũ.");
        }
    } 
    else {
        console.log("→ Trạng thái không hợp lệ. Chỉ chấp nhận: 'có sẵn' hoặc 'đã mượn'");
    }

