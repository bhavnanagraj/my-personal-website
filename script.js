// script.js - jQuery code used on all pages

$(document).ready(function () {

  // 1. page fades in when it loads
  $(".container").hide().fadeIn(700);

  // 2. click on a heading to hide / show that section
  $("h2").click(function () {
    $(this).next(".section-body").slideToggle(300);
  });

  // 3. print button
  $("#printBtn").click(function () {
    window.print();
  });

  // 4. back to top button (shows after scrolling down)
  $(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
      $("#topBtn").fadeIn();
    } else {
      $("#topBtn").fadeOut();
    }
  });
  $("#topBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

});