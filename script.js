const $ = (id) => document.getElementById(id);

// Live date & time in footer (all pages)
function updateTime() {
  $("datetime").textContent = new Date().toLocaleString();
}
updateTime();
setInterval(updateTime, 1000);

// Contact form validation
const form = $("contact-form");
if (form) {
  const rules = {
    name: (v) => v.length >= 2,
    email: (v) => /^\S+@\S+\.\S+$/.test(v),
    phone: (v) => /^\+?[0-9\s-]{10,15}$/.test(v),
    address: (v) => v.length >= 5,
    message: (v) => v.length >= 10,
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    for (const id in rules) {
      const input = $(id);
      const ok = rules[id](input.value.trim());
      input.classList.toggle("is-invalid", !ok);
      input.classList.toggle("is-valid", ok);
      if (!ok) valid = false;
    }
    if (valid) {
      $("form-success").classList.remove("d-none");
      form.reset();
      form.querySelectorAll(".is-valid").forEach((i) => i.classList.remove("is-valid"));
    } else {
      $("form-success").classList.add("d-none");
    }
  });
}
