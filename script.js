const filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturaction: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 100,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale:{
    value: 0,
    min: 0,
    max: 20,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: "",
    min: 0,
    max: 100,
    unit: "%",
  },
};


const filterContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#Image-canvas");
const imageInput = document.querySelector("#image-input");
const Ctx = imageCanvas.getContext("2d");

let file = null;
let image = null;

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  ((input.type = "range"),
    (input.min = min),
    (input.max = max),
    (input.value = value),
    (input.id = name));

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (event) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}

Object.keys(filters).forEach((key) => {
  const filterElement = createFilterElement(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );

  filterContainer.appendChild(filterElement);
});

imageInput.addEventListener("change", (event) => {
  file = event.target.files[0];
  const imgPlaceholder = document.querySelector(".placeholder");
  imgPlaceholder.style.display = "none";

  img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;

    Ctx.drawImage(img, 0, 0);
  };
});

function applyFilters() {

  Ctx.clearRect( 0 , 0 , imageCanvas.width , imageCanvas.height)

  Ctx.filter = `
  brightness(${filters.brightness.value}${filters.brightness.unit})
  contrast(${filters.contrast.value}${filters.contrast.unit})
  saturate(${filters.saturaction.value}${filters.saturaction.unit})
  blur(${filters.blur.value}${filters.blur.unit})
  sepia(${filters.sepia.value}${filters.sepia.unit})
  invert(${filters.invert.value}${filters.invert.unit})
  hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
  opacity(${filters.opacity.value}${filters.opacity.unit}) 


  `;

  Ctx.drawImage(img, 0, 0);
}
