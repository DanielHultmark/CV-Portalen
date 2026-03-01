const footer = document.getElementById("secret-footer");

footer.addEventListener("click", function() {
  document.body.classList.toggle("secret-background");
});

let typedKeys = "";

document.addEventListener("keydown", function(event) {
  typedKeys += event.key;

  // Begränsa längden så den inte blir oändlig
  if (typedKeys.length > 4) {
    typedKeys = typedKeys.slice(-4);
  }

  if (typedKeys === "1337") {
    document.getElementById("easter-modal").style.display = "block";
  }
});

document.getElementById("close-modal").addEventListener("click", function() {
  document.getElementById("easter-modal").style.display = "none";
});


