const buttons = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".product-item");

// 篩選
buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        items.forEach(item => {
            if(filter === "all"){
                item.classList.remove("hide");
            } else {
                item.classList.toggle("hide", item.dataset.type !== filter);
            }
        });

    });
});

// 商品彈窗
function openProduct(name, price){

    document.getElementById("modalName").innerText = name;
    document.getElementById("modalPrice").innerText = "$" + price;

    const modal = new bootstrap.Modal(document.getElementById("productModal"));
    modal.show();
}

// 回到頂部
const topBtn = document.getElementById("topBtn");

// 滾動時顯示 / 隱藏
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }
});

// 點擊回到頂部（平滑）
topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 精選咖啡品項
let currentIndex = 0;

    function moveSlide(direction){

    const track = document.getElementById("sliderTrack");
    const cards = document.querySelectorAll(".coffee-card");

    const cardWidth = cards[0].offsetWidth + 20;

    currentIndex += direction;

    if(currentIndex < 0){
        currentIndex = 0;
    }

    if(currentIndex > cards.length - 3){
        currentIndex = cards.length - 3;
    }

    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

//門市據點

let storeIndex = 0;

let isDown = false;
let startX = 0;

const track = document.getElementById("storeSlider");

function getCardWidth() {
    const item = document.querySelector(".store-item");
    return item ? item.offsetWidth + 25 : 0;
}

function getVisibleCount() {
    return window.innerWidth < 768 ? 1 :
           window.innerWidth < 992 ? 2 : 3;
}

function moveStore(direction) {
    const items = document.querySelectorAll(".store-item");
    if (!track || items.length === 0) return;

    const maxIndex = Math.max(0, items.length - getVisibleCount());

    storeIndex += direction;

    if (storeIndex < 0) storeIndex = 0;
    if (storeIndex > maxIndex) storeIndex = maxIndex;

    track.style.transform = `translateX(-${storeIndex * getCardWidth()}px)`;
}

/* =========================
   🖱 滑鼠拖曳
========================= */

if (track) {

track.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.clientX;
});

track.addEventListener("mouseup", () => {
    isDown = false;
});

track.addEventListener("mouseleave", () => {
    isDown = false;
});

track.addEventListener("mousemove", (e) => {
    if (!isDown) return;

    const diff = e.clientX - startX;

    if (Math.abs(diff) > 80) {
        moveStore(diff < 0 ? 1 : -1);
        isDown = false;
    }
});

/* =========================
   📱 手機滑動
========================= */

track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

track.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;

    if (Math.abs(diff) > 80) {
        moveStore(diff < 0 ? 1 : -1);
    }
});

}