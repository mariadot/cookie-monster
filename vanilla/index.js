const rightEyePupil = document.querySelector('.right-eye-pupil')
const leftEyePupil = document.querySelector('.left-eye-pupil')
const card = document.querySelector('.card')

card.addEventListener('mousemove', moveEyeball)

// event listener al mouse
// aplicar transform: rotate dependiendo de la posicion del mouse

function moveEyeball(event) {
  const eyes = document.querySelectorAll('.eye-pupil');

  eyes.forEach((eye) => {
    const rect = eye.getBoundingClientRect();
    const x = rect.left + eye.clientWidth / 2;
    const y = rect.top + eye.clientHeight / 2;

    // Calculate distance between mouse and eye center
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // If the mouse is within 5px of the center, don't update rotation
    // This prevents the "jitters"
    if (distance < 50) return;

    const radian = Math.atan2(dy, dx);
    const rotate = radian * (180 / Math.PI);

    eye.style.transform = `rotate(${rotate}deg)`;
  });
}