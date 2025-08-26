const text = document.querySelector("p");
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
  if(btn.textContent == "Read More"){
    btn.textContent = "Show less";
    text.style.height = "max-content";
  }else{
    btn.textContent = "Read More";
    text.style.height = "100px";
  }
})