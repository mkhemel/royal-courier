/*---------- Nav -----------*/
$(function(){
    showHideNav();
    $(window).scroll(function(){
        showHideNav();
    });

    function showHideNav(){
        if( $(window).scrollTop() > 100 ){
            $(".main-navbar").addClass("white-nav-top");
            $(".main-navbar .navbar-brand img").attr("src", "imgs/logo-dark.png");
        }else{
            $(".main-navbar").removeClass("white-nav-top");
            $(".main-navbar .navbar-brand img").attr("src", "imgs/logo.png");
        }
    }
});


/*---------- Animation -----------*/
$(function(){
    new WOW().init();
});

$(window).on('load', function(){
    $(".home-heading").addClass("animate__animated  animate__zoomIn");
    $(".home-btn-section a:nth-child(1)").addClass("animate__animated  animate__fadeInLeft");
    $(".home-btn-section a:nth-child(2)").addClass("animate__animated  animate__fadeInRight");
});

$(function() {
    $("input.item-quantity-radio").click(function() {
      if ($(".item-quantity-radio-more").is(":checked")) {
        $(".item-more-quantity").show();
      } else {
        $(".item-more-quantity").hide();
      }
    });
  });
 