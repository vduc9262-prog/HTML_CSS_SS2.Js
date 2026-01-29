
let quantityBook = Number(prompt("số lượng sách trong thư viện  là: "));

if(quantityBook < 10 ){
    console.log("thư viện có ít sách Lắm em ! ");
} else if (quantityBook >= 10 && quantityBook <= 20 ){
    console.log("thư viện có số sách vừa đủ !");
} else if (quantityBook > 20 ){
    console.log("Thư viện có nhiều sách !");
} else {
    console.log("Không hợp lệ r em ơi !");
}