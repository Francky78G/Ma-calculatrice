
let btns = document.querySelectorAll(".button")
let ecran = document.getElementById("ecran")



btns.forEach(btn => {
    btn.addEventListener("click", () => {

        btn.classList.add("clicked")
        setTimeout(() => btn.classList.remove("clicked"), 150)
    
        if(btn.dataset.value === "="){
            try {
            ecran.value = eval(ecran.value)
            ecran.classList.add("resultat")
            ecran.classList.remove("clear")
            ecran.classList.add("test")
            }
            
            catch (error) {
                ecran.value = "Error"
            }
        }
        else if(btn.dataset.value === "c"){
            ecran.value = ""
            ecran.classList.add("clear")
            ecran.classList.remove("test")
            }

        else{
            console.log(btn.dataset.value)
            ecran.value += btn.dataset.value;
            
        }
    }) 
});



