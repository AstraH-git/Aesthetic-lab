(() => {
  const reveal = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) reveal.forEach((node) => node.classList.add("visible"));
  else {
    const observer = new IntersectionObserver((entries, active) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          active.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });
    reveal.forEach((node) => observer.observe(node));
  }

  const sidebar = document.querySelector("#sidebar");
  document.querySelector("#menuButton")?.addEventListener("click", () => sidebar?.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", () => sidebar?.classList.remove("open")));

  const button = document.querySelector("#copyButton");
  const toast = document.querySelector("#toast");
  button?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("npm install @astrah-git/aesthetic-ui");
      toast.textContent = "Install command copied";
    } catch {
      toast.textContent = "Clipboard unavailable — copy the command manually.";
    }
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  });
})();
