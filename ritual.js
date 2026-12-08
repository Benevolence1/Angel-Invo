


const hydra = new Hydra({
  canvas: document.getElementById("hydraCanvas")
});

setResolution(
  window.innerWidth * window.devicePixelRatio,
  window.innerHeight * window.devicePixelRatio
)


// 1st ritual art

// osc(10, 0.01, 12).blend(noise(4, 0.1, 6), -2)
// // .modulate(osc(12, 0.001,12), 2)
// .color(2, 9, 6)
// .kaleid(12)
// .pixelate(5, 5)
// .modulateRotate(osc(2, 0.001, 12), 0.4)
// .modulateRepeat(noise(2, 0.005, 15), 2, 6, 2, 3)
// .pixelate(130, 130)
// .color(2, -1, -0.7)
// .out()

// 2nd ritual art

// testRun = 15

// osc(testRun, 0, 12)
// .blend(noise(2.8, 0.085, 12), 0.7)
// .color(3, 1.5, 2)
// .modulate(noise(2, 0.0140,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(3, 0.05, 15), 2, 1, 3, -1.5)
// .modulateScale(noise(7, 0.05,1), 0.4).kaleid(14).color(5, 2.7, 1)

// .pixelate(120, 120)
// .out(o0)
// render(o0)

//weird red flower orb

// testRun = 20

// osc(testRun, 0, 12).blend(noise(2.8, 0.085, 12), 0.7)
// .color(2, 1, 2.3)
// .modulate(noise(2, 0.00105,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(6, 0.05, 15), 2, 1, 2, 3)
// .modulateScale(noise(7, 0.05,1), 0.4).kaleid(4)
// .color(5, 1, 1)

// .pixelate(120, 120)
// .out(o0)
// render(o0)


// 3rd ritual art

// osc(2, 0.01, 12).blend(noise(0.5, 0.1, 6), 0.8)
//  .modulateScale(osc(8, 0.001,12), 2)
// .color(2, 9, 6)
// .kaleid(12)
// .pixelate(7, 7)
// .modulateRotate(osc(2, 0.001, 12), 0.8)
// .modulateRepeat(noise(4, 0.005, 15), 2, 6, 2, 3)
// .modulate(osc(5, 0.001, 12), 0.4)
// .pixelate(130, 130)
// .color(2, 1, 0.7)
// .out()

// WEIRD ORB VARIATION
//JAY
// testRun = 45

// osc(testRun, 0.005, 12).blend(noise(2.8, 0.085, 12), 0.2)
// .color(-8, 0.5, 2)
// .modulate(noise(3, 0.00105,15), -2)
// .pixelate(1.6, 1.6)
// .modulateRepeat(osc(4, 0.080, 15), 2, 1, 2, -2)
// .modulateScale(noise(6, 0.5,1), 0.4)
// .kaleid(-2)
// .color(-5, -0.01, 1.2)
// // .hue(() => Math.sin(time/30))
// .pixelate(190, 190)
// .out(o0)
// render(o0)
// testRun = 5

// osc(testRun, 0.005, -4).blend(noise(2.8, 0.085, 0.2), 0.3)
// .color(1, 1, 1)
// .modulate(noise(3, 0.1, 5), 0.9)
// .pixelate(1.6, 1.6)
// .modulateRepeat(osc(6, 0.07, 1), 2, 4, 3, 0.5)
// .modulateScale(noise(4, 0.5,-10), 2, 1.8)
// .kaleid(4)
// .color(5, 5, -5)
// // .hue(() => Math.sin(time/30))
// .pixelate(190, 190)
// .out(o0)
// render(o0)







// // ritual 4

// testRun = 15

// osc(testRun, 0.05, 12).blend(noise(2.8, 0.085, 12), 0.2)
// .color(5, 0.5, -1)
// .modulate(noise(3, 0.000105,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, -2, 2)
// .modulateScale(osc(2, 0.0080, 15), 0.2)

