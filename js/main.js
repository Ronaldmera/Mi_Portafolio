// Menú móvil
const burger = document.getElementById("burger"),
  mobile = document.getElementById("mobile");
burger.addEventListener("click", () => {
  const open = mobile.classList.toggle("hidden") === false;
  burger.setAttribute("aria-expanded", String(open));
});
mobile.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobile.classList.add("hidden");
    burger.setAttribute("aria-expanded", "false");
  }),
);

// Enlace activo según la sección visible
const links = [...document.querySelectorAll("#menu .nav-link")];
links.forEach((l) => l.setAttribute("aria-current", "false"));
const setCurrent = (id) =>
  links.forEach((l) =>
    l.setAttribute("aria-current", String(l.getAttribute("href") === "#" + id)),
  );
const obs2 = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("main section").forEach((s) => obs2.observe(s));

// control del formulario de contacto
document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("fRsn8VlPtn4W0QDIu");
  let loader = document.querySelector(".loader");

  document
    .getElementById("contact-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      loader.classList.remove("hidden"); // Mostrar loader
      loader.classList.add("flex");

      let inputName = document.getElementById("name");
      let inputEmail = document.getElementById("email");
      let inputMsg = document.getElementById("msg");
      let params = {
        to_name: "Ronald",
        from_name: inputName.value,
        from_email: inputEmail.value,
        comment: inputMsg.value,
      };

      emailjs
        .send("service_wf0k9lp", "template_q6img3o", params)

        .then((response) => {
          alert("Mensaje enviado correctamente");
        })
        .catch((error) => {
          alert("Hubo un error al enviar el mensaje");
        })
        .finally(() => {
          // Ocultar loader después de la respuesta
          loader.classList.add("hidden");
          loader.classList.remove("flex");

          //limpiamos los campos del formulario
          inputName.value = "";
          inputEmail.value = "";
          inputMsg.value = "";
        });
    });
});

//fecha dinamica en el Footer
const dateContainer = document.getElementById("dateFooter");
let today = new Date();
dateContainer.textContent = today.getFullYear();

//control del ckeckbox del formulario de contacto
const privacy = document.getElementById("privacy");
const btnSend = document.getElementById("btn-send");

privacy.addEventListener("change", () => {
  btnSend.disabled = !privacy.checked;
});
