const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// faq

let downarrow = document.querySelectorAll(".arrows1");


let faqpar1 = document.querySelector(".faq-par1")
let faqpar2 = document.querySelector(".faq-par2")
let faqpar3 = document.querySelector(".faq-par3")



downarrow.forEach( (arrow, index) => {
    // arrow.addEventListener("click", faqfunction);
    arrow.addEventListener("click" , () => {

        if (arrow.id === "one") {
            faqpar1.classList.toggle("faqblock");

        } else if (arrow.id === "two") {
            faqpar2.classList.toggle("faqblock");

        }
        else if (arrow.id === "three") {
            faqpar3.classList.toggle("faqblock");

        }

        //imgs
        let img = downarrow[index]

        let currentSrc = img.getAttribute("src");
        
        if ( currentSrc === "./images/arrow-right-alt2.png") {
            img.setAttribute("src", "./images/arrow-right-alt1.png")
            
        } else {
            img.setAttribute("src", "./images/arrow-right-alt2.png")
        }        

    });
  
});

//faq end





let yr = document.querySelector(".day");

let newyr = new Date();

yr.textContent = newyr.getFullYear()

