// .modulateScale(noise(6, 0.5,1), 0.4)
// .kaleid(() => 14 + Math.sin(time/40)*10)
// .color(1, 2, 2)
// .diff(osc(3, 0.01, 12).blend(noise(5, 1, 6), 0.4))
// .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
// .out(o0)
// render(o0)


//ritual 5

// testRun = 10

// osc(testRun, 0.005, 12).blend(noise(2.8, 0.05, 12), 3.2)
// .color(5, 9, 3)
// .modulate(noise(8, 0.000105,15), 2)
// .shift(0.1,0.9,0.6, 0.5)

// .pixelate(4, 4)
// .modulateRepeat(osc(3, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(12, 0.2, 15), 0.5)

// .modulateScale(noise(6, 0.05,1), 0.3)
// .kaleid( () => 20 + Math.cos(time) / 20   )
// .color(1, 2, 2)
// .contrast( () => Math.sin(time) * 5 )
// // .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
// .out(o0)
// render(o0)


// testRun = 10

// osc(testRun, 0.05, 12).blend(noise(2.8, 0.2, 2), 2)
// .color(5, 9, 3)
// .modulate(noise(8, 0.000105,15), 2)
// .shift(0.1,0.9,6, 5)

// .pixelate(4, 4)
// .modulateRepeat(osc(3, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(12, 0.2, 15), 0.5)

// .modulateScale(noise(6, 0.05,1), 0.3)
// .kaleid( () => 20 + Math.cos(time) / 20   )
// .color(1, 2, 2)
// .contrast( () => Math.sin(time) * -5 )
// // .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
// .out(o0)
// render(o0)


// testRun = 0.5

// osc(testRun, 0.05, 12)
// .blend(noise(12, 0.085, 12), 0.2)
// .color(5, 1, 3)
// .modulate(noise(6, 0.00105, 5), 2)
// .pixelate(4, 4)
// .modulateRepeat(osc(6, 0.0080, 5), 0.2, 1, 2, 0.2)
// .modulateKaleid(noise(4, 0.0080, 15), 0.3)

// .modulateScale(noise(2, 0.5,1), 0.2)
// .kaleid(2)
// .pixelate(190, 190)
// .diff(noise(12, 0.1, 12).blend(noise(5, 1, 6), 2))
//   .modulateRepeatX(osc(10), 0.5, ({time}) => Math.sin(time) * 0.5)

// // .hue(() => Math.sin(time/30))
// // .gradient()
// // .color(2, 2, 2)
// .pixelate(900, 900)
// .out(o0)
// render(o0)


// // output example
// osc(40,0,1).blend(noise(3,0)).out(o0)

// osc(40,0,1).blend(noise(3,0)).modulateScale
// (osc(40,2,1)).pixelate(5, 5).out(o1)


// osc(40,0.,1).blend(noise(3,1, 2)).modulate(osc(40,0,1)).out(o2)

// render(o2)

// testRun = 16

// osc(testRun, 0.05, -2)
// .blend(noise(2.8, 0.5, -2), -0.2)
// .color(5, 0.5, -1)
// .modulate(noise(3, 0.0105,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(12, 0.0080, 15), 1)

// .modulateScale(noise(6, 0.05,1), 0.2)
// // .kaleid( () => 20 + Math.cos(time) * 2/10)
// .kaleid(6)
// .pixelate(130, 130)
// .color(3, 1, 1.5)
// .contrast( 0.3 )
// .hue(() => Math.cos(time/30))
// // // .gradient()
// .pixelate(70,70 )
// .scale(0.6)
// // .modulateScale(o0, 0.07)
// .out()





// render(o1)


// testRun = 20

// osc(testRun, 0.005, 12).blend(noise(2.8, 0.085, 12), 1.2)
// .color(5, 0.5, 1)
// .modulate(noise(3, 0.000105,15), 2)
// .pixelate(3, 3)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(2, 0.0080, 15), 0.7)

