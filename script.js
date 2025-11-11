const factText = document.getElementById("factText");
const button = document.getElementById("getFact");

button.addEventListener("click", async () => {
  factText.textContent = "Loading...";
  factText.style.opacity = 0;

  try {
    const res = await fetch("https://uselessfacts.jsph.pl/random.json?language=en");
    const data = await res.json();

    setTimeout(() => {
      factText.textContent = data.text;
      factText.classList.remove("fade");
      void factText.offsetWidth;
      factText.classList.add("fade");
    }, 200);
  } catch (error) {
    factText.textContent = "Oops! Could not load a fact 😅";
    console.error(error);
  }
});
