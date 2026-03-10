let data=[

{
title:"Strawberry ",
description:"Rior birthday celebrations.",
image:"Strawberry Cream Cake.jpg",
category:"chcolate cake",

cake:"eggless",

}
,
{
title:"CHOCO CAKE Cake",
description:"Rich chocolate s celebrations.",
image:"CHOCO CAKE 1.jpg",

cake:"egg",

}
,
{
title:"Black Forest Cake",
description:"Rich chocolate sponge ions.",
image:"for weding.jpg",

cake:"eggless",

}
,
{
title:"ed Velvet Cake",
description:"Rich choco celebrations.",
image:"Red Velvet Cake.jpg",

cake:"egg",

}
,
{
title:"Rich Chocolate",
description:"Rich brations.",
image:"Rich Chocolate.avif",

cake:"eggless",

}
,
{
title:"Vanilla Dream ",
description:"Rich chocolate sponge with for birthday celebrations.",
image:"Vanilla Dream.jpg",

cake:"eggless",

}



];


document.addEventListener("DOMContentLoaded",function(){
const container=document.getElementById("cardcontainer");
let cards = "";

data.forEach(c=>{

cards += `

<div class="cake-card">
      <img src="asset/images/aicanvas-ai-generated-8723779.jpg" alt="Chocolate Cake">
      <div class="cake-content">
        <h3>Chocolate Cake</h3>
        
        <p class="about">
          Rich chocolate sponge with creamy layers, perfect for birthday celebrations.
        </p>
        <button> <a href="more-details.html">More Details</a></button>
         <span class="eggles"> With Egg </span>
      </div>
    </div>



       <div class="cake-card" >
      
      <img src="asset/images/${c.image}" alt="Black Forest Cake">
      <div class="cake-content">
        <h3>${c.title}</h3>
       
        <p class="about">
         ${c.description}
        </p>
        <button> <a href="birthday-details5.html">More Details</a></button>
         <span class="tag">${c.cake}</span>
         <span class="tag">${c.category}</span>

      </div>
      </div>

`  


})

container.innerHTML=cards

})