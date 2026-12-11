let cnt = 0;

function changeText(){
    const btn = document.getElementById("sub-btn")
    btn.classList.add("clicked")
    cnt++;
    btn.innerText = "Clicked "+ cnt;
   
}


function changeDivColor(){
    let div = document.getElementById("box")

    if(div.style.backgroundColor == "red"){
        div.style.backgroundColor = "green";
        div.style.color = "white";
    }else{
        div.style.backgroundColor = "red";
        div.style.color = "black";
    }

}

function toggleDiv(){
    let div = document.getElementById("box");
    
    if(div.style.display=="none"){
        div.style.display="block"
    }else{
        div.style.display="none"
    }
}

function increaseWidth(){
    let div = document.getElementById("box");
    div.style.width ="300px";

}


function decreaseWidth(){
    let div = document.getElementById("box");
    div.style.width ="50px"

}

function changeImg(){
    let img = document.getElementById("image");

    if(img.src.includes("grid_image3.png")){
        img.src = "../Images/grid_image4.png"
    }else{
        img.src = "../Images/grid_image3.png"
    }
}

function countChar(){
    let name = document.getElementsByTagName("input").value;
    console.log(name)
    document.getElementById("result").innerText = "Characters : "+name.length;


}