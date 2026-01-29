
let ten = prompt("Tên sách");
let theLoai = (prompt("Thể loại") || "").trim();
let trangThai = (prompt("Tình trạng (có sẵn / đã mượn)") || "").trim().toLowerCase();

const loai = theLoai.toLowerCase();

if (loai === "khoa học" || loai === "lịch sử"){
    if (trangThai === "đã mượn" )
{
   console.log("Sách đã được mượn");
   
} else if (trangThai !== "có sẵn"){
   console.log("Sách này có sẵn trong thư viện");
   
}
} else if (loai === "văn học" || loai === "truyện"){
    console.log("Sách này có thể giải trí !");
} else {
    console.log("the loai " + theLoai);  
}


