let reds = document.querySelectorAll(".red");
let greens = document.querySelectorAll(".green");
let yellows = document.querySelectorAll(".yellow");

reds.forEach((red) => {
  red.style.opacity = 0.2;
});

greens.forEach((green) => {
  green.style.opacity = 0.2;
});

yellows.forEach((yellow) => {
  yellow.style.opacity = 0.2;
});

setInterval(loop, 15000);

function allred() {
  reds.forEach((red) => {
    red.style.opacity = 1;
  });
}

function loop() {
  allred();
  console.log("start");
  reds[0].style.opacity = 1;
  setTimeout(() => {
    reds[0].style.opacity = 0.2;
    greens[0].style.opacity = 1;
  }, 3000);
  setTimeout(() => {
    greens[0].style.opacity = 0.2;
    yellows[0].style.opacity = 1;
  }, 5000);

  setTimeout(() => {
    // reds[1].style.opacity = 1;
    yellows[0].style.opacity = 0.2;
    reds[0].style.opacity = 1;
    reds[1].style.opacity = 0.2;
    greens[1].style.opacity = 1;
  }, 6000);

  setTimeout(() => {
    yellows[1].style.opacity = 1;
    greens[1].style.opacity = 0.2;
  }, 8000);

  setTimeout(() => {
    yellows[1].style.opacity = 0.2;
    reds[1].style.opacity = 1;
    greens[3].style.opacity = 1;
    reds[3].style.opacity = 0.2;
  }, 9000);

  setTimeout(() => {
    greens[3].style.opacity = 0.2;
    yellows[3].style.opacity = 1;
  }, 11000);

  setTimeout(() => {
    reds[3].style.opacity = 1;
    yellows[3].style.opacity = 0.2;

    greens[2].style.opacity = 1;
    reds[3].style.opacity = 1;
    reds[2].style.opacity = 0.2;
  }, 12000);

  setTimeout(() => {
    greens[2].style.opacity = 0.2;
    yellows[2].style.opacity = 1;
  }, 14000);

  setTimeout(() => {
    yellows[2].style.opacity = 0.2;

    reds[2].style.opacity = 1;
  }, 15000);


}

loop();
