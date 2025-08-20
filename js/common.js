

//depth2
$("#header .gnb>li").mouseenter(function () {
    $(this).find(".depth2").stop().fadeIn();
    $(".depth2_bg").stop().fadeIn();
    $("#header").addClass("active");

});
$("#header .gnb>li").mouseleave(function () {
    $(this).find(".depth2").stop().fadeOut();
    $(".depth2_bg").stop().fadeOut();
    $("#header").removeClass("active");
});


//mgnb
$(".mgnb_wrap").hide();
$(".btn_ham").click(function () {
    $(".mgnb_wrap").show();
});
$(".mgnb_close").click(function () {
    $(".mgnb_wrap").hide();
});





























