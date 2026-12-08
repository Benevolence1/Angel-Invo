
const hydra = new Hydra({
  canvas: document.getElementById("hydraCanvas")
});

setResolution(
  window.innerWidth * window.devicePixelRatio,
  window.innerHeight * window.devicePixelRatio
)



// s0.initVideo("https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/%E3%80%90%E6%9C%AC%E4%BA%88%E5%91%8A%E3%80%91%E5%8A%87%E5%A0%B4%E7%89%88%E3%82%A2%E3%83%8B%E3%83%A1%E3%80%8Ci%E2%98%86Ris_the_Movie_-_Full_Energy%21%21_-%E3%80%8D5%E6%9C%8817%E6%97%A5%28%E9%87%91%29_%E5%85%A8%E5%9B%BD%E5%8A%87%E5%A0%B4%E5%85%AC%E9%96%8B.webm/%E3%80%90%E6%9C%AC%E4%BA%88%E5%91%8A%E3%80%91%E5%8A%87%E5%A0%B4%E7%89%88%E3%82%A2%E3%83%8B%E3%83%A1%E3%80%8Ci%E2%98%86Ris_the_Movie_-_Full_Energy%21%21_-%E3%80%8D5%E6%9C%8817%E6%97%A5%28%E9%87%91%29_%E5%85%A8%E5%9B%BD%E5%8A%87%E5%A0%B4%E5%85%AC%E9%96%8B.webm.240p.vp9.webm")
// s1.initVideo("https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/%E3%80%90%E6%9C%AC%E4%BA%88%E5%91%8A%E3%80%91%E5%8A%87%E5%A0%B4%E7%89%88%E3%82%A2%E3%83%8B%E3%83%A1%E3%80%8Ci%E2%98%86Ris_the_Movie_-_Full_Energy%21%21_-%E3%80%8D5%E6%9C%8817%E6%97%A5%28%E9%87%91%29_%E5%85%A8%E5%9B%BD%E5%8A%87%E5%A0%B4%E5%85%AC%E9%96%8B.webm/%E3%80%90%E6%9C%AC%E4%BA%88%E5%91%8A%E3%80%91%E5%8A%87%E5%A0%B4%E7%89%88%E3%82%A2%E3%83%8B%E3%83%A1%E3%80%8Ci%E2%98%86Ris_the_Movie_-_Full_Energy%21%21_-%E3%80%8D5%E6%9C%8817%E6%97%A5%28%E9%87%91%29_%E5%85%A8%E5%9B%BD%E5%8A%87%E5%A0%B4%E5%85%AC%E9%96%8B.webm.240p.vp9.webm")
s0.initImage("https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/ASCII_full.svg/960px-ASCII_full.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail")

s1.initImage("https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Angel_in_the_air.jpg/960px-Angel_in_the_air.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail")


// src(s0)
//   // .color(-1,1,1)
// //   .invert(() => Math.sin(/time) * 2)
//   .modulate(o0, ()=>Math.sin(time) * 1.3)
//       // .rotate(1.2)

//   .blend(
//     src(s1),
//     () => (Math.sin(time * 0.2) * 2)
  
//   )
//   .modulateScale(src(s0), ()=> Math.cos(time) * 0.3)
// // .posterize(3, 1)
//     // .rotate(3)

src(s0)
// shape(4)
//   .repeat(3,3)
// shape(4,0.9)
//   .scale(0.3)
//   .scrollX(Math.sin(time)*0.3)
//   src(s0)
//   .mask(
//       shape(4,0.9)
//         .scale(0.3)
//         .scrollX(Math.sin(time)*0.3)
//   )

.modulate(
  o0,
  0.07
)

// .kaleid(2)

.blend(
  src(s1),
  ()=>Math.sin(time* 2)* 5
)

.modulate(o0,0.06)

.pixelate(
  ()=>990+Math.sin(time* 3)*1.5,
  ()=>990+Math.sin(time* 1)*15)
.invert(Math.sin(time * 3) * 1.3)
.posterize(3)
.saturate(0)
.scale(0.7)
.color(0.2,0.2, 0.2)
.saturate(2)

.scrollX(0.3, 0.6)
.out(o0)
  

