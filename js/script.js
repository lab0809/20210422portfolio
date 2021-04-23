//ハンバーガーメニュー
//#ham-btn on.click
$('#ham-btn').on('click', function () {
    $(this).toggleClass('click');


    //#g-navをfadeToggle
    $('#g-nav').fadeToggle();
    //$('#g-nav').toggleClass('slide');
});
//.g-nav-listをclickしたら
$('.g-nav-list').on('click', function () {
    $('#g-nav').fadeOut();
    $('#ham-btn').removeClass('click');
});
