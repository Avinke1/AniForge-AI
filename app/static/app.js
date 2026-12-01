const form = document.querySelector("#scene-form");
const promptInput = document.querySelector("#prompt");
const count = document.querySelector("#char-count");
const result = document.querySelector("#result");
const submitButton = document.querySelector("#submit-button");

promptInput.addEventListener("input", () => {
  count.textContent = `${promptInput.value.length} / 2000`;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.hidden = true;
  result.classList.remove("error");
  submitButton.disabled = true;

  const request = {
    prompt: promptInput.value.trim(),
    style: document.querySelector("#style").value,
    duration_seconds: Number(document.querySelector("#duration").value),
  };

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    const data = await response.json();

    if (!response.ok) {
      const detail = Array.isArray(data.detail)
        ? data.detail.map((item) => item.msg).join(", ")
        : data.detail || "Please check the scene description and try again.";
      throw new Error(detail);
    }

    result.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = "Request received — demo mode";
    const message = document.createElement("span");
    message.textContent = `${data.message} Selected: ${data.request.style}, ${data.request.duration_seconds} seconds.`;
    result.append(title, message);
    result.hidden = false;
  } catch (error) {
    result.textContent = `Could not send the request: ${error.message}`;
    result.classList.add("error");
    result.hidden = false;
  } finally {
    submitButton.disabled = false;
  }
});