// .modulateScale(noise(6, 0.05,1), 0.4)
// .kaleid( () => 20 + Math.cos(time) * 2/10   )
// .color(1, 2, 2)
// // .mult(osc(3, 0.01, 12).blend(noise(5, 1, 6), 7))
// // .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
// .diff(o1, 0.6).modulate(o1, 0.02)
// .blend(o0, 1).out(o0) 

// // src(o0)
// // .modulateScale(o0, 6)
// // .modulate(o0, 2).modulateRotate(o0, -3)
// // .blend(o0, 0.6)
// .out(o0)





// render(o1)


// audio reactive
// a.show()
// a.setBins(12)
// a.fft[0]
// testRun = 20
// osc(testRun, 0.05, 12).blend(noise(2.8, 0.085, 12), 1.2)
// .color(-5, 0.5, 1)
// .modulate(noise(3, 0.0105,15), 2)
// .pixelate(3, 3)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(2, 0.0080, 15), 0.7)
  
// .modulateScale(noise(6, 0.05,1), 0.4)
// .kaleid( () => 20 + Math.cos(time) * 2/10   )
// .color(1, 0.2, 0.2)
// // .mult(osc(3, 0.01, 12).blend(noise(5, 1, 6), 7))
// // .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
//   .diff(o0, () => a.fft[0]*0.4).modulate(o1, () => a.fft[0]*0.4)
// // .blend(o0, 1).out(o0) 
  
//   .out()



// Experimental audio visualizer for zay(blue and stuff):
// testRun = 20

// a.show()
// a.setBins(6)
// a.fft[0]
// osc(testRun, 0.05, 12).blend(noise(2.8, 0.85, 12), 1.2)
// .color(5, 0.5, -1)
// .modulate(noise(3, 0.000105,15), 2)
// .pixelate(9, 4)
// .modulateRepeat(osc(6, 0.080, 5),() => a.fft[0]*0.054)
// .modulateScale(osc(2, 0.0080, 15), 0.7)

// .modulateScale(noise(6, 0.05,1), -8)
// .kaleid()
// .color(0.1, 2, -2)

// .pixelate(390, 390)
// .diff(o1, () => a.fft[0]*0.02).modulateScale
// (noise(2, 1, 3), () => a.fft[0]*0.24)

// .out(o0)


// testRun = 20

// osc(testRun, 0.005, 12).blend(noise(2.8, 0.085, 12), 1.2)
// .color(5, 0.5, 1)
// .modulate(noise(3, 0.000105,15), 2)
// .pixelate(3, 3)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(2, 0.0080, 15), 0.7)

// .modulateScale(noise(6, 0.05,1), 0.4)
// .kaleid( () => 20 + Math.cos(time) * 2/10   )
// .color(1, 2, 2)
// // .mult(osc(3, 0.01, 12).blend(noise(5, 1, 6), 7))
// // .hue(() => Math.sin(time/30))
// // .gradient()
// .pixelate(190, 190)
// .diff(o1, 0.6).modulate(o1, 0.02)
// // .blend(o0, 1).out(o0) 

// // src(o0)
// // .modulateScale(o0, 6)
// // .modulate(o0, 2).modulateRotate(o0, -3)
// // .blend(o0, 0.6)
// .out(o1)


// testRun = 7

// osc(testRun, 0.07, 12).blend(noise(8, 0.095, 12), 2)
// .color(-1, 0.8, 0.3)
// .modulate(noise(2, 0.00105,15), -2)

// .pixelate(4, 4)

// //////////////////////////////////////
// .modulateRepeat(osc(2, 0.2, 15), -2, 1, 5, 3)
// ///////////////////////////////////
// .modulateScale(noise(7, 0.05,1), 0.4).kaleid(4)
// ///////////////////////////////////
// .color(5, .06, .04)
// //////////////////////////
// .pixelate(70, 70)
// .modulateKaleid(o0, () => 0.5 + Math.sin(time/20)* 0.9)

// .modulateScale(o0, -2)
// .out(o0)
// render(o0)



