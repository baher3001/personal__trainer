// SELECTORS 
const Nav =document.querySelector("nav"),
Nav__Lists = Nav.querySelector("ul"),
Nav__Lists__Text = Nav__Lists.querySelector("li"),
Nav__Btn = Nav.querySelector('.burger'),
ABOUT__BTN = document.querySelector(".about__btn"),
SERVICES__BTN =  document.querySelector(".services__btn"),
CONTACT__BTN =  document.querySelector(".contact__btn");



// START NAVBAR HERE

Nav__Btn.addEventListener("click",()=>{

    if(Nav__Lists.classList.contains("active"))
    {
        Nav__Lists.classList.remove("active");
        Nav__Btn.innerHTML = " <i class='fa-solid fa-bars'></i>";
        Nav__Btn.classList.remove("active");

    }else

    {
        Nav__Lists.classList.add("active");
        Nav__Btn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
        Nav__Btn.classList.add("active")


    }



})










Nav__Lists__Text.addEventListener("click",()=>{

    if(Nav__Lists.classList.contains('active'))
    {
        Nav__Lists.classList.remove('active')
        Nav__Btn.classList.remove("active");
        Nav__Btn.innerHTML = " <i class='fa-solid fa-bars'></i>";
    }else
    {
        Nav__Lists.classList.add('active')
        Nav__Btn.classList.add("active");
        Nav__Btn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
    }


})








ABOUT__BTN.addEventListener("click",()=>{


    if(Nav__Lists.classList.contains("active"))
    {
        Nav__Lists.classList.remove("active");
        Nav__Btn.innerHTML = " <i class='fa-solid fa-bars'></i>";
        Nav__Btn.classList.remove("active");   
    }
    else
    {
         Nav__Lists.classList.add("active");
        Nav__Btn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
        Nav__Btn.classList.add("active")
    }




})



SERVICES__BTN.addEventListener("click",()=>{


    if(Nav__Lists.classList.contains("active"))
    {
        Nav__Lists.classList.remove("active");
        Nav__Btn.innerHTML = " <i class='fa-solid fa-bars'></i>";
        Nav__Btn.classList.remove("active");   
    }
    else
    {
         Nav__Lists.classList.add("active");
        Nav__Btn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
        Nav__Btn.classList.add("active")
    }




})






CONTACT__BTN.addEventListener("click",()=>{


    if(Nav__Lists.classList.contains("active"))
    {
        Nav__Lists.classList.remove("active");
        Nav__Btn.innerHTML = " <i class='fa-solid fa-bars'></i>";
        Nav__Btn.classList.remove("active");   
    }
    else
    {
         Nav__Lists.classList.add("active");
        Nav__Btn.innerHTML = "<i class='fa-solid fa-xmark'></i>";
        Nav__Btn.classList.add("active")
    }




});







// END NAVBAR HERE 











// TRANSFORMATION START 

document.addEventListener( 'DOMContentLoaded', function () {
    new Splide( '#image-carousel' ).mount();
  } );


  new Splide( '#image-carousel' ).mount();





// TRANSFORMATION END 















//   FOOTER HERE 
let Footer  = document.querySelector("footer"),
Footer__text = Footer.querySelector("h6");

console.log(Footer__text)


window.addEventListener("load",()=>{

    let date__here = new Date().getFullYear();

    Footer__text.innerHTML = `&copy;  All rights reserved by Baher Ali  ${date__here} `;



})



// FOOTER END 


// LOADING PAGE HERE 
let Loading = document.querySelector(".loading");


setTimeout(()=>{

    Loading.classList.add("active");


},2000)


// LANDING PAGE END 

// STRAT POPUPS HERE 

let PopUps = document.querySelector(".pop__ups"),
PopUpsClose = PopUps.querySelector("button");

PopUpsClose.addEventListener("click",()=>{

    if(PopUps.classList.contains("active"))
    {
        PopUps.classList.remove("active")
    }else
    {
        PopUps.classList.add("active")
    }


});

setTimeout(()=>{

    PopUps.classList.add("active");

}, 15000 )

// POPUPS END 





// START CAL SECTION HERE

let cal = document.querySelector(".cal"),
cal__close__btn = cal.querySelector(".cal__close"),
cal__title= cal.querySelector(".cal__title"),
cal__gender = cal.querySelector(".gender"),
cal__activity = cal.querySelector(".activity"),
cal__weight = cal.querySelector(".weight"),
cal__height = cal.querySelector(".height"),
cal__age = cal.querySelector(".age"),
cal__btn = cal.querySelector(".cal__btn"),
cal__result = cal.querySelector(".cal__result"),
Alert__error = document.querySelector(".alert__erorr"),
Alert__close__btn = document.querySelector(".alert__erorr__close");





