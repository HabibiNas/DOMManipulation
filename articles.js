// Small helper so I don’t keep typing document.getElementById
function byId(id) {
  return document.getElementById(id);
}

// Show/hide helper for flex containers
function setVisible(el, isVisible) {
  el.style.display = isVisible ? "flex" : "none";
}

// Show/hide helper for block elements
function setVisibleBlock(el, isVisible) {
  el.style.display = isVisible ? "block" : "none";
}

// Store everything here so it's easier to access later
const els = {
  filterForm: null,
  newForm: null,
  opinionCb: null,
  recipeCb: null,
  updateCb: null,
  title: null,
  text: null,
  opinionRadio: null,
  recipeRadio: null,
  lifeRadio: null,
  list: null,
};

document.addEventListener("DOMContentLoaded", () => {
  // Grab all the elements once the page loads
  els.filterForm = byId("filterContent");
  els.newForm = byId("newContent");
  els.opinionCb = byId("opinionCheckbox");
  els.recipeCb = byId("recipeCheckbox");
  els.updateCb = byId("updateCheckbox");

  els.title = byId("inputHeader");
  els.text = byId("inputArticle");
  els.opinionRadio = byId("opinionRadio");
  els.recipeRadio = byId("recipeRadio");
  els.lifeRadio = byId("lifeRadio");

  els.list = byId("articleList");

  // Hide both menus at the start
  setVisibleBlock(els.filterForm, false);
  setVisible(els.newForm, false);

  // Apply filter right away so everything matches checkbox state
  filterArticles();
});

// When user clicks "Filter Articles"
function showFilter() {
  const filterShown = els.filterForm.style.display !== "none" && els.filterForm.style.display !== "";
  const newShown = els.newForm.style.display !== "none" && els.newForm.style.display !== "";

  // If the Add form is open, close it
  if (newShown) setVisible(els.newForm, false);

  // Toggle filter menu on/off
  setVisibleBlock(els.filterForm, !filterShown);
}

// When user clicks "Add New Article"
function showAddNew() {
  const newShown = els.newForm.style.display !== "none" && els.newForm.style.display !== "";
  const filterShown = els.filterForm.style.display !== "none" && els.filterForm.style.display !== "";

  // If filter menu is open, close it
  if (filterShown) setVisibleBlock(els.filterForm, false);

  // Toggle the form on/off
  setVisible(els.newForm, !newShown);
}

// Runs every time a checkbox changes
function filterArticles() {
  const showOpinion = els.opinionCb.checked;
  const showRecipe = els.recipeCb.checked;
  const showUpdate = els.updateCb.checked;

  const articles = document.querySelectorAll("#articleList article");

  // Loop through all articles and decide if they should show or not
  articles.forEach((a) => {
    if (a.classList.contains("opinion")) {
      a.style.display = showOpinion ? "" : "none";
    } 
    else if (a.classList.contains("recipe")) {
      a.style.display = showRecipe ? "" : "none";
    } 
    else if (a.classList.contains("update")) {
      a.style.display = showUpdate ? "" : "none";
    }
  });
}

// Runs when user clicks "Add New Article"
function addNewArticle() {
  const title = els.title.value.trim();
  const text = els.text.value.trim();

  let typeClass = "";
  let markerText = "";

  // Figure out which radio button was selected
  if (els.opinionRadio.checked) {
    typeClass = "opinion";
    markerText = "Opinion";
  } else if (els.recipeRadio.checked) {
    typeClass = "recipe";
    markerText = "Recipe";
  } else if (els.lifeRadio.checked) {
    typeClass = "update";
    markerText = "Update";
  }

  // Basic checks so nothing empty gets added
  if (!title) {
    alert("Please enter a Title.");
    return;
  }

  if (!typeClass) {
    alert("Please choose an article Type.");
    return;
  }

  if (!text) {
    alert("Please enter the article Text.");
    return;
  }

  // Create the new article element
  const article = document.createElement("article");
  article.className = typeClass;

  const marker = document.createElement("span");
  marker.className = "marker";
  marker.textContent = markerText;

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const pText = document.createElement("p");
  pText.textContent = text;

  const pLink = document.createElement("p");
  const link = document.createElement("a");
  link.href = "moreDetails.html";
  link.textContent = "Read more...";
  pLink.appendChild(link);

  // Add everything into the article
  article.appendChild(marker);
  article.appendChild(h2);
  article.appendChild(pText);
  article.appendChild(pLink);

  // Finally add it to the page
  els.list.appendChild(article);

  // Clear form so it's ready for next entry
  els.title.value = "";
  els.text.value = "";
  els.opinionRadio.checked = false;
  els.recipeRadio.checked = false;
  els.lifeRadio.checked = false;

  // Re-run filter so it respects current checkbox settings
  filterArticles();
}
