
//deathstar animation learned from KhanAcademy and modified for this project. It is a stylized progress bar that fills up as the user answers questions correctly. The more questions they answer correctly, the more the Death Star fills up, visually representing their progress through the quiz. note that the original class I watched taught to make a face, I modified the face to make the Death Star.
export function drawDeathStarProgress(current, total) {
  const canvas = document.getElementById("deathstarCanvas");
  const ctx = canvas.getContext("2d");
  const radius = canvas.width / 2;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw base Death Star
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius - 5, 0, 2 * Math.PI);
  ctx.fillStyle = "#444";
  ctx.fill();

  // Draw progress arc
  const progressAngle = (current / total) * 2 * Math.PI;
  if (progressAngle > 0) {
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius - 10, -Math.PI / 2, -Math.PI / 2 + progressAngle);
    ctx.closePath();
    ctx.fillStyle = "#00ffcc";
    ctx.fill();
  }

  // Trench line
  ctx.beginPath();
  ctx.moveTo(centerX - radius + 10, centerY);
  ctx.lineTo(centerX + radius - 10, centerY);
  ctx.strokeStyle = "#888";
  ctx.lineWidth = 2;
  ctx.stroke();
}