// osc(10, 0, 12).blend(noise(4, 0, 6), 2)
// .modulate(osc(12, 0.0,12), 2)
// .color(0.02, 50, 0.03)
// .kaleid(20)
// .pixelate(3, 3)
// .modulateScale(osc(6, 0, 2), 12)
// .modulateKaleid(noise(2, 0.02, 15), 2, 6, 5, 3)
// .pixelate(90, 90)
// // .color(2, -1, -0.7)
// .out()

// osc(10, 0.01, 12).blend(noise(4, 0.1, 6), 0.8)
//     .color(0.2, 0.5, 30)
//     .modulate(osc(6, 0.5, 2), 0.20)
//             .pixelate(7, 7)

//     .modulateKaleid(o0, 2)

//         .pixelate(80, 80)
//         .modulateKaleid(noise(2, 0.2, 15), 20)
//         .modulateRotate(o0, 4)
//             .color(2, 0.1, 70)


//     .out()

// Was upset in class (Intro to Art Ed freshman year)

// testRun = 7

// osc(testRun, 0.07, 12).blend(noise(8, 0.095, 12), 2)
// .color(-1, 0.8, 0.3)
// .modulate(noise(2, 0.00105,15), -2)

// .pixelate(4, 4)

// //////////////////////////////////////
// .modulateRepeat(osc(2, 0.2, 15), -2, 1, 5, 3)
// ///////////////////////////////////
// .modulateScale(noise(7, 0.05,1), 0.4).kaleid(4)
// // ///////////////////////////////////
// .color(5, .06, .04)
// // //////////////////////////
// .pixelate(70, 70)
// .modulateKaleid(o0, () => 0.5 + Math.sin(time/20)* 0.9)

// .modulateScale(o0, -2)
// .out(o0)
// render(o0)



// osc(10, 0.01, 12).blend(noise(4, 0.1, 6), 0.8)
//     .color(0.2, 0.5, 30)
//     .modulate(osc(6, 0.5, 2), 0.20)
//             .pixelate(7, 7)

//     .modulateKaleid(o0, 2)

//         .pixelate(80, 80)
//         .modulateKaleid(noise(2, 0.2, 15), 20)
//         .modulateRotate(o0, 4)
//             .color(2, 0.1, 70)


//     .out()


// osc(10, 0.01, 12).blend(osc(4, 0.1, 6), 0.8)
// .modulate(noise(12, 0.0105,15), 2)
// .pixelate(3, 3)
// .modulateHue(osc(), -2).
// color(8, 6, 4)
// .pixelate(36, 36)
// .modulate(o0, 0.2)
// .modulateKaleid(o0, 2)
// .modulateScale(osc(12, 0.2, 12), 5)
// .color(14, 4, 12)

// .out()

// testRun = 16

// osc(testRun, 0.05, -2)
// .blend(noise(2.8, 0.5, -2), -0.2)
// .color(5, 0.5, 1)
// .modulate(noise(3, 0.000105,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(6, 0.0080, 5), 2, 1, 2, 2)
// .modulateScale(osc(12, 0.0080, 15), 1)

// .modulateScale(osc(6, 0.05,1), 0.4)
// .kaleid( () => 20 + Math.cos(time) * 2/10)
// .pixelate(130, 130)
// .color(5, 2, 9)
// // .contrast( () => Math.sin(time) * -5 )
// // .hue(() => Math.sin(time/30))
// // // .gradient()
// // .pixelate(80, 80)

// .out(o1)

//Abstract expressionist piece
// aka pyschedelic orb

// testRun = 14

// osc(testRun, 0.02, 2)
// .blend(noise(2.8, 0.025, 12), 0.722)
// .color(5, 2, 3)
// .modulate(noise(2, 0.050,15), 0.9)
// .pixelate(6, 6)
// .modulate(osc(3, 0.05, 15), 2, 3, 3, 1)
// .modulateScale(noise(2, 0.075,1), 0.8)
// .modulate(noise(3, 0.1, 12), 0.8)
// .modulateRotate(noise(3, 0.2, 12), () => Math.sin(time)* 0.6)
// .color(2, 2, 3)
// .scale(2)
// .pixelate(290, 290)


