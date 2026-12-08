document.querySelectorAll(".bookmark").forEach((button)=>{
  button.addEventListener("click",()=>{
    const saved=button.getAttribute("aria-pressed")==="true";
    button.setAttribute("aria-pressed",String(!saved));
    button.setAttribute("aria-label",saved?"Save job":"Remove saved job");
  });
});
document.querySelectorAll(".apply-button").forEach((button)=>{
  button.addEventListener("click",()=>{
    if(button.classList.contains("applied")) return;
    button.classList.add("applied");
    button.querySelector("span:first-child").textContent="Applied";
    button.setAttribute("aria-label","Application submitted");
  });
});