cal__btn.addEventListener("click",()=>{


if(cal__gender.value && cal__activity.value && cal__weight.value  && cal__height.value && cal__age.value )
{
    if(cal__gender.value == "m")
    {
        if(cal__activity.value == "low")
        {

              cal__result.innerHTML =   (10*cal__weight.value ) + ( 6.25*cal__height.value )  * 1.375 + " Cal" 
            
        }
        else if(cal__activity.value == "active") 
        {
              cal__result.innerHTML =  (10*cal__weight.value ) + ( 6.25*cal__height.value ) * 1.725   + " Cal" 
                }
        else
        {
              cal__result.innerHTML =  (10*cal__weight.value ) + ( 6.25*cal__height.value ) * 1.9 + " Cal" 
        }

        Alert__error.classList.remove("active")


    }
    else
    {

            if(cal__activity.value == "low")
            {

                cal__result.innerHTML =   (10*cal__weight.value ) + ( 6.25*cal__height.value )  * 1.2 + " Cal" 
                
            }
            else if(cal__activity.value == "active") 
            {
                cal__result.innerHTML =  (10*cal__weight.value ) + ( 6.25*cal__height.value ) * 1.55   + " Cal" 
                    }
            else
            {
                cal__result.innerHTML =  (10*cal__weight.value ) + ( 6.25*cal__height.value ) * 1.9 + " Cal" 
            }



            Alert__error.classList.remove("active")

    }
}
else
{

    Alert__error.classList.add("active");
    
}







})





// START CLOSE BTN HERE 
cal__close__btn.addEventListener("click",()=>{


    if(cal.classList.contains("active"))
    {
        cal.classList.remove("active");
    }
    else
    {
        cal.classList.add("active");
    }





})


// END CLOSE BTN HERE 




// END CAL SECTION HERE 


// START CALBTN SECTION HERE 
// scroll 
// window.addEventListener('scroll',()=>{
//   let Nav = document.querySelector("nav");
    // if(this.scrollY >= 25)
    // {
    //     Nav.style.opacity= 0.8;
    //     // console.log('it is okay here ')
    // }
    // else
    // {
    //     Nav.style.opacity= 1;
    //     // console.log('it is not  okay here ')

    // }

    // scroll btn
//     let BtnScroll = document.querySelector(".scroll-btn");  

    

    
  
//     if(this.scrollY >= 650)
//     {
//         BtnScroll.classList.add("show-bb");
       
        
//     }
//     else
//     {
//         BtnScroll.classList.remove('show-bb');

//     }


// });




const calbtn_section  = document.querySelector(".scroll-btn");


calbtn_section.addEventListener("click",()=>{

    
    
    if(cal.classList.contains("active"))
    {
        cal.classList.remove("active");

       
    }
    else
    {
        cal.classList.add("active");
    }



});


Alert__close__btn.addEventListener("click",()=>{



    if(Alert__error.classList.contains("active"))
    {
            Alert__error.classList.remove("active")
    }
    else
    {
        Alert__error.classList.add("active")
    }





});






// END CALBTN SECTOIN HERE 

// START FOOD SECTION HERE 
let FOOD  = document.querySelector(".food"),
FOOD__LISTS = FOOD.querySelectorAll(".lists li"),
FOOD____IMAGES  = FOOD.querySelector(".food__content__images img"),
FOOD__DOWNLOAD__BTN = FOOD.querySelector(".food__content__btn"),
FOOD__CLOSE__BTN = FOOD.querySelector(".food__close");


// 1
FOOD__LISTS[0].addEventListener("click",()=>{



    FOOD____IMAGES.src = "../images/food1.jfif"; 
    FOOD__DOWNLOAD__BTN.href = "../pdf/1.pdf";
     FOOD__DOWNLOAD__BTN. download = "Fruits";

});


// 2

FOOD__LISTS[1].addEventListener("click",()=>{



    FOOD____IMAGES.src = "../images/food2.jfif"; 
    FOOD__DOWNLOAD__BTN.href = "../pdf/2.pdf";
     FOOD__DOWNLOAD__BTN. download = "Vegetables";

});


// 3
FOOD__LISTS[2].addEventListener("click",()=>{



    FOOD____IMAGES.src = "../images/food3.jfif"; 
    FOOD__DOWNLOAD__BTN.href = "../pdf/3.pdf";
     FOOD__DOWNLOAD__BTN. download = "Drinks";

});


// 4
FOOD__LISTS[3].addEventListener("click",()=>{



    FOOD____IMAGES.src = "../images/food4.jfif"; 
    FOOD__DOWNLOAD__BTN.href = "../pdf/4.pdf";
     FOOD__DOWNLOAD__BTN. download = "Chicken";

});


// 5
FOOD__LISTS[4].addEventListener("click",()=>{



    FOOD____IMAGES.src = "../images/food5.jfif"; 
    FOOD__DOWNLOAD__BTN.href = "../pdf/5.pdf";
    FOOD__DOWNLOAD__BTN. download = "Meats";


});








FOOD__CLOSE__BTN.addEventListener("click",()=>{


    if(FOOD.classList.contains("active"))
    {
        FOOD.classList.remove("active");
    }
    else
    {
         FOOD.classList.add("active");
    }




})











// END FOOD SECTION HERE 


// START FOOD-BTN SECTION HERE 
FOOD__BTN = document.querySelector(".food-btn");

FOOD__BTN.addEventListener("click",()=>{


    if(FOOD.classList.contains("active"))
    {
        FOOD.classList.remove("active") ;
    }
    else
    {
        FOOD.classList.add("active") ;
    }



})







// END FOOD-BTN SECTION  HERE 