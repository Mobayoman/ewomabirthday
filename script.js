// Show specific page section
function showPage(pageId){
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.style.display = 'none'); // hide all
  document.getElementById(pageId).style.display = 'flex'; // show target
}

// Start music on first click
function startMusic(){
  const music = document.getElementById("bgMusic");
  if(music.paused){
    music.play();
  }
}

// Fade-in on scroll for gallery images
const faders = document.querySelectorAll('.fade-in-on-scroll');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
},{threshold:0.2});
faders.forEach(fader=>observer.observe(fader));
