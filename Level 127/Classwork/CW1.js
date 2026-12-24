let p = document.getElementsByTagName("p")
let plist = Array.from(p)

plist.forEach(element => {
    if(element.textContent > 100){
        element.style.backgroundColor = "orange"
    }else if(element.textContent < 100){
        element.style.backgroundColor = "lime"
    }else if(element.textContent > 200){
        element.style.color = "red"
    }else if(element.textContent < 50){
        element.style.fontWeight = "bold"
    }

    element.style.padding = "10px"
});
