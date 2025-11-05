// FIREBASE CONFIG
var firebaseConfig = {
  apiKey: "AIzaSyDnvM_D62rb0syE0Rjq_QCD5Cw-SSnknaM",
  authDomain: "the-stationary-corner.firebaseapp.com",
  projectId: "the-stationary-corner",
  storageBucket: "the-stationary-corner.firebasestorage.app",
  messagingSenderId: "425560397115",
  appId: "1:425560397115:web:70d748a30ccca66799d31e",
  databaseURL: "https://the-stationary-corner-default-rtdb.firebaseio.com/",
};
// Initialize Firebase
var app = firebase.initializeApp(firebaseConfig);
// console.log(app);

var dataBase = firebase.database();
// console.log(dataBase);

var searchForm = document.querySelector(".search-form");
document.querySelector("#search-btn").onclick = function () {
  searchForm.classList.toggle("active");
};

// Login Form Function
var form = document.querySelector(".login-form-container");
function loginForm() {
  form.classList.toggle("active");
  signup.classList.remove("active");
}
// Signup Form

var signup = document.querySelector(".signup-form-container");
function signUpForm() {
  signup.classList.add("active");
  form.classList.remove("active");
}

function closeForm() {
  form.classList.remove("active");
  signup.classList.remove("active");
}
// Login Form Function

window.onscroll = function () {
  searchForm.classList.remove("active");
  if (window.scrollY > 80) {
    document.querySelector(".header .header-2").classList.add("active");
  } else {
    document.querySelector(".header .header-2").classList.remove("active");
  }
};
window.onload = function () {
  if (window.scrollY > 80) {
    document.querySelector(".header .header-2").classList.add("active");
  } else {
    document.querySelector(".header .header-2").classList.remove("active");
  }
  exitLoader();
};
function loader() {
  document.querySelector(".loader-container").classList.add("active");
}
function exitLoader() {
  setTimeout(loader, 2000);
}

// ADD to Cart Function
var cartIcon = document.getElementById("cart");
var closeCart = document.querySelector(".close");
var showCart = document.querySelector(".cart-tab");

cartIcon.addEventListener("click", function () {
  showCart.classList.add("active");
});
closeCart.addEventListener("click", function () {
  showCart.classList.remove("active");
});
var counter = document.querySelector(".order");
var cart = JSON.parse(localStorage.getItem("cart")) || [];
// console.log(cart);

counter.innerHTML = cart.length;

function addtocart(img, productName, price) {
  showCart.classList.add("active");
  var item = {
    proImg: img,
    proName: productName,
    proPrice: price,
    proQuantity: 1,
  };

  firebase.database().ref("products").push(item);
  cart.push(item);
  counter.innerHTML = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}
firebase
  .database()
  .ref("products")
  .on("child_added", function (data) {
    var cartList = document.querySelector(".cartList");
    var getImg = data.val().proImg;
    var getName = data.val().proName;
    var getPrice = data.val().proPrice;
    var getQuan = data.val().proQuantity;

    var basePrice = parseFloat(getPrice);
    console.log(data.key);

    var div = document.createElement("div");
    div.classList.add("item");
    div.id = data.key;
    div.innerHTML = `
            <div class="image">
              <img src=${getImg} alt="" />
            </div>
            <div class="item-name">${getName}</div>
            <div class="total-price">${getPrice}</div>
            <div class="quantity">
              <span class='minus'>-</span>
              <span class='qty'>${getQuan}</span>
              <span class='plus'>+</span>
            </div>
            <div>
               <button onclick="deleteData('${data.key}')" id="dSingleItem"><i class="fa-solid fa-trash"></i></button>
            </div> 
          `;
    cartList.appendChild(div);
    var plusBtn = div.querySelector(".plus");
    var minusBtn = div.querySelector(".minus");
    var qtyspan = div.querySelector(".qty");
    var total = div.querySelector(".total-price");
    plusBtn.addEventListener("click", function () {
      var currQty = parseInt(qtyspan.textContent);
      currQty++;
      qtyspan.textContent = currQty;
      total.textContent = basePrice * currQty;
    });
    minusBtn.addEventListener("click", function () {
      var currQty = parseInt(qtyspan.textContent);
      if (currQty > 1) {
        currQty--;
        qtyspan.textContent = currQty;
        total.textContent = basePrice * currQty;
      }
    });
  });

function deleteData(key) {
  firebase.database().ref("products").child(key).remove();
  console.log(key);
}
firebase
  .database()
  .ref("products")
  .on("child_removed", function (data) {
    var itemDiv = document.getElementById(data.key);
    console.log(itemDiv);
    console.log(itemDiv.id);

    if (itemDiv.id == data.key) {
      itemDiv.remove();
      counter.innerHTML = cart.length - 1;
      localStorage.removeItem("cart");
    }
  });

// ADD to Cart Function

// SignUp
function signUpinDB() {
  var email = document.getElementById("signupemail").value;
  var pass = document.getElementById("signuppass").value;
  firebase
    .auth()
    .createUserWithEmailAndPassword(email, pass)
    .then(function (response) {
      var user_uid = response.user.uid;
      var signUp = {
        user_Email: email,
        user_pass: pass,
      };
      firebase.database().ref("UserInformation").child(user_uid).set(signUp);

      signup.classList.remove("active");
      alert("Account Created Succefully");
      form.classList.add("active");
    })
    .catch(function (err) {
      console.log(err);
    });
}
// SignUp

// Login
function loginDB() {
  var email = document.getElementById("loginEmail").value;
  var pass = document.getElementById("loginPass").value;
  firebase
    .auth()
    .signInWithEmailAndPassword(email, pass)
    .then(function (response) {
      var user_uid = response.user.uid;
      firebase
        .database()
        .ref("UserInformation/" + user_uid)
        .on("child_added", function (data) {
          console.log(data.val());
          localStorage.setItem("userInfo", data.val());
          form.classList.remove("active");
          alert("Logged In Successfully");
        });
    })
    .catch(function (err) {
      console.log(err);
    });
}
// Login

var swiper = new Swiper(".books-slider", {
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

// featured section slider
var swiper = new Swiper(".featured-slider", {
  spaceBetween: 10,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    450: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});
// srrival section slider
var swiper = new Swiper(".arrivals-slider", {
  spaceBetween: 10,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
// reviews slider
var swiper = new Swiper(".reviews-slider", {
  spaceBetween: 10,
  grabCursor: true,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
// blogs slider
var swiper = new Swiper(".blogs-slider", {
  spaceBetween: 10,
  grabCursor: true,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
