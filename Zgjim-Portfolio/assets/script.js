const hamburger = document.getElementById("hamburger")
const links = document.getElementById("links")

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("menu")
    links.classList.toggle("menu")
})


const header = document.getElementById("header")

window.addEventListener("scroll", () => {
    if(window.scrollY > 20){
        header.style.backgroundColor = "#F8F7F1"
        header.style.boxShadow = "rgba(149, 157, 165, 0.2) 0px 8px 24px"
    } else{
        header.style.backgroundColor = "transparent"
        header.style.boxShadow = "none"
    }
})


// Desktop
const hamburgerBar = document.getElementById("hamburgerBar");
const open = document.getElementById("open");
const close = document.getElementById("close");

// Mobile
const hamburgerBarMobile = document.getElementById("hamburgerBarMobile");
const openMobile = document.getElementById("openMobile");
const closeMobile = document.getElementById("closeMobile");

// Open / Close
hamburgerBar.addEventListener("click", () => {
    open.style.right = "0px";
});
close.addEventListener("click", () => {
    open.style.right = "-30%";
});

hamburgerBarMobile.addEventListener("click", () => {
    openMobile.style.right = "0px";
    
});
closeMobile.addEventListener("click", () => {
    openMobile.style.right = "-69%";
});

// Theme colors desktop
let mainPhoto = document.querySelector(".main-photo");

let color1 = document.querySelectorAll(".open .theme-btn button")[0];
let color2 = document.querySelectorAll(".open .theme-btn button")[1];
let color3 = document.querySelectorAll(".open .theme-btn button")[2];
let color4 = document.querySelectorAll(".open .theme-btn button")[3];
let color5 = document.querySelectorAll(".open .theme-btn button")[4];

function removeActive() {
  color1.classList.remove("btn-active");
  color2.classList.remove("btn-active");
  color3.classList.remove("btn-active");
  color4.classList.remove("btn-active");
  color5.classList.remove("btn-active");
}

color1.addEventListener("click", function() {
  removeActive();
  color1.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash1.png')";
});

color2.addEventListener("click", function() {
  removeActive();
  color2.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/spalsh.png')";
});

color3.addEventListener("click", function() {
  removeActive();
  color3.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash3.png')";
});

color4.addEventListener("click", function() {
  removeActive();
  color4.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash4.png')";
});

color5.addEventListener("click", function() {
  removeActive();
  color5.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash5.png')";
});

// Theme colors mobile
let color1Mobile = document.querySelectorAll(".open-mobile .theme-btn button")[0];
let color2Mobile = document.querySelectorAll(".open-mobile .theme-btn button")[1];
let color3Mobile = document.querySelectorAll(".open-mobile .theme-btn button")[2];
let color4Mobile = document.querySelectorAll(".open-mobile .theme-btn button")[3];
let color5Mobile = document.querySelectorAll(".open-mobile .theme-btn button")[4];

function removeActiveMobile() {
  color1Mobile.classList.remove("btn-active");
  color2Mobile.classList.remove("btn-active");
  color3Mobile.classList.remove("btn-active");
  color4Mobile.classList.remove("btn-active");
  color5Mobile.classList.remove("btn-active");
}

color1Mobile.addEventListener("click", function() {
  removeActiveMobile();
  color1Mobile.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash1.png')";
});

color2Mobile.addEventListener("click", function() {
  removeActiveMobile();
  color2Mobile.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/spalsh.png')";
});

color3Mobile.addEventListener("click", function() {
  removeActiveMobile();
  color3Mobile.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash3.png')";
});

color4Mobile.addEventListener("click", function() {
  removeActiveMobile();
  color4Mobile.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash4.png')";
});

color5Mobile.addEventListener("click", function() {
  removeActiveMobile();
  color5Mobile.classList.add("btn-active");
  mainPhoto.style.backgroundImage = "url('assets/images/splash5.png')";
});

