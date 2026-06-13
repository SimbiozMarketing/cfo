const accordionGroups = document.querySelectorAll("[data-accordion]");

accordionGroups.forEach((group) => {
  const items = [...group.querySelectorAll(".accordion__item")];

  items.forEach((item) => {
    const trigger = item.querySelector(".accordion__trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      items.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        const otherTrigger = otherItem.querySelector(".accordion__trigger");
        otherTrigger?.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
});

const planField = document.querySelector("[data-plan-field]");
const planButtons = document.querySelectorAll("[data-plan]");

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (planField) {
      planField.value = button.dataset.plan || "Програма курсу";
    }
  });
});

const form = document.querySelector("[data-lead-form]");
const statusNode = document.querySelector("[data-form-status]");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const plan = String(formData.get("plan") || "Програма курсу").trim();

  if (statusNode) {
    statusNode.textContent = `${name}, дякуємо. Заявку на "${plan}" підготовлено до відправлення.`;
  }
});

const header = document.querySelector("[data-header]");

const updateHeaderShadow = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

updateHeaderShadow();
window.addEventListener("scroll", updateHeaderShadow, { passive: true });
