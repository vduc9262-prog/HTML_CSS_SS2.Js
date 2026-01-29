let Namebook = prompt("Tên sách là: ");

let Author = prompt("ten tac giả là: ");

let yearPublish = Number( prompt ("năm xuất bản là: "));

const year = new Date().getFullYear();

if (yearPublish === year   ){
    console.log("đây là sách mới");
} else if ( yearPublish >= year - 5 ){
    console.log(" sách còn khá mới !");
} else {
    console.log("sách đã cũ! ");  
}