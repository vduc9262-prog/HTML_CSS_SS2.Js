//sự khác nhau giữa toán tử so sánh :== và ===
// toán tử so sánh == chỉ so sánh về mặt giá trị ko quan tâm kiểu dữ liệu 
// toán tử so sánh === so sánh về giá trị và kiểu dữ liệu 
const variable_1 = 10; // type: number 

const variable_2 = "10"; // type: string 

console.log("khi so sánh với == : ",variable_1 == variable_2);

console.log("Khi so sánh với ===: ",variable_1 === variable_2);

console.log("khi kiểm tra với != ",variable_1 != variable_2);

console.log("khi kiểm tra với !== ",variable_1 !== variable_2);

//  câu lệnh điều kiện 
// 1 nếu có 1 điều kiện 
const myAge = 19;
if(myAge >= 19 ){
    console.log("đủ tuổi lái xe !");
    
}

// 2. nếu có 2 điều kiện 
if(myAge >= 19 ){
    console.log("đủ tuổi lái xe !");
    
} else {
    console.log(" chưa đủ tuổi lái xe !");
}

// nếu có trên 2 điều kiện 
if(myAge >= 19 ){
    console.log("đủ tuổi lái xe !");
    
} else if (myAge =20 ) {
    console.log(" chắc chăn được lái ");
} else {
    console.log(" chưa đủ tuổi lái xe !");
}

//câu lệnh swicth case : dùng toán tử so sánh === so sánh tuyệt đối 
const day = 2;



switch (day) {
    case 2:
    console.log("thứ 2");
    break;
    case 3:
    console.log("thứ 3");
    break;
    case 4:
    console.log("thứ 4");
    break;
    case 5:
    console.log("thứ 5");
    break;
    case 6:
    console.log("thứ 6");
    break;
    case 7:
    console.log("thứ 7");
    break;
    case 8:
    console.log("chủ nhật ");
        break;

    default:
        console.log("ko hợp lệ ");
        
        break;
}

// 
const Hovaten = prompt ("nhập họ và tên: ");

const 