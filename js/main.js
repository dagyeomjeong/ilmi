const visual_list = new Swiper(".visual_list", {
    autoplay: { //자동슬라이드
        delay: 2500, //2.5초 대기시간 밀리세컨 사용.. 5초=5000
        disableOnInteraction: false,
    },
    navigation: {//슬라이드 방향 버튼
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드
    },
    loop: true,
});

$(".swiper-pause").click(function () {
    visual_list.autoplay.stop();
    $(".swiper-pause").hide();
    $(".swiper-play").show();
});
$(".swiper-play").click(function () {
    visual_list.autoplay.start();
    $(".swiper-play").hide();
    $(".swiper-pause").show();
});

//best_list
const best_list = new Swiper(".best_list", {
    centeredSlides: true,
    loop: true,
    autoplay: { //자동슬라이드
        delay: 3500, //2.5초 대기시간 밀리세컨 사용.. 5초=5000
    },
    speed: 1500,
    pagination: { //슬라이드 아래 동그라미 (슬라이드 갯수만큼 자동 생성)
        el: ".swiper-pagination", //여기까지만 넣으면 동그라미
        type: "progressbar", //숫자로 변경 기본:bullets(동그라미)/ progressbar
    },
    spaceBetween: 30,
    breakpoints: {
        0: {
            slidesPerView: 2,
        },
        1200: {
            slidesPerView: 4,
        },

    },
});

//new
$(".new_tab button").eq(0).addClass("active");
$(".new_tab button").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
    let num = new $(this).index();
    $(".new_img a").eq(num).fadeIn().siblings().hide();
});


AOS.init({
    duration: 1000,
});










