

let timeBox = document.querySelector("#heading");
let dateBox = document.querySelector("#date");

setInterval(() => {
    let now = new Date();

    let hrs = now.getHours().toString().padStart(2, "0");
    let min = now.getMinutes().toString().padStart(2, "0");
    let sec = now.getSeconds().toString().padStart(2, "0");

    // Time display
    timeBox.textContent = `${hrs} : ${min} : ${sec}`;

    // Date display
    let day = now.getDate().toString().padStart(2, "0");
    let month = (now.getMonth() + 1).toString().padStart(2, "0");
    let year = now.getFullYear();

    dateBox.textContent = `${day}-${month}-${year}`;
}, 1000);
