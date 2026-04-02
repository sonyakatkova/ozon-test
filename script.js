class Progress {
  constructor(element) {
    this.el = element;
    this.value = 0;
  }

  setValue(value) {
    value = Math.max(0, Math.min(100, value));
    this.value = value;

    const degrees = value * 3.6;

    this.el.style.background =
      `conic-gradient(#005cff ${degrees}deg, #e6e6e6 ${degrees}deg)`;
  }

  setAnimated(isAnimated) {
    this.el.classList.toggle("animated", isAnimated);
  }

  setHidden(isHidden) {
    this.el.classList.toggle("hidden", isHidden);
  }
}

const progress = new Progress(document.getElementById("progress"));

const valueInput = document.getElementById("value");
const animateInput = document.getElementById("animate");
const hideInput = document.getElementById("hide");

progress.setValue(25);

valueInput.addEventListener("input", () => {
  progress.setValue(Number(valueInput.value));
});

animateInput.addEventListener("change", () => {
  progress.setAnimated(animateInput.checked);
});

hideInput.addEventListener("change", () => {
  progress.setHidden(hideInput.checked);
});