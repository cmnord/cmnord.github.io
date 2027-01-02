document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("pre.highlight").forEach((codeBlock) => {
    const lines = codeBlock.textContent.trimEnd().split("\n");

    if (lines.length < 2) return;

    const toggle = document.createElement("button");
    const icon = document.createElement("i");

    toggle.type = "button";
    toggle.className = "code-wrap-toggle";
    icon.setAttribute("aria-hidden", "true");
    toggle.append(icon);

    function setWrapping(wrapping) {
      toggle.setAttribute("aria-pressed", wrapping.toString());
      toggle.setAttribute(
        "aria-label",
        wrapping ? "Disable line wrapping" : "Enable line wrapping",
      );
      toggle.title = wrapping ? "Line wrapping on" : "Line wrapping off";
      icon.className = wrapping ? "fa-solid fa-arrow-turn-down" : "fa-solid fa-arrow-right-long";
    }

    setWrapping(true);
    toggle.addEventListener("click", () => {
      setWrapping(toggle.getAttribute("aria-pressed") !== "true");
    });
    codeBlock.before(toggle);
  });
});