// .out(o0)
// render(o0)

//angel invo background:

// testRun = 20

// osc(testRun, 0, 12).blend(noise(2.8, 0.085, 2), 2)
// .color(1, 1, 2)
// .modulate(noise(2, 0.00105,15), 2)
// .pixelate(2, 2)
// .modulateRepeat(osc(6, 0.05, 15), 2, 1, 2, 3)
// .modulateScale(noise(7, 0.05,1), 0.4)
// .kaleid(4)
// .color(1, 1, 1)
// .modulateRotate(osc(2, 0.05, 15), 0.5)
// .pixelate(120, 120)
// .modulate(o0, 0.02)
// .scale(0.9)
// .out(o0)
// .render(o0)


// testRun = 15

// osc(testRun, 0.0000020, 2)
// .blend(noise(8, 0.0005, 12), -8)
// .color(3, 2, 4.2)
// .modulate(noise(2, 0.00005,15), 4)
// .pixelate(2, 2)
// .modulate(noise(1.3, 0.00005, 15), 1.2, -1, 3, 15)
// .modulateScale(noise(7, 0.0005,1), 0.02)

// .modulate(noise(2, 0.00001, 12), 0.1)
// // .pixelate(124, 24)
// .modulateScale(o0, 0.0004)

// .modulate(noise(.8, 0.0001, 12), () => Math.sin(time))
// .color(25, 2.7, 1)
// .modulateKaleid(o0, 3/6)

// .pixelate(440, 320)
// .modulateRotate(o0, 5)
// .modulateKaleid(o0, 0.05/6)
// .out(o0)
// render(o0)

// testRun = 5

// osc(testRun, 0.20, -2)
// .blend(noise(2.8, 0.025, 12), 2)
// .color(3, 2, 2)
// .modulate(noise(2, 0.050,15), 0.8)
// .pixelate(5, 5)
// .modulate(osc(3, 0.05, 15), 2, 1, 3, 5)
// .modulateScale(noise(7, 0.0075,1), 0.54)
// .modulate(noise(0.70, 0.1, 12), 0.5)

// .modulateHue(o0,  ()=> mouse.x, ()=> mouse.y, 2)
// .color(5, 2.7, 1)

// .pixelate(1000, 170)
// .out(o0)
// render(o0)

// testRun = 15
// osc(testRun, 0.01, 0).blend(noise(8, 0.02, 0.01), 8)
// .color(0, 0, 0)
// .modulateRotate(noise(2, 0.0060, 0), 2)
// .pixelate(3, 3)
// .modulateRepeat(osc(3, 0.09, 0),  4, 2, 4, 2)
// .modulateScale(noise(4, 0.01, 1), 0.4)
// // .kaleid(8)
// .color(2, 2, 2)
// // .saturate(osc(2, 0.5, 12), 2)
// .pixelate(90, 90)
// .out(o0)
// render(o0)


// testRun = 15
// speed = 5.2

// osc(testRun, 0.01, 0).blend(noise(8, 0.002, 0.01), 0.8)
// .color(1, 1, 9)
// .modulateRotate(osc(8, 0.010, 0), 0.3)
// .pixelate(5, 5)
// .modulateRepeat(osc(8, 0.1, 0),  2, 2, 0.2, 0.2)

// // .modulateRepeat(osc(3, 0.09, 0),  4, 4, 0.4, 2)
// .modulate(osc(4, 0.02, 1), 0.8)
// // .kaleid(8)
// .color(2, 2, -2)
// // // .saturate(osc(2, 0.5, 12), 2)
// .pixelate(90, 90)
// .colorama()
// .add(o0, 0.5)

// .modulateHue(osc(),() => 1 + Math.sin(time/2)*2)
// .modulateScale(noise(9, 0.0098, 10), 0.36)
// .add(o0, 0.05)

// .pixelate(190, 190)
// // .colorama()
// .modulateScale(o0, 0.1)
// .scale(1)

// // .kaleid(0.8)
// .out(o0)
// render(o0)


