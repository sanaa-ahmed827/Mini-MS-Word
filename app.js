let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let para = document.getElementById("para");
let bold = document.getElementById("bold");
let italic = document.getElementById("italic");
let underline = document.getElementById("underline");
let clear = document.getElementById("clear");
let color = document.getElementById("color");
let font = document.getElementById("font");


let size = 1;


plus.addEventListener("click",()=>{
    size += 0.1; // size = size = 0.1
    para.style.fontSize = size + "rem";
    
})

minus.addEventListener("click",()=>{
    size -= 0.1;
    para.style.fontSize = size + "rem";
    if(size < 0.1) size = 1; /// size 0.1 se chota hu to ussy 0.1 krdo
   
})

bold.addEventListener("click",()=>{
   
    if(para.style.fontWeight === "bold"){
        para.style.fontWeight = "";
    }else{
        para.style.fontWeight = "bold";
    }
})

underline.addEventListener("click",()=>{
    if(para.style.textDecoration === "underline"){
        para.style.textDecoration = "none";
    }else{
        para.style.textDecoration = "underline";
    }
    
})
italic.addEventListener("click",()=>{
    if(para.style.fontStyle === "italic"){
        para.style.fontStyle = "";
    }else{
        para.style.fontStyle = "italic";
    }
})
clear.addEventListener("click",()=>{
    para.style = 'none'
})
color.addEventListener("input",()=>{
    para.style.color = color.value
})
font.addEventListener("click",()=>{
    para.style.fontFamily = font.value;
})