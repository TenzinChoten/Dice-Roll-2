var randomNumber1 = Math.floor(Math.random() * 6) + 1;

var randomImage1 = "./images/" + randomNumber1 + ".png";
document.querySelector(".img1").addAttribute("src", randomImage1);
