/* =====================================================================
   data.js  -  EVERYTHING THAT IS WRITTEN ON THE WEBSITE IS IN THIS FILE
   =====================================================================

   THE PARTS OF THIS FILE (from top to bottom)
     PART 1  CATEGORIES    the categories and their documents  <-- the part you will change the MOST
     PART 2  GOAL          the goal of the document (bottom of the page)
     PART 3  RESEARCHERS   names and professions (bottom of the page)
     PART 4  SITE          the title, intro and copyright (rarely changes)

   RULES THAT APPLY TO THE WHOLE FILE
     1. Keep the quotation marks " " around words. Use the plain keyboard
        quotes ("). Do NOT use curly quotes, which appear when text is
        copied from Word or a chat.
     2. Every line in a list ends with a comma. (A comma after the very
        last line of a list is also fine.)
     3. Keep the curly brackets { } and the square brackets [ ] where they are.
     4. After saving this file, refresh the page in the browser (press F5).
   If the page shows a yellow note after you edit, one of these rules was
   probably broken. Press F12, open the "Console" tab, and the red message
   tells you the line number of the mistake.

   ---------------------------------------------------------------------
   HOW THE "documents" FOLDER IS ORGANIZED   (one folder for each category)
   ---------------------------------------------------------------------
        documents/
          Category_1/        <- the files of the category named "Category 1"
            testing-pdf-1.pdf
            testing-excel-1.xlsx
            ...
          Category_2/        <- the files of the category named "Category 2"
          Category_3/        <- the files of the category named "Category 3"

     Each category block in PART 1 below points to its own folder, so what
     you see on the website matches what you see in the folders.
     TIP: give the folder and the category the same name, so they are easy to match.

   ---------------------------------------------------------------------
   HOW TO ADD A DOCUMENT   (you will do this often)
   ---------------------------------------------------------------------
     1. Copy the file (PDF or Excel) into the folder of its category.
        Example: documents/Category_1/my-new-document.pdf
     2. Find that category in PART 1 below.
     3. Copy ONE document line, paste it under the last document of that
        category, and change it. A document line looks like this:

          { name: "My New Document", file: "documents/Category_1/my-new-document.pdf" },

          name = the title that visitors see.
          file = "documents/" + the category's folder + "/" + the file's name.
                 It must be spelled EXACTLY like the real file and folder:
                 capital letters, spaces and the ending (.pdf, .xlsx or .xls)
                 all count. Spaces are fine.

        The label (PDF or EXCEL) and the numbers (01, 02, 03...) are added
        by the website automatically. You never type them.

        What visitors get for each kind of file:
          PDF file    ->  a View button (opens the PDF in a new tab) and a Download button
          Excel file  ->  a Download button only (a browser cannot show Excel files)

   ---------------------------------------------------------------------
   HOW TO ADD A NEW CATEGORY   (a new box)
   ---------------------------------------------------------------------
     1. Create a new folder inside "documents" for it, for example
        documents/Category_4, and put its files in that folder.
     2. Copy everything between the two dashed lines, and paste it in PART 1
        right after another category's closing  },  line. Then change the
        category name, the folder name and the documents.

          ---- copy from the next line ----
          {
            name: "New Category Name",
            documents: [
              { name: "Document Name", file: "documents/New_Folder_Name/file-name.pdf" }
            ]
          },
          ---- copy until the line above ----

   HOW TO REMOVE A DOCUMENT OR A CATEGORY
     Delete its line (or its whole block for a category). Delete the file
     (or the folder) as well if you no longer need it.
   ===================================================================== */


/* =====================================================================
   PART 1  -  THE CATEGORIES AND THEIR DOCUMENTS    *** CHANGES OFTEN ***
   Each category is one box on the website, numbered automatically
   (01, 02, 03...) in the order written here. To change the order, move a
   whole block up or down. (The documents inside a category are shown in
   the order written too.)
   ===================================================================== */
var CATEGORIES = [

  // ---------------------- CATEGORY 1  (files are in documents/Category_1) ----------------------
  {
    name: "Category 1",                      // <-- the category name visitors see
    documents: [
      // One line per document. Copy a line and paste it below to add another.
      { name: "Testing PDF 1",   file: "documents/Category_1/testing-pdf-1.pdf" },
      { name: "Testing Excel 1", file: "documents/Category_1/testing-excel-1.xlsx" },
      { name: "Testing PDF 2",   file: "documents/Category_1/testing-pdf-2.pdf" },
      { name: "Testing Excel 2", file: "documents/Category_1/testing-excel-2.xlsx" }
    ]
  },

  // ---------------------- CATEGORY 2  (files are in documents/Category_2) ----------------------
  {
    name: "Category 2",
    documents: [
      { name: "Testing PDF 3",   file: "documents/Category_2/testing-pdf-3.pdf" },
      { name: "Testing Excel 3", file: "documents/Category_2/testing-excel-3.xlsx" },
      { name: "Testing PDF 4",   file: "documents/Category_2/testing-pdf-4.pdf" },
      { name: "Testing Excel 4", file: "documents/Category_2/testing-excel-4.xlsx" }
    ]
  },

  // ---------------------- CATEGORY 3  (files are in documents/Category_3) ----------------------
  {
    name: "Category 3",
    documents: [
      { name: "Testing PDF 5",   file: "documents/Category_3/testing-pdf-5.pdf" },
      { name: "Testing Excel 5", file: "documents/Category_3/testing-excel-5.xlsx" },
      { name: "Testing PDF 6",   file: "documents/Category_3/testing-pdf-6.pdf" },
      { name: "Testing Excel 6", file: "documents/Category_3/testing-excel-6.xlsx" }
    ]
  }

  // To add a CATEGORY 4, paste the new category block here (see the instructions at the top).
  // Put a comma after the closing "}" of CATEGORY 3 first.
];


/* =====================================================================
   PART 2  -  THE GOAL OF THE DOCUMENT    *** CHANGES SOMETIMES ***
   Shown in the dark green section at the bottom of the page.
   Change only the words between the quotation marks.
   ===================================================================== */
var GOAL = {
  heading: "Goal of the Testing Website",     // <-- the heading
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."   // <-- the paragraph
};


/* =====================================================================
   PART 3  -  THE RESEARCHERS    *** CHANGES SOMETIMES ***
   One line per researcher, shown at the bottom of the page.
   To add one: copy a line, paste it below, change the name and job.

     name  = full name
     job   = profession or title
     photo = (optional) the path of a picture inside the "images" folder,
             for example "images/researcher-one.jpg". Leave it as "" to
             show the person's initials in a circle instead.
   ===================================================================== */
var RESEARCHERS = [
  { name: "Researcher One",   job: "Profession One",   photo: "" },
  { name: "Researcher Two",   job: "Profession Two",   photo: "" },
  { name: "Researcher Three", job: "Profession Three", photo: "" }
];


/* =====================================================================
   PART 4  -  THE TITLE, INTRO AND COPYRIGHT    *** RARELY CHANGES ***
   ===================================================================== */
var SITE = {
  label: "Lorem Ipsum Library",          // small gold line above the title
  title: "Testing Website",              // the big title
  subtitle: "Lorem ipsum dolor sit amet",
  intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Open a PDF to read it in a new tab, or download any file to keep.",
  copyright: "© 2026 Testing Website"    // the last line at the very bottom
};
