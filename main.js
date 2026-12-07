/* =====================================================================
   main.js  -  THE "BUILDER" OF THE PAGE

   It reads everything from data.js and creates the category boxes, the
   search, the file type buttons and the bottom of the page.

   YOU DO NOT NEED TO EDIT THIS FILE to add documents, change words or
   change colors. (Documents and words: data.js.  Colors: style.css.)

   THE CATEGORY BOXES
     Each category heading is a HIDE / SHOW button. Pressing it folds the
     documents of that category away (handy on a phone), and pressing it again
     brings them back. Whenever the visitor types in the search box or picks
     All files / PDF / Excel, every category opens again so the results are
     never hidden.

   THE SEARCH BAR
     The search box and the All files / PDF / Excel buttons stay at the top of
     the screen while the visitor scrolls (this is done in style.css).

   THE BUTTONS ON EACH DOCUMENT
     VIEW      (PDF files only) opens the document in a NEW tab, so the
               library stays open in the first tab. Excel files cannot be
               shown by a browser, so they only have a Download button.
     DOWNLOAD  opens a "Save As" window so the visitor chooses where to
               save the file. This works in Chrome and Edge when the
               website is online. When the page is opened straight from a
               folder on a computer, or in other browsers, the file
               downloads normally instead.
   ===================================================================== */