// testRun = 15
// osc(testRun, 0.01, 0).blend(noise(8, 0.02, 0.01), 8)
// .color(0, 0, 0)
// .modulateRotate(noise(2, 0.0060, 0), 2)
// .pixelate(3, 3)
// .modulateRepeat(osc(3, 0.09, 0),  4, 2, 4, 2)
// .modulateScale(noise(4, 0.01, 1), 0.4)
// // .kaleid(8)
// .color(2, 2, 2)
// // .saturate(osc(2, 0.5, 12), 2)
// .pixelate(90, 90)
// .out(o0)                                     
// render(o0)


// testRun = 25
// // // freq, speed, sync
// osc(testRun, 0.002, 1).blend(noise(12, 0.085, 2), 2)
// .color(2, 2, 2)
// .modulate(noise(5, 0.0005,2), 2)
// .modulateRepeat(noise(7, 0.00009, 2),  1, 2, -2, 2)

// .pixelate(3, 3)
// .modulate(osc(9, 0.090, 2), 0.5)
// .modulateScale(noise(3, 0.005,2), 0.2)
// .add(o0, 0.6)
// .modulateRepeat(osc(3, 0.001, 15), 1, 2, 3, 5)

// // .kaleid(3)
// // .modulateScale(noise(7, 0.0075,1), 0.54
// .color(2, 2, 2)
// .pixelate(83, 83)
// .scale(4)
// .modulateKaleid(noise(4, 0.080, 2), 1, 2, 2, 3)

// // .pixelate(180, 180)
// .out(o0)
// render(o0)

//Art block piece

// osc(8, 0.7, 6).modulateKaleid(osc(12, 0.03, 12), 4)
// .modulate(osc(2, 0.04, 12), 1).color(4, 3, 6).pixelate(65, 25)
// .modulateKaleid(o0, 2)


// .blend(noise(8, 0.1, 12), 0.4)
// .rotate(9/3)
// .modulateRepeatX(o0, 1, 0.2).color(4, 2, 2)
// .modulateScrollY(o0, 0.6, 0.2)
//     .blend(osc(4, 0.01, 2), 0.2)
//     // .modulateScale(noise(3, 0.01, 12), 0.8)
// // .modulateKaleid(o0, 12)
// .pixelate(600,600)
// .out(o0)
// Music lives - Bodhi
// osc(3, 0.01, 12).blend(noise(12, 0.01, 6), 0.3)
// .modulate(osc(12, 0.08, 12), 0.3).color(2, 1, 6).pixelate(3, 3)

// .modulateScale(osc(6, 0.01, 13), 0.8).modulateKaleid(o0, -2)
// .blend(noise(8, 1, 12), 0.8).color(3, 2, ~1)
// .modulateRotate(o0, 3)
// .modulateKaleid(o0, 2)

// .out()


// osc(12, 0.1, 12).rotate(3).modulate(o0, 0.9)
// .blend(noise(4, 0.1, 14), 0.3)
// .color(8, 6, 0.1).blend(voronoi(2, 1, 12), 0.2).pixelate(50, 50)
// .modulateScale(voronoi(2, 1, 12), 0.6).mult(noise(3, 0.7, 12), 3)
// .modulate(o0, 0.2).saturate( () => Math.sin(time) * 13)
// .layer(noise(2, 1, 12).color(2, 1, 3, () => Math.sin(time*1)))
// // .modulateKaleid(o0, 6)

// // .layer(noise(12, 1, 10).blend(osc(), 0.4))
// // solid(1,0,0,1)
// //     // .layer(shape(12)
         
// //     //      .color(0,1,0,()=>Math.sin(time*2))
        
// //     //     )

// .out()

// Hydra Live Coding (For Live Visuals - VJing etc)

// osc(12, 0.3, 14).rotate(12)
// .modulateRepeatY(noise(1.4, 0.3, 12), 2, 2)
// .modulatePixelate(noise(7, 0.03, 12), 0.1, 1)
// .layer(noise(() => Math.sin(time*0.2), 0.1, 12)
// .color(6, 0.1, 3, () => Math.sin(time*1.2)))
// .hue(() => Math.sin(time*2)*0.5).modulateScale(o0, 2)



