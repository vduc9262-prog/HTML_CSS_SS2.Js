

let tenSach    = prompt("Tên sách");
let nguoiMuon  = prompt("Người mượn");
let yeuThich   = Number(prompt("Mức độ yêu thích"));

switch (yeuThich) {
    case 1:
        console.log("rất ko thích ");        
        break;
    case 2:
        console.log("khong thich lam  ");        
        break;
    case 3:
        console.log("bình thường ");        
        break;
    case 4:
        console.log("thích  ");        
        break;
    case 5:
        console.log("rất thích !");        
        break;

    default:
        break;
}

if(yeuThich === 4 || yeuThich === 5 ){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!"); 
} else if (yeuThich === 3){
    console.log( "Sách này khá ổn, có thể mượn");
    
} else if (yeuThich === 2 || yeuThich === 1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
    
}else {
    console.log("khong hợp lệ " );
    
}