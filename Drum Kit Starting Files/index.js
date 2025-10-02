
var m=document.querySelectorAll(".drum").length;
for(var i=0;i<m;i++){

document.querySelectorAll(".drum")[i].addEventListener("click",handelclicked);   



}

function handelclicked(){
    alert("i got clicked");
}


