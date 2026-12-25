
    // Wrap every letter in a span
    var textWrapper1 = document.querySelector('.apinex-text1');
    var textWrapper2 = document.querySelector('.apinex-text2');


    textWrapper1.innerHTML = textWrapper1.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
    textWrapper2.innerHTML = textWrapper2.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

    setTimeout(function(){ 
        anime({
            targets: '.apinex-text .letter',
            scale: [4, 1],
            opacity: [0, 1],
            translateZ: 0,
            easing: "easeOutExpo",
            duration: 950,
            delay: (el, i) => 70 * i
        });
    }, 350);
    