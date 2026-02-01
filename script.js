function yesClicked(){
    document.body.innerHTML =`
    <div style="text-align:center; color:white;"
    <h1>First time was so nice, I had to do it twice!!!</h1>
    <p>Happy Valentine's Day</p>
    </div>
    `;
}
function moveNo(){
    const noBtn = document.getElementById("noBtn");
    const x = Math.random() *200 - 100;
    const y = Math.random() *200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}