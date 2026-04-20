window.addEventListener("scroll", () => {
  
    let scroll = window.scrollY;

    document.querySelector(".layer-logo-frente").style.transform = 
        `translateY(${scroll * 1.5}px)`;

    document.querySelector(".layer-charlie").style.transform = 
        `translateY(${scroll * 0.8}px)`;
        
    document.querySelector(".layer-glep").style.transform = 
        `translateY(${scroll * 0.5}px)`;
    document.querySelector(".layer-allan").style.transform = 
        `translateY(${scroll * 0.5}px)`;

    document.querySelector(".layer-pim").style.transform = 
        `translateY(${scroll * 0.3}px)`;

    document.querySelector(".layer-nubes").style.transform = 
        `translateY(${scroll * 0.1}px)`;
});