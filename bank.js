let button =document.getElementById("btn")
let value1= document.getElementById("name")
let pin1= document.getElementById("pin")
let para1=document.getElementById("para")
button.addEventListener("click",()=>{
    if(value1.value===""|| pin1.value===""){
        alert("Please enter your Name and pin")
        return;
    }

    if(!isNaN(value1.value)){
        alert("Please enter a valid name")
        return;
    }

    if(isNaN(pin1.value)){
        alert("Please a enter a valid Pin")
        return;
    }
    
    if(pin1.value.length!=4){
        alert("Pin should be 4 digits")
        return;
    }

    setTimeout(() => {
        para1.textContent=`Hi ${value1.value}...Welcome to Jeevi's ATM`
    }, 1000);

    setTimeout(()=>{
        window.location.replace("bankhome.html");
    },4000);

})
