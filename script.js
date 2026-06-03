class ProgressBar {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext("2d");
    this.value = 100;

    this.size = 200;
    this.canvas.width = this.size;
    this.canvas.height = this.size;

    this.radius = 85;
    this.centerX = this.size / 2;
    this.centerY = this.size / 2;
    this.lineWidth = 12;

    this.startAngle = -Math.PI / 2;

    this.init();
  }

  init() {
    this.draw();
    this.setupEventListeners();
  }

  setupEventListeners() {
    const valueInput = document.getElementById("valueInput");

    valueInput.addEventListener("input", (e) => {
      let newValue = parseInt(e.target.value);

      if (isNaN(newValue)) newValue = 0;
      newValue = Math.min(100, Math.max(0, newValue));

      this.setValue(newValue);
      e.target.value = newValue;
    });

    const animateToggle = document.getElementById("animateToggle");
    animateToggle.addEventListener("change", (e) => {
      const wrapper = document.getElementById("progressWrapper");
      if (e.target.checked) {
        wrapper.classList.add("animate");
      } else {
        wrapper.classList.remove("animate");
      }
    });

    const hideToggle = document.getElementById("hideToggle");
    hideToggle.addEventListener("change", (e) => {
      const wrapper = document.getElementById("progressWrapper");
      if (e.target.checked) {
        wrapper.classList.add("hidden");
      } else {
        wrapper.classList.remove("hidden");
      }
    });
  }

  setValue(value) {
    this.value = value;
    this.draw();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.size, this.size);

    this.ctx.beginPath();
    this.ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
    this.ctx.strokeStyle = "#e5e5ea";
    this.ctx.lineWidth = this.lineWidth;
    this.ctx.stroke();

    if (this.value > 0) {
      const endAngle = this.startAngle + (this.value / 100) * (Math.PI * 2);

      this.ctx.beginPath();
      this.ctx.arc(
        this.centerX,
        this.centerY,
        this.radius,
        this.startAngle,
        endAngle,
      );
      this.ctx.strokeStyle = "#007aff";
      this.ctx.lineWidth = this.lineWidth;
      this.ctx.lineCap = "round";
      this.ctx.stroke();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const progressBar = new ProgressBar("progressCanvas");
  window.progressBar = progressBar;
  console.log("Progress Bar готов");
});