// .out()
// freq, speed, color

// osc(5, 0.8, 14).rotate(2).modulateScale
// (o0, 0.6).pixelate(25, 25).scale(0.8).out()
// y = ()=> mouse.y/height
// x = ()=> mouse.x/width

// osc(12, 0.05, 14)
// .rotate(1)
// .blend(noise(2, 0.001, 12), 0.8)
// // .kaleid(2)
// .colorama(0.009)
// .contrast(1)


// .pixelate(2, 2)
// // /// back from the intermission

// .modulate(noise(4, 0.02, 12), 0.8)
// .modulateKaleid(osc(5, 0.03, 12), 2,  2, 2, 0.1)
// .kaleid(10)

// .scale(0.4)
// .colorama(0.2)


// // thresh and tolerance
// .luma(0.1, 0.4)

// .invert(0.9)

// // .scrollX( 0.2, 0.3)
// // .scrollY(0.2, 0.2)
// // .kaleid(6)
// .color(4, 4,1.4)
// .pixelate(300, 300)

// .out()

// noise(2, 0.4, 12)
// .colorama(2)
// .pixelate(200, 200)








// .out()




// s0.initImage("https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExa3o2eDBxZGpndWpiaGowbWdxaDd2ZXpxbW5tNHBidnVubmV2OHNrOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/y7IQJbLegexig/giphy.gif")


// function keyPressed(){
// if (key == "f" || key == "F")   
//    fullscreen(!fullscreen)
//   }


// // shares screen
s0.initImage("https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/God_the_Father_with_Four_Angels_%281569-1571%29_-_Jacopo_Bertoia_%28MET%29.jpg/960px-God_the_Father_with_Four_Angels_%281569-1571%29_-_Jacopo_Bertoia_%28MET%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail")
// s0.initScreen()
// gets the source of the screen
src(s0)
// .kaleid(2)
// .pixelate(455, 455)

  // .brightness( () => Math.sin(time) * 0.8)


.color(1, 1, 1)
.invert(() => Math.sin(time * 0.8) * 2)

// // makes the scale at 1.3 / 103%
// .scale(0.9)

// // modulates and scales the screenshare tab by 0.9
// .modulateScale(src(s0), 0.2)

// // makes 2 reds 2 greens and 2 blues

// // modulates and rotates the whole sketch by 0.8
.modulate(o0, 0.7)
// // makes the s0 scroll on the y axis 

// .scrollX(0.9, 0.2)
// .posterize(1, 0.7)
.blend(s0, 0.4)
.scrollX(0.8, 0.4)
.repeat(2, 1, 0.4, 0.2)
.scale(0.9)
.saturate(0)
.color(1, 1, 1)

// .pixelate(730, 730)
.out(o0)

// p5 = new P5() // {width: window.innerWidth, height:window.innerHeight, mode: 'P2D'}


// s0.initScreen()

// src(s0)



// // changing the colors and transition

// // effecting the colors 
// .luma(0.5, 0.2)

// // inverts colors by - 1
// // .invert(1)
// // .kaleid(2)
// // modulates screen
// .modulate(o0, 0.4)

// .contrast( () => Math.sin(time) * 4 )
// // .scale(2)
//   .color(4, 2, 4)

// .modulateScale(s0, 0.3)
// .pixelate(2,2)

// .modulateRotate(s0, -2)

// //makes screen scroll on x axis
// .scrollY(0.9, 0.4)
// .color(1, 0.5, 0.2)
// .pixelate(950, 950)
// .contrast( () => Math.sin(time) * 0.5 )

// .scale(0.9)
// .out(o0)


// }

// s0.initVideo("Practice Sites (for interests and in general)/VIDEOS/videoplayback.mp4")
// src(s0)




