function revealToSpan() {
    document.querySelectorAll('.reveal')
        .forEach(function (elem) {
            // now making two span 
            let SpanParent = document.createElement("span");
            let SpanChild = document.createElement("span");
            // now sets thier classes
            SpanParent.classList.add("parent");
            SpanChild.classList.add("child");
            // now set thier content correclty
            SpanChild.innerHTML = elem.innerHTML;
            SpanParent.appendChild(SpanChild);

            // now child span is enter in to parent span
            elem.innerHTML = "";
            elem.appendChild(SpanParent);

        })

}
revealToSpan();

function mainPageAni() {
    let tl = gsap.timeline();
    tl
        .from(".child span", {

            x: 100,
            stagger: .2,
            duration: 1,
            ease: Power3.easeInOut
        })
        .to(".parent .child", {
            y: "-100%",
            duration: 1,
            ease: Circ.easeInOut

        })
        .to("#loader", {
            height: 0,
            duration: 1,
            ease: Circ.easeInOut

        })
        .to("#Terracotta", {
            height: "100%",
            top: 0,
            duration: 1,
            delay: -.95,
            ease: Circ.easeInOut

        })
        .to("#Terracotta", {
            height: "0%",
            duration: 1,
            delay: -.3,
            ease: Circ.easeInOut,
            onComplete: function () {
                animatehome();
            }
       })



}
mainPageAni();

function animatehome() {
    let tl = gsap.timeline({
        duration: 0.1,
        ease: "power3.easeInOut"
    });
tl
    .to(".home", {
        // top: "0%",
        scale: 1,  // Start with 20% zoomed in
        opacity: 1,  // Start hidden
        onComplete: function () {
            animateText();
        }
    });
tl 
    .to("nav", {
        top: "0%",
    });
}
function animateText() {
    let tl = gsap.timeline({
        duration: 2,
        ease: "power3.easeInOut"
    });

    tl
        .to(".animateText", {
            right: "100%",
            transform: "scale(0.5)",
            opacity: 0
        }, 0);

    // tl
    //     .to(".animateText", {
    //         right: "50%",
    //         transform: "scale(1.2)",
    //         opacity: 0.5
    //     }, 0.5);

    tl
        .to(".animateText", {
            right: "0",
            transform: "scale(1)",
            opacity: 1
        }, 1);
    /////////////////////    animateText2    //////////////////////////////////
    tl
        .to(".animateText2", {
            left: "100%",
            transform: "scale(0.5)",
            opacity: 0
        }, 0);

    // tl
    //     .to(".animateText2", {
    //         left: "50%",
    //         transform: "scale(1.2)",
    //         opacity: 0.5
    //     }, 0.5);

    tl
        .to(".animateText2", {
            left: "0",
            transform: "scale(1)",
            opacity: 1
        }, 1);

    /////////////////////    homr pg animatioin   //////////////////////////////////   

}

