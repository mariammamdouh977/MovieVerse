emailjs.init("yqadlBFUIu8B_3zV1");

function sendMail() {
  let parms = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  emailjs.send("service_bo1f5jx", "template_gf86rui", parms).then(
    () => {
      alert("Message sent successfully");
    },
    () => {
      alert("Failed to send message");
    }
  );
}

let btn = document.getElementById("send");
btn.addEventListener("click", function (e) {
  e.preventDefault();
  sendMail();
});
