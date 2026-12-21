
export function iniciarNavegacion() {
  const boton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  if (!boton || !menu) return;

  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");

    boton.setAttribute("aria-expanded", String(abierto));
    boton.textContent = abierto ? "✕ Cerrar" : "☰ Menú";
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.textContent = "☰ Menú";
    });
  });
}
