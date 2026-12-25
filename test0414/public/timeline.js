"use strict";
const timeline = document.getElementById("timeline");
document.addEventListener("DOMContentLoaded",()=>{
    fetch("http://localhost:3000/posts")
    .then(response => response.json())
    .then(contents => {
        Object.values(contents).forEach((content)=>{
            const newDiv = document.createElement("div");
            newDiv.className = "border border-radius";
            newDiv.textContent =content;
            timeline.appendChild(newDiv);
        });
    });
});
