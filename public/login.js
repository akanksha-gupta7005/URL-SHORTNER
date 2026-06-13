document.getElementById("loginBtn").addEventListener("click", async () => {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  const response = await fetch("/login", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (data.username) {

    localStorage.setItem(
      "username",
      data.username
    );

    localStorage.setItem(
      "email",
      email
    );

    window.location.href =
      "/index.html";

  } else {

    alert(data.message);
  }
});



const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.background = "#38bdf8";
glow.style.filter = "blur(120px)";
glow.style.opacity = "0.25";
glow.style.pointerEvents = "none";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX - 125 + "px";
  glow.style.top = e.clientY - 125 + "px";
});
