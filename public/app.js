// const username =
//   localStorage.getItem("username");

// if(!username){
//   window.location.href =
//     "/login.html";
// }




// const button = document.querySelector("#short");
// button.addEventListener("click", shortenUrl);

// async function shortenUrl() {

//   const longUrl =
//     document.querySelector("#longUrl").value;

//   const email =
//     localStorage.getItem("email");

//   const response = await fetch(
//     "http://localhost:1234/shorten",
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         longUrl,
//         email
//       }),
//     }
//   );

//   const data = await response.json();

//   const short =
//     document.querySelector("#shortUrl");

//   short.innerText = data.shortUrl;
//   short.href = data.shortUrl;

//   showCopyButton();

//  
//   await loadUserUrls();
// }



// const copyBtn = document.getElementById("copyBtn");
// const shortUrlElement = document.getElementById("shortUrl");

// // Jab short URL generate ho jaye
// function showCopyButton() {
//   copyBtn.style.display = "inline-block";
// }

// // Copy button click
// copyBtn.addEventListener("click", () => {

//   const shortUrl = shortUrlElement.href;

//   if (!shortUrl) {
//     alert("No URL to copy");
//     return;
//   }

//   navigator.clipboard.writeText(shortUrl);

//   copyBtn.textContent = " Copied!";

//   setTimeout(() => {
//     copyBtn.textContent = " Copy URL";
//   }, 2000);
// });


// async function loadUserUrls() {

//   const email = localStorage.getItem("email");

//   const response =
//     await fetch(`http://localhost:1234/myurls/${email}`);

//   const urls = await response.json();

//   document.getElementById("urlCount").innerText =
//     urls.length;

//   const container =
//     document.getElementById("userUrls");

//   container.innerHTML = "";

//   urls.forEach(url => {

//     container.innerHTML += `
//       <div class="url-card">
//         <a
//           href="http://localhost:1234/url/${url.shortCode}"
//           target="_blank"
//         >
//           ${url.shortCode}
//         </a>

//       </div>
//     `;
//   });
// }

// loadUserUrls();

const username = localStorage.getItem("username");

if (!username) {
  window.location.href = "/login.html";
}

const button = document.querySelector("#short");
button.addEventListener("click", shortenUrl);

async function shortenUrl() {
  const longUrl = document.querySelector("#longUrl").value;

  const email = localStorage.getItem("email");

  const response = await fetch("/shorten", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      longUrl,
      email,
    }),
  });

  const data = await response.json();

  const short = document.querySelector("#shortUrl");

  short.innerText = data.shortUrl;
  short.href = data.shortUrl;

  showCopyButton();

  await loadUserUrls();
}

const copyBtn = document.getElementById("copyBtn");
const shortUrlElement = document.getElementById("shortUrl");

function showCopyButton() {
  copyBtn.style.display = "inline-block";
}

copyBtn.addEventListener("click", () => {
  const shortUrl = shortUrlElement.href;

  if (!shortUrl) {
    alert("No URL to copy");
    return;
  }

  navigator.clipboard.writeText(shortUrl);

  copyBtn.textContent = "Copied!";

  setTimeout(() => {
    copyBtn.textContent = "Copy URL";
  }, 2000);
});

async function loadUserUrls() {
  const email = localStorage.getItem("email");

  const response = await fetch(`/myurls/${email}`);

  const urls = await response.json();

  document.getElementById("urlCount").innerText =
    urls.length;

  const container =
    document.getElementById("userUrls");

  container.innerHTML = "";

  urls.forEach((url) => {
    container.innerHTML += `
      <div class="url-card">
        <a
          href="/url/${url.shortCode}"
          target="_blank"
        >
          ${url.shortCode}
        </a>
      </div>
    `;
  });
}

loadUserUrls();
