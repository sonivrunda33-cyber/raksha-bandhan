// =====================================
// LOADER
// =====================================

window.addEventListener("load", function () {

    setTimeout(function () {

        document
            .getElementById("loader")
            .classList
            .add("hide");

    }, 1200);

});


// =====================================
// MUSIC
// =====================================

const music =
    document.getElementById("music");

const musicButton =
    document.getElementById("musicButton");


let musicPlaying = false;


function startMusic() {

    if (!musicPlaying) {

        music.play()
            .then(function () {

                musicPlaying = true;

                musicButton.innerHTML =
                    "🔊";

            })
            .catch(function () {

                console.log(
                    "Browser blocked autoplay"
                );

            });

    }

}


document.addEventListener(
    "click",
    startMusic,
    {
        once: true
    }
);


musicButton.addEventListener(
    "click",
    function (event) {

        event.stopPropagation();

        if (music.paused) {

            music.play();

            musicButton.innerHTML =
                "🔊";

        }

        else {

            music.pause();

            musicButton.innerHTML =
                "🎵";

        }

    }
);


// =====================================
// SMOOTH SCROLL
// =====================================

function scrollToSection(id) {

    const element =
        document.querySelector(id);

    if (element) {

        element.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================
// REVEAL ANIMATION
// =====================================

const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("visible");

                    }

                }
            );

        },
        {
            threshold: .12
        }
    );


document
    .querySelectorAll(".reveal")
    .forEach(function (element) {

        observer.observe(element);

    });


// =====================================
// LETTER
// =====================================

const envelope =
    document.getElementById("envelope");


const openLetter =
    document.getElementById("openLetter");


openLetter.addEventListener(
    "click",
    function () {

        envelope
            .classList
            .toggle("open");


        if (
            envelope
                .classList
                .contains("open")
        ) {

            openLetter.innerHTML =
                "Close My Letter 💌";

        }

        else {

            openLetter.innerHTML =
                "Open My Letter 💌";

        }

    }
);


// =====================================
// GIFT
// =====================================

const gift =
    document.getElementById("gift");


const giftMessage =
    document.getElementById(
        "giftMessage"
    );


gift.addEventListener(
    "click",
    function () {

        gift
            .classList
            .add("open");


        setTimeout(
            function () {

                giftMessage
                    .classList
                    .add("show");

                createConfetti();

            },
            500
        );

    }
);


// =====================================
// CONFETTI
// =====================================

function createConfetti() {

    const symbols = [
        "♥",
        "✦",
        "✧",
        "•"
    ];


    const colors = [
        "#efabc1",
        "#f1ca82",
        "#ffffff",
        "#d67e9b"
    ];


    for (
        let i = 0;
        i < 100;
        i++
    ) {

        const piece =
            document.createElement(
                "span"
            );


        piece.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        piece.style.position =
            "fixed";


        piece.style.left =
            "50%";


        piece.style.top =
            "50%";


        piece.style.zIndex =
            "999";


        piece.style.color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.fontSize =
            (
                8 +
                Math.random() * 15
            ) +
            "px";


        document.body.appendChild(
            piece
        );


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            100 +
            Math.random() * 400;


        piece.animate(

            [

                {
                    transform:
                        "translate(-50%,-50%)",

                    opacity: 1

                },

                {

                    transform:
                        `translate(
                            calc(-50% + ${
                                Math.cos(angle) *
                                distance
                            }px),

                            calc(-50% + ${
                                Math.sin(angle) *
                                distance
                            }px)
                        )
                        rotate(
                            ${
                                Math.random() *
                                720
                            }deg
                        )`,

                    opacity: 0

                }

            ],

            {

                duration:
                    1000 +
                    Math.random() *
                    1000,

                easing:
                    "cubic-bezier(.2,.8,.2,1)"

            }

        );


        setTimeout(
            function () {

                piece.remove();

            },
            2200
        );

    }

}


// =====================================
// SPARKLES
// =====================================

const canvas =
    document.getElementById(
        "sparkles"
    );


const ctx =
    canvas.getContext("2d");


let width;
let height;


function resize() {

    width =
        canvas.width =
        window.innerWidth;

    height =
        canvas.height =
        window.innerHeight;

}


resize();


window.addEventListener(
    "resize",
    resize
);


const stars = [];


for (
    let i = 0;
    i < 150;
    i++
) {

    stars.push({

        x:
            Math.random() *
            window.innerWidth,

        y:
            Math.random() *
            window.innerHeight,

        size:
            Math.random() *
            2,

        speed:
            .1 +
            Math.random() *
            .4,

        alpha:
            Math.random()

    });

}


function drawStars() {

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    stars.forEach(
        function (star) {

            star.y -=
                star.speed;


            if (star.y < 0) {

                star.y =
                    height;

            }


            star.alpha += .02;


            const opacity =
                .15 +
                Math.abs(
                    Math.sin(
                        star.alpha
                    )
                ) * .35;


            ctx.fillStyle =
                `rgba(
                    246,
                    211,
                    153,
                    ${opacity}
                )`;


            ctx.beginPath();


            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );


            ctx.fill();

        }
    );


    requestAnimationFrame(
        drawStars
    );

}


drawStars();


// =====================================
// FIREWORKS
// =====================================

function fireworks() {

    const container =
        document.getElementById(
            "fireworks"
        );


    if (!container) {

        return;

    }


    const center =
        document.createElement(
            "div"
        );


    center.style.position =
        "absolute";


    center.style.left =
        (
            20 +
            Math.random() * 60
        ) +
        "%";


    center.style.top =
        (
            15 +
            Math.random() * 50
        ) +
        "%";


    center.style.width =
        "5px";


    center.style.height =
        "5px";


    center.style.borderRadius =
        "50%";


    center.style.background =
        "#f2ca80";


    center.style.boxShadow =
        "0 0 20px #f2ca80";


    container.appendChild(
        center
    );


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const spark =
            document.createElement(
                "i"
            );


        spark.style.position =
            "absolute";


        spark.style.width =
            "3px";


        spark.style.height =
            "3px";


        spark.style.borderRadius =
            "50%";


        spark.style.background =
            i % 2
                ? "#efaac1"
                : "#ffffff";


        center.appendChild(
            spark
        );


        const angle =
            (
                Math.PI * 2 * i
            ) /
            35;


        const distance =
            40 +
            Math.random() *
            100;


        spark.animate(

            [

                {
                    transform:
                        "translate(0,0)",

                    opacity: 1

                },

                {

                    transform:
                        `translate(
                            ${
                                Math.cos(angle) *
                                distance
                            }px,

                            ${
                                Math.sin(angle) *
                                distance
                            }px
                        )`,

                    opacity: 0

                }

            ],

            {

                duration:
                    900 +
                    Math.random() * 500

            }

        );

    }


    setTimeout(
        function () {

            center.remove();

        },
        1500
    );

}


setInterval(
    fireworks,
    1800
);