document.addEventListener("DOMContentLoaded", () => {
  const reviewRails = document.querySelectorAll(".reviews-rail");

  reviewRails.forEach((rail) => {
    const track = rail.querySelector(".reviews-track");

    if (!track) return;

    let isPaused = false;
    let animationFrame;
    let position = 0;

    const speed = 0.35;

    function moveReviews() {
      if (!isPaused) {
        position -= speed;

        /*
          When the first set of cards has moved away,
          reset the position so the movement appears continuous.
        */
        const firstCard = track.children[0];

        if (firstCard) {
          const cardWidth = firstCard.offsetWidth + 20;

          if (Math.abs(position) >= cardWidth) {
            track.appendChild(firstCard);
            position += cardWidth;
          }
        }

        track.style.transform = `translate3d(${position}px, 0, 0)`;
      }

      animationFrame = requestAnimationFrame(moveReviews);
    }

    rail.addEventListener("mouseenter", () => {
      isPaused = true;
    });

    rail.addEventListener("mouseleave", () => {
      isPaused = false;
    });

    rail.addEventListener("touchstart", () => {
      isPaused = true;
    }, { passive: true });

    rail.addEventListener("touchend", () => {
      isPaused = false;
    }, { passive: true });

    moveReviews();
  });
});