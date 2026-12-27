const status = document.querySelector("h5");
const add = document.querySelector("#add");
let count = 0;


add.addEventListener("click", function() {
    if(count == 0){
    status.textContent = "Friends";
    status.style.color = "green"
    add.innerHTML = "Remove Friend"
    count = 1
    }else {
    status.textContent = "Stranger"
    status.style.color = "Red"
    add.innerHTML = "Add Friend"
    count = 0
    }
});

