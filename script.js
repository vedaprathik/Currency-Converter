const BASE_URL ="https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns= document.querySelectorAll(".dropdown select");
const fromCurr= document.querySelector(".from select");
const toCurr= document.querySelector(".to select");
const btn= document.querySelector("form button");
const msg=document.querySelector(".msg");

const updateAmount= async()=>{
    let amount= document.querySelector(".amount input");
    let amtVal= amount.value;
    if(amtVal === "" || amtVal < 1){
        amtVal= 1;
        amount.value="1";
    }
    const URL=`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response= await fetch(URL);
    let data= await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmt= amtVal * rate;
    msg.innerText= `${amtVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`;
};

const updateFlag= (element) =>{
    let currCode= element.value;
    let countryCode= countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img= element.parentElement.querySelector("img");
    img.src=newSrc;
};

for(let select of dropdowns){
    for(currCode in countryList){
        let newOption= document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name === "from" && currCode === "USD"){
            newOption.selected="selected";
        }
        else if(select.name === "to" && currCode === "INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateAmount();
});

window.addEventListener("load", () =>{
    updateAmount();
});
