const hearts =document.querySelectorAll(".heart");
const likeCount =document.getElementById('likeCount');
let count = 0;

for(const heart of hearts){
    heart.addEventListener('click',function(){
        count = count + 1;
        likeCount.innerText = count ;
    })
} 

// let coins = 100;

// const callbuttons = document.querySelectorAll('.call-btn');
// const callHistoryDiv = document.getElementById('callHistory');
// callHistoryDiv.innerHTML = ""; 
// for(const btn of callbuttons){
//     btn.addEventListener('click',function(){
//         console.log('work  done')
//      const card = btn.closest('.card');    
//     const serviceName = card.querySelector('.service').innerText;
//     const serviceNumber = card.querySelector('.number').innerText;
    
//     if(coins <20){
//         alert("Not enough coins to make a call!");
//         return ;
//     }
//     else{
//         alert("📞 Calling " + serviceName    +  " (" + serviceNumber + ")" );

//     }
//      coins -= 20;
//       console.log("Remaining coins:", coins);
//      document.getElementById('coin').innerText = coins

//      const currentTime = new Date().toLocaleTimeString();  
      
//     }) 
 

 

// } 
let coins = 100; 


const callbuttons = document.querySelectorAll('.call-btn');


const callHistoryDiv = document.getElementById('callHistory');
callHistoryDiv.innerHTML = ""; // 


for (const btn of callbuttons) {
    btn.addEventListener('click', function () {
        const card = btn.closest('.card');
        const serviceName = card.querySelector('.service').innerText;
        const serviceNumber = card.querySelector('.number').innerText;

        
        if (coins < 20) {
            alert("Not enough coins to make a call!");
            return;
        }

        
        alert("📞 Calling " + serviceName + " (" + serviceNumber + ")");

        
        coins -= 20;
        document.getElementById('coin').innerText = coins;

        
        const currentTime = new Date().toLocaleTimeString();

        
        callHistoryDiv.innerHTML += `
        <div style="display:flex;justify-content:space-between;background:#d1d5db;padding:8px;border-radius:10px;margin-top:5px">
            <div>
               <h1><b>${serviceName}</b></h1>
               <p>${serviceNumber}</p>
            </div>
            <div>${currentTime}</div>
        </div>
        `;
    });
}


document.getElementById('clearHistory').addEventListener('click', function () {
    callHistoryDiv.innerHTML = "";
});




let copyCount = 0;
const copyButtons = document.querySelectorAll('.btn');
for(let btn of copyButtons){
    btn.addEventListener('click', function(){
        if(!btn.innerText.includes('Copy')){
            return;
        }
        const number = btn.closest('.card').querySelector('.number').innerText;
         navigator.clipboard.writeText(number);
         copyCount++;
         document.getElementById('copy-count').innerText = copyCount;
         alert(`Number ${number} copied! Total copies: ${copyCount}`)
    })
}

