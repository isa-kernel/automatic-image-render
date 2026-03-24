let images = [
  "houses/Elegant Red Bull Logo.jpeg",
  "houses/download (8).jpeg",
  "houses/Black bull simple logo design _ Premium Vector.jpeg",
  "houses/Your Journey deservers a ride.jpg"
  
];

const render = document.getElementById('container');
let imagesDom = ``;
images.forEach((image)=> {
  imagesDom += `<img class="team-img" src="${image}">`;
  render.innerHTML = imagesDom;
});