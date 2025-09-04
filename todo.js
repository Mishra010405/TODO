let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function() {
    // for creating list
    let item  = document.createElement("li");
    item.innerText = inp.value;
    console.log(inp.value);
    inp.value = "";

    // for deleting the button
    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");

    item.appendChild(delbtn);
    ul.appendChild(item);
    inp.value = " ";
});

let delbtnss = document.querySelector("delete");
for(delbtns of delbtnss) {
    delbtns.addEventListener("click" , function() {
        let par = this.parentElement;
        console.log(par);
        par.remmove();
    })
}




