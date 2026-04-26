gsap.to("#nav",{
    backgroundColor:"#000",
    duration:0.5,
    height:"110px",
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        // markers:true,
        start: "top -10%",
        end:"top -11%",
        scrub:1
    }
}) 

gsap.to("#main",{
    backgroundColor:"#000",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        // markers:true,
        start:"top -25%",
        end:"top -70%",
        scrub:2
    }
})

var crsor = document.querySelector("#cursor");
var crsor_blur = document.querySelector("#cursor-blur");
document.addEventListener("mousemove",function (dets){
    console.log("hey..");
    crsor.style.left=dets.clientX+"px";
    crsor.style.top=dets.clientY+"px";
    crsor_blur.style.left=dets.clientX-200+"px";
    crsor_blur.style.top=dets.clientY-200+"px";
    console.log("end",dets.clientX,dets.clientY);


})
