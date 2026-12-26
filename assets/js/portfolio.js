(() => {
  const theme = document.querySelector("#theme");
  const root = document.documentElement;
  function setTheme(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    theme.setAttribute("aria-pressed", String(dark));
  }
  let preferred;
  try {
    preferred = localStorage.getItem("theme");
  } catch {
    // File previews and restricted browsing can disable storage.
  }
  setTheme(
    ["light", "dark"].includes(preferred)
      ? preferred === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches,
  );
  theme.hidden = false;
  theme.addEventListener("click", () => {
    setTheme(root.dataset.theme !== "dark");
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // The toggle still works for this page.
    }
  });

  // The examples use the original figures. Keep a useful static view without JS.
  function enableStages(selector, captions, select) {
    const figure = document.querySelector(selector);
    const controls = figure.querySelector(".stages");
    const buttons = controls.querySelectorAll("button");
    controls.hidden = false;
    buttons.forEach((button, i) => {
      button.addEventListener("click", () => {
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
        figure.querySelector("figcaption").textContent = captions[i];
        select(figure, i, button.textContent);
      });
    });
  }

  enableStages(
    "#geonli figure",
    [
      "Look at the shadows under the wings and the vehicle in the lower right.",
      "SAM marks the same plane several times and mistakes a vehicle for a plane.",
      "Suppressing overlapping boxes removes duplicates. The vehicle still slips through.",
      "CLIP filters out the vehicle. The language model can now choose among the remaining boxes.",
    ],
    (figure, index, stage) => {
      // Each panel of the report spans 256 pixels. The viewport shows 252.
      const image = figure.querySelector("img");
      image.style.left = (-(2 + 256 * index) / 252) * 100 + "%";
      image.alt = stage + " stage of aircraft detection on a satellite image.";
    },
  );

  enableStages(
    "#wavshadow figure",
    [
      "Follow the tile joints through the shadow. The white mask marks the area to restore.",
      "The shadow crosses a painted line. The restored image keeps the line intact.",
      "The grass has a fine texture that should survive the change in lighting.",
      "The shadow falls across a yellow stripe. Compare its edges before and after restoration.",
    ],
    (figure, index, scene) => {
      // The published grid has a header and five rows. Show three columns of one row.
      const top = [293, 453, 611, 770][index];
      figure.style.setProperty("--row", (-top / 155) * 100 + "%");
      figure.querySelectorAll("img").forEach((image) => {
        image.alt =
          image.closest(".photo").nextElementSibling.textContent +
          " from the DESOBA " +
          scene.toLowerCase() +
          " example";
      });
    },
  );

  const slider = document.querySelector("#epoch");
  const output = document.querySelector("output[for=epoch]");
  const image = document.querySelector("#epoch-image");
  const play = document.querySelector("#play");
  let timer;
  let restart = true;
  function showEpoch(epoch) {
    // Each 195px sample begins 217px after the last one in the figure.
    image.style.left = (-(17 + 217 * epoch) / 195) * 100 + "%";
    image.alt =
      "Epoch " +
      epoch +
      (epoch < 8 ? ", a white car on a winding road." : ", the winding road without a car.");
    output.value = "Epoch " + epoch + " / " + slider.max;
    slider.value = epoch;
    slider.setAttribute("aria-valuetext", "Epoch " + epoch + " of " + slider.max);
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = "Play";
  }
  slider.addEventListener("input", () => {
    pause();
    restart = false;
    showEpoch(slider.valueAsNumber);
  });
  play.addEventListener("click", () => {
    if (timer) return pause();
    if (restart || slider.value === slider.max) showEpoch(0);
    restart = false;
    play.textContent = "Pause";
    timer = setInterval(() => {
      showEpoch(slider.valueAsNumber + 1);
      if (slider.value === slider.max) {
        pause();
        play.textContent = "Replay";
      }
    }, 620);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && timer) pause();
  });
  slider.parentElement.hidden = false;
})();