// .out(o0)
// osc(10, 0.1, 1.2).blend(noise(4, 0.1, 6), 2)
// .modulate(osc(12, 0.001,12), 0.9)
// // .color(2, 9, 6)
// .kaleid(12)
// .pixelate(5, 5)
// .modulateRotate(osc(2, 0.001, 12), 0.2)
// .modulateRepeat(noise(6, 0.005, 15), 4, 0, 2, 3)
// .pixelate(180, 180)
// .color(1, 1, 1)
// .kaleid(2)
// .modulate(noise(2, 0.05, 12), ()=> 1 + Math.sin(time * 0.04)*0.4)
// .out()


// osc(3, 0.9, 12).blend(noise(6, 0.05, 12), 0.8)
// .color(0.9, 2, 0.9)
// // .pixelate(4, 4)
// .modulate(o0, 0.4)

// // .kaleid(2)
// .modulate(noise(9, 0.4, 12), 0.2)

// .modulateRepeat(noise(4, 0.5, 12), 3, 2, 1, 1)
// .modulateRotate(osc(4, 0.3, 12), 0.1)
// .kaleid(4)
// .hue(3)

// .scale(0.9)
// .pixelate(460, 460)

// .color(3, 0.7, 2.3)



// .out()


// osc(2, 0.4, 12).blend(noise(4, 0.5, 12), 0.6)
// .color(3, 1, 2).modulate(noise(), 0.4)
// .pixelate(60, 60).scale(2)
// .modulateRotate(noise(), 0.9)






// // .colorama()




// .out()

// s0.initScreen()
// src(s0)
// // .kaleid(2)
// // .hue(() => 2 + Math.sin(time) * 0.5 )
// .modulateScale(s0, ()=> 1 + Math.sin(time * 0.4)* 0.7)
// .scrollY(0.3, 0.9)
// .posterize(12)
// // .rotate(s0, 0.8)

// .out()


// src(o0)
//   .scale(1.01)
//   .rotate(0.01)
//   .blend(o0, 0.8)
//   .osc(3, 0.2, 12)
//   .out(o0)


// For Isaiah Visualizer Beat (pink and etc)



// testRun = 14

// a.setBins(10)

// osc(testRun, 0.02, 2)
// .blend(noise(2.8, 0.025, 12), 0.722)
// .color(5, 1.2, 3)
// .modulate(noise(2, 0.050,15), 1.5)
// .pixelate(2, 2)
// .modulate(osc(3, 0.05, 15), 2, 3, 3, 1)
// .modulateScale(noise(2, 0.075,1), 0.8)
// .modulate(noise(3, 0.1, 12), 0.8)

// .modulateRotate(noise(3, 0.2, 12), () => Math.sin(time)* 0.6)
// .color(2, 2, 3)
// .pixelate(202, 202)
// .kaleid(1.4)
// .mask(
//   noise(3, 0.5, 12)
//   .thresh(0.03)
// )
// .modulateScale(noise(),()=>a.fft[0]*1)

// .modulateRepeatX(o0, ()=>a.fft[0]*2, ()=>a.fft[0]*3, ()=>a.fft[0]*2, ()=>a.fft[0]*0.8 )
// .scale(0.8)
// .posterize(12)


// .kaleid(2)


// .out(o0)
// render(o0)




// testRun = 14

// a.setBins(12)

// osc(testRun, 0.2, 2)
// .blend(noise(2.8, 0.25, 12), 0.6)

// .modulate(osc(12, 0.04, 12), 0.2)
// .pixelate(4, 4)

// .modulateScale(noise(2, 0.3, 12), 0.2)
// .modulateHue(o0, ()=>a.fft[0]*2, ()=>a.fft[0]*3, ()=>a.fft[0]*2, ()=>a.fft[0]*0.8 )
// .modulate(o0, 0.07)
// .color(()=>a.fft[0]*9, ()=>a.fft[0]*9, ()=>a.fft[0]*9, ()=>a.fft[0]*8)
// .pixelate(202, 202)

// .scale(0.6)
// .kaleid(12)
// // .modulateRotate(o0, 0.5)

// .color(2, 4, 2)
// .out(o0)
// render(o0)