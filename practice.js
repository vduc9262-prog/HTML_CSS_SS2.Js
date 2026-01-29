//khai báo các biến cần thiết 
let userName = "Nguyễn Van A ";

let roleName = "admin";

let blance = 100000;

let cardStatus = true;

let ExprirationDate = 0;
//định nghĩa các hàng  

const ADMIN ="admin".toUpperCase;
const STUDENT ="student".toUpperCase;
const GUEST ="guest".toUpperCase;


//Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
//- Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".

///- Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".

///- Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".

/// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".

 switch (roleName) {
    case ADMIN:
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        //gán lại thông báo 
        
        break;
    case STUDENT:
        console.log("Chào sinh viên, bạn có thể mượn sách");
        
        //Kiểm tra điều kiện mượn sách:
//Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:

//- Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).

//- Vai trò phải là "student" .

//- Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).

//Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".

//Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).


if (userName && blance > 0 && cardStatus){
    console.log("được phép mượn sách");

//Tính phí phạt trả muộn dựa vào số ngày quá hạn:
//- Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".

//- Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.

//- Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.

//- Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA"

if (ExprirationDate <=0){
    console.log("cảm ơn bạn đã trả đúng hạn ");
} else if (ExprirationDate >= 1 && ExprirationDate <= 5){
    console.log("số tiền phạt ",ExprirationDate *5000);
} else if (ExprirationDate >= 6 && ExprirationDate <= 10){
     console.log("số tiền phạt ",ExprirationDate *10000);
} else {
    console.log("số tài khoản: ",200000);
    console.log("tài khoản bị khóa" );
    
}
    




 } else {
    if (!userName) {
        console.log("yêu cầu bị từ chối Lý do tên đâng bị để trống ");
    } else if (blance <= 0){
        console.log("yêu cầu bị từ chối lý do số dư ko đủ ");        
    } else if (!cardStatus) {
        console.log("yêu cầu bị từ chối lý do thẻ đã bị khóa ");
    } else{
        console.log("còn lại ko rõ ");
    }

 }
    
    case GUEST:
        console.log("chào khách bạn chỉ có thể đọc tại chỗ ");
           
    default:
        console.log("lỗi ko hợp lệ ");
        break;
 }


// Sử dụng console.log() và Template String để in ra kết quả với định dạng sau (chú ý các thông tin phải được xử lý đúng như yêu cầu trên):
 		//--- HỆ THỐNG MƯỢN TRẢ ---

//Người dùng: NGUYEN VAN A

//Quyền hạn: Chào sinh viên, bạn có thể mượn sách

//Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH

//Tình trạng trả sách: Quá hạn 7 ngày

//Tiền phạt: 70000 VNĐ

     












