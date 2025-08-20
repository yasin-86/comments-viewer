const container = document.querySelector(".container");

async function getData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/comments"
    );
    const Data = await response.json();
    setTimeout(() => {
      show(Data, container);
    }, 5000);
    console.log(Data);
  } catch (error) {
    console.error("wrong", error.message);
  }
}
getData();

function show(comments, container) {
  container.innerHTML = "";

  comments.forEach((comment) => {
    const box = document.createElement("div");

    box.classList.add("box");

    box.innerHTML = `<h2>${comment.name}</h2>
        <p>${comment.body}</p>
        <span>${comment.email}</span>
        `;

    container.appendChild(box);
    if (document.querySelector(".loader")) {
      document.querySelector(".loader").remove();
    }
  });
}