function showPage() {
  var $ = function (id) { return document.getElementById(id); };

  // Shows the yellow note at the top of the page
  function showProblem(html) {
    var box = $("problem-message");
    box.innerHTML = html;
    box.hidden = false;
  }

  // ===================================================================
  // STEP 1: make sure data.js was read properly
  // ===================================================================
  var missing = [];
  if (typeof SITE === "undefined") missing.push("SITE");
  if (typeof CATEGORIES === "undefined") missing.push("CATEGORIES");
  if (typeof GOAL === "undefined") missing.push("GOAL");
  if (typeof RESEARCHERS === "undefined") missing.push("RESEARCHERS");

  if (missing.length === 4) {
    showProblem("data.js could not be read. It probably has a typing mistake " +
      "(a missing comma, quotation mark or bracket). Press F12, open the Console tab, " +
      "and the red message shows the line number.");
    return;
  }
  if (missing.length) {
    showProblem("data.js is missing these parts: <strong>" + missing.join(", ") + "</strong>. " +
      "Put them back (see the headings PART 1 to PART 4 in data.js).");
    return;
  }
  if (!Array.isArray(CATEGORIES) || !Array.isArray(RESEARCHERS)) {
    showProblem("In data.js, CATEGORIES and RESEARCHERS must be lists written between [ and ].");
    return;
  }

  // ===================================================================
  // STEP 2: small helper tools
  // ===================================================================
  // Makes text safe to place on the page
  function esc(text) {
    return String(text).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // 1 becomes "01", 12 stays "12"
  function pad(number) { return (number < 10 ? "0" : "") + number; }

  // Finds out the kind of file from its ending: pdf, excel or other
  function typeOf(file) {
    var ending = file.slice(file.lastIndexOf(".")).toLowerCase();
    if (ending === ".pdf") return "pdf";
    if (ending === ".xlsx" || ending === ".xls") return "excel";
    return "other";
  }
  function labelOf(type) { return type === "pdf" ? "PDF" : type === "excel" ? "EXCEL" : "FILE"; }

  // Turns "documents/My Report #1.pdf" into a safe web address
  // (spaces and symbols such as # or % would otherwise break the link)
  function webPath(file) {
    return file.replace(/\\/g, "/").split("/").map(encodeURIComponent).join("/");
  }
  // "documents/my-report.pdf" -> "my-report.pdf"
  function fileNameOf(file) { return file.replace(/\\/g, "/").split("/").pop(); }

  // "Juan Dela Cruz" -> "JC"
  function initials(name) {
    var words = name.trim().split(/\s+/);
    var first = words[0].charAt(0);
    var last = words.length > 1 ? words[words.length - 1].charAt(0) : "";
    return (first + last).toUpperCase();
  }

  // ===================================================================
  // STEP 3: check what was written in data.js
  // A category or document with something missing is skipped, and the
  // yellow note at the top of the page says which one. The rest still shows.
  // ===================================================================
  var problems = [];
  var categories = [];

  CATEGORIES.forEach(function (category, c) {
    if (!category || typeof category.name !== "string" || !category.name.trim()) {
      problems.push("Category " + (c + 1) + " has no name, so it was skipped.");
      return;
    }
    if (!Array.isArray(category.documents)) {
      problems.push('Category "' + category.name + '" has no documents list, so it was skipped.');
      return;
    }
    var documents = [];
    category.documents.forEach(function (doc, d) {
      var valid = doc && typeof doc.name === "string" && doc.name.trim() &&
                  typeof doc.file === "string" && doc.file.trim();
      if (!valid) {
        problems.push('Category "' + category.name + '", document ' + (d + 1) +
          ": it needs both a name and a file, so it was skipped.");
        return;
      }
      documents.push({ name: doc.name.trim(), file: doc.file.trim(), type: typeOf(doc.file) });
    });
    categories.push({ name: category.name.trim(), documents: documents });
  });

  if (problems.length) {
    showProblem("<strong>Some entries in data.js were skipped:</strong><ul>" +
      problems.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>");
  }

  // ===================================================================
  // STEP 4: the top of the page
  // ===================================================================
  $("site-label").textContent = SITE.label || "";
  $("site-title").textContent = SITE.title || "";
  $("site-subtitle").textContent = SITE.subtitle || "";
  $("site-intro").textContent = SITE.intro || "";
  if (SITE.title) document.title = SITE.title + (SITE.subtitle ? " " + SITE.subtitle : "");

  // The row of books is only decoration (colors and sizes are set in style.css)
  var shelf = $("bookshelf");
  for (var b = 0; b < 90; b++) shelf.appendChild(document.createElement("span"));

  // ===================================================================
  // STEP 5: the category boxes, with the search and file type buttons
  // ===================================================================
  var filters = { text: "", type: "all" };   // what the visitor typed / picked
  var hiddenCategories = {};                 // which categories are folded away: { 0: true } means the first one

  function matchesFilters(doc) {
    if (filters.type !== "all" && doc.type !== filters.type) return false;
    var text = filters.text.trim().toLowerCase();
    return !text || doc.name.toLowerCase().indexOf(text) > -1;
  }

  function documentHtml(doc, index) {
    var buttons = "";
    if (doc.type === "pdf") {
      // VIEW: opens the document in a new tab
      buttons += '<a class="view-button" href="' + esc(webPath(doc.file)) + '" target="_blank" rel="noopener">View</a>';
    }
    // DOWNLOAD: the visitor chooses where to save (see saveWithChoice below)
    buttons += '<a class="download-button" href="' + esc(webPath(doc.file)) + '" download="' + esc(fileNameOf(doc.file)) + '">Download</a>';

    return '<li class="document-row">' +
      '<span class="document-number">' + pad(index + 1) + '</span>' +
      '<div class="document-body">' +
        '<div class="document-title">' + esc(doc.name) + '</div>' +
        '<span class="file-type">' + labelOf(doc.type) + '</span>' +
        '<div class="buttons">' + buttons + '</div>' +
      '</div></li>';
  }

  function drawCategories() {
    var shown = 0;

    var html = categories.map(function (category, position) {
      var rows = "";
      var visible = 0;
      category.documents.forEach(function (doc, index) {
        if (!matchesFilters(doc)) return;
        visible++;
        rows += documentHtml(doc, index);
      });
      shown += visible;

      var total = category.documents.length;
      var emptyText = total === 0 ? "No documents in this category yet." : "No documents match your search.";

      // This category is folded away if the visitor pressed its Hide button
      var folded = !!hiddenCategories[position];

      return '<section class="category-box' + (folded ? ' is-hidden' : '') + '">' +
        // The heading is a button: pressing it hides or shows the documents (see toggleCategory below)
        '<h2 class="category-heading"><button type="button" class="category-toggle" data-index="' + position + '"' +
          ' aria-expanded="' + (folded ? 'false' : 'true') + '" aria-controls="category-list-' + position + '">' +
          '<span class="category-number">' + pad(position + 1) + '</span>' +
          '<span class="category-title"><span class="category-name">' + esc(category.name) + '</span>' +
          '<span class="category-count">' + total + (total === 1 ? " document" : " documents") + '</span></span>' +
          '<span class="toggle-label">' + (folded ? 'Show' : 'Hide') + '</span><span class="chevron" aria-hidden="true"></span>' +
        '</button></h2>' +
        '<ul class="document-list" id="category-list-' + position + '"' + (folded ? ' hidden' : '') + '>' +
          (visible ? rows : '<li class="empty-text">' + emptyText + '</li>') + '</ul>' +
      '</section>';
    }).join("");

    $("categories").innerHTML = categories.length ? html : '<p class="no-categories">No documents have been added yet.</p>';
    $("count-text").textContent = "Showing " + shown + (shown === 1 ? " document" : " documents") +
      " in " + categories.length + (categories.length === 1 ? " category" : " categories");
  }

  // The HIDE / SHOW button of a category: folds its documents away, or brings them back
  function toggleCategory(button) {
    var index = button.getAttribute("data-index");
    var nowHidden = !hiddenCategories[index];
    hiddenCategories[index] = nowHidden;

    var box = button.closest(".category-box");
    box.classList.toggle("is-hidden", nowHidden);
    box.querySelector(".document-list").hidden = nowHidden;
    button.setAttribute("aria-expanded", nowHidden ? "false" : "true");
    button.querySelector(".toggle-label").textContent = nowHidden ? "Show" : "Hide";
  }

  // ===================================================================
  // STEP 6: the bottom of the page (goal, researchers, copyright)
  // ===================================================================
  function drawBottom() {
    var html = "";

    if (GOAL && (GOAL.heading || GOAL.text)) {
      html += '<div class="goal"><h3>' + esc(GOAL.heading || "") + '</h3><p>' + esc(GOAL.text || "") + '</p></div>';
    }

    var people = RESEARCHERS.filter(function (p) { return p && typeof p.name === "string" && p.name.trim(); });
    if (people.length) {
      html += '<h3>Researchers</h3><ul class="people">' + people.map(function (person) {
        var picture = person.photo
          ? '<img src="' + esc(webPath(person.photo)) + '" alt="' + esc(person.name) + '">'
          : esc(initials(person.name));
        return '<li class="person"><div class="photo">' + picture + '</div>' +
          '<div><div class="person-name">' + esc(person.name) + '</div>' +
          '<div class="person-job">' + esc(person.job || "") + '</div></div></li>';
      }).join("") + '</ul>';
    }

    html += '<p class="copyright">' + esc(SITE.copyright || "") + '</p>';
    $("bottom-content").innerHTML = html;
  }

  // ===================================================================
  // STEP 7: the DOWNLOAD button ("Save As" window)
  // ===================================================================
  // The normal download, used when the "Save As" window is not possible
  function plainDownload(path, name) {
    var link = document.createElement("a");
    link.href = path;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function saveWithChoice(event, link) {
    // Not possible in this browser, or the page is opened straight from a
    // folder? Do nothing here. The link then downloads normally by itself.
    if (!window.showSaveFilePicker || location.protocol === "file:") return;

    event.preventDefault();
    var path = link.getAttribute("href");
    var name = link.getAttribute("download");

    fetch(path)
      .then(function (reply) {
        if (!reply.ok) throw new Error("File not found");
        return reply.blob();
      })
      .then(function (data) {
        // This line opens the "Save As" window
        return window.showSaveFilePicker({ suggestedName: name }).then(function (place) {
          return place.createWritable().then(function (writer) {
            return writer.write(data).then(function () { return writer.close(); });
          });
        });
      })
      .catch(function (problem) {
        if (problem && problem.name === "AbortError") return;   // the visitor pressed Cancel
        plainDownload(path, name);                              // something failed: download normally
      });
  }

  // ===================================================================
  // STEP 8: react to clicks and typing, then draw the page
  // ===================================================================
  $("categories").addEventListener("click", function (event) {
    var toggle = event.target.closest(".category-toggle");
    if (toggle) { toggleCategory(toggle); return; }
    var download = event.target.closest("a.download-button");
    if (download) saveWithChoice(event, download);
  });

  // The file type buttons: All files / PDF / Excel
  $("type-chips").addEventListener("click", function (event) {
    var chip = event.target.closest("button[data-type]");
    if (!chip) return;
    filters.type = chip.getAttribute("data-type");
    hiddenCategories = {};   // open every category again so the results are visible
    Array.prototype.forEach.call($("type-chips").querySelectorAll(".chip"), function (c) {
      var selected = c === chip;
      c.classList.toggle("active", selected);
      c.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    drawCategories();
  });

  // The search box
  $("search-box").addEventListener("input", function () {
    filters.text = $("search-box").value;
    hiddenCategories = {};   // open every category again so the results are visible
    drawCategories();
  });

  drawBottom();
  drawCategories();
}

// Start. If anything unexpected goes wrong, show a note instead of a blank page.
try {
  showPage();
} catch (error) {
  console.error(error);
  var problemBox = document.getElementById("problem-message");
  problemBox.textContent = "Something went wrong while building the page (" + error.message + "). " +
    "Press F12 and open the Console tab for details.";
  problemBox.hidden = false;
}
