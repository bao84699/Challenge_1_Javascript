
let fullname;

while (!fullname) {
    fullname = prompt("Nhập tên của bạn:");
    if (fullname === null) { 
        alert("Bạn cần nhập tên để tiếp tục!");
    } else if (fullname === "") { 
        alert("Tên không được để trống!");
        fullname = null; 
    }
}
let now = new Date();
let hours = now.getHours();
let greeting;
if (hours < 12) {
    greeting = "Good morning";
    document.body.style.backgroundColor = "#ffffff";
    
} else if (hours < 18) {
    greeting = "Good afternoon";
    document.body.style.backgroundColor = "#f68d4b";
    document.body.style.color = "#ffffff";
} else {
    greeting = "Good evening";
    document.body.style.backgroundColor = "#2e3d76";
    document.body.style.color = "#ffffff";
}
let message = greeting + ", " + fullname + "!";
document.body.innerHTML = "<h2>" + message + "</h2>";