// Dark / Light mode
const toggleBtn = document.getElementById("toggleBtn");
const toggleBtnMobile = document.getElementById("toggleBtnMobile");
const toggleImg = toggleBtn.querySelector("img");
const toggleImgMobile = toggleBtnMobile.querySelector("img");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  if(body.classList.contains("dark-mode")){
    toggleImg.src = "assets/images/sun-2-svgrepo-com.svg";
  } else {
    toggleImg.src = "assets/images/moon-svgrepo-com.svg";
  }
});

toggleBtnMobile.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  if(body.classList.contains("dark-mode")){
    toggleImgMobile.src = "assets/images/sun-2-svgrepo-com.svg";
  } else {
    toggleImgMobile.src = "assets/images/moon-svgrepo-com.svg";
  }
});



// box 0
const likeNone = document.getElementById("likeNone")
const likeBlock = document.getElementById("likeBlock")
const disLikeNone = document.getElementById("disLikeNone")
const disLikeBlock = document.getElementById("disLikeBlock")

likeNone.addEventListener("click", () => {
  likeBlock.style.display = "block"
  likeNone.style.display = "none"
  disLikeBlock.style.display = "none"
  disLikeNone.style.display = "block"
})

likeBlock.addEventListener("click", () => {
  likeNone.style.display = "block"
  likeBlock.style.display = "none"
})

disLikeNone.addEventListener("click", () => {
  disLikeBlock.style.display = "block"
  disLikeNone.style.display = "none"
  likeNone.style.display = "block"
  likeBlock.style.display = "none"
})

disLikeBlock.addEventListener("click", () => {
  disLikeNone.style.display = "block"
  disLikeBlock.style.display = "none"
})


// box 1
const likeNone1 = document.getElementById("likeNone1")
const likeBlock1 = document.getElementById("likeBlock1")
const disLikeNone1 = document.getElementById("disLikeNone1")
const disLikeBlock1 = document.getElementById("disLikeBlock1")

likeNone1.addEventListener("click", () => {
  likeBlock1.style.display = "block"
  likeNone1.style.display = "none"
  disLikeBlock1.style.display = "none"
  disLikeNone1.style.display = "block"
})

likeBlock1.addEventListener("click", () => {
  likeNone1.style.display = "block"
  likeBlock1.style.display = "none"
})

disLikeNone1.addEventListener("click", () => {
  disLikeBlock1.style.display = "block"
  disLikeNone1.style.display = "none"
  likeNone1.style.display = "block"
  likeBlock1.style.display = "none"
})

disLikeBlock1.addEventListener("click", () => {
  disLikeNone1.style.display = "block"
  disLikeBlock1.style.display = "none"
})


// box 2
const likeNone2 = document.getElementById("likeNone2")
const likeBlock2 = document.getElementById("likeBlock2")
const disLikeNone2 = document.getElementById("disLikeNone2")
const disLikeBlock2 = document.getElementById("disLikeBlock2")

likeNone2.addEventListener("click", () => {
  likeBlock2.style.display = "block"
  likeNone2.style.display = "none"
  disLikeBlock2.style.display = "none"
  disLikeNone2.style.display = "block"
})

likeBlock2.addEventListener("click", () => {
  likeNone2.style.display = "block"
  likeBlock2.style.display = "none"
})

disLikeNone2.addEventListener("click", () => {
  disLikeBlock2.style.display = "block"
  disLikeNone2.style.display = "none"
  likeNone2.style.display = "block"
  likeBlock2.style.display = "none"
})

disLikeBlock2.addEventListener("click", () => {
  disLikeNone2.style.display = "block"
  disLikeBlock2.style.display = "none"
})





const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,     
  slidesPerGroup: 1,    
  spaceBetween: 20, 

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },
  
  autoplay: {
    delay: 3000, 
    disableOnInteraction: false, 
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});




const observer = new IntersectionObserver((entries) =>{
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      entry.target.classList.add("show")
    } 
  })
}, {})

const todoElements = document.querySelectorAll(".todo")
todoElements.forEach(el => observer.observe(el))