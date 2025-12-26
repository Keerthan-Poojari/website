function sendMessage() {
  const input = document.getElementById("messageInput");
  const chatArea = document.getElementById("chatArea");

  if (input.value.trim() === "") return;

  const msg = document.createElement("div");
  msg.classList.add("message", "sent");
  msg.textContent = input.value;

  chatArea.appendChild(msg);
  chatArea.scrollTop = chatArea.scrollHeight;

  input.value = "";

  setTimeout(() => {
    const reply = document.createElement("div");
    reply.classList.add("message", "received");
    reply.textContent = "Nice message 👍";
    chatArea.appendChild(reply);
    chatArea.scrollTop = chatArea.scrollHeight;
  }, 800);
}

function handleEnter(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
}
const profilePic = document.getElementById("profilePic");
const uploadPic = document.getElementById("uploadPic");

// Open file selector on avatar click
profilePic.addEventListener("click", () => {
  uploadPic.click();
});

// Preview selected image
uploadPic.addEventListener("change", () => {
  const file = uploadPic.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      profilePic.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
});
