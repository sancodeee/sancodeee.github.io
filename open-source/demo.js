"use strict";

const worktrees = document.querySelector(".worktrees");
const undo = document.querySelector("#undo-worktree");
let lastChange;

worktrees.addEventListener("click", event => {
  const button = event.target.closest("button[aria-pressed]");
  if (!button) return;
  const previous = button.getAttribute("aria-pressed");
  button.setAttribute("aria-pressed", String(previous !== "true"));
  lastChange = { button, previous };
  undo.disabled = false;
});

undo.addEventListener("click", () => {
  if (!lastChange) return;
  lastChange.button.setAttribute("aria-pressed", lastChange.previous);
  lastChange.button.focus();
  lastChange = null;
  undo.disabled = true;
});
