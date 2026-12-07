
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("introduction-form");
    const main = document.getElementById("main-content");
    const coursesContainer = document.getElementById("courses-container");
    const addCourseButton = document.getElementById("add-course");
    const clearButton = document.getElementById("clear-form");
    const pictureInput = document.getElementById("picture");
    const imagePreview = document.getElementById("image-preview");

    const generateHTMLButton = document.getElementById("generate-html");
    const generateJSONButton = document.getElementById("generate-json");
    const generateXMLButton = document.getElementById("generate-xml");
    const outputContainer = document.getElementById("output-container");

    const originalCoursesHTML = coursesContainer.innerHTML;
    const defaultImage = "images/bunny.png";
    const defaultImageAlt =
        "White bunny mascot with bows on its ears";

    let uploadedImage = "";

    // Escapes special HTML characters before inserting user input.
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const characters = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return characters[character];
        });
    }

    // Escapes special XML characters.
    function escapeXML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            const characters = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&apos;"
            };

            return characters[character];
        });
    }

    // Allows only HTTP and HTTPS links.
    function safeURL(value) {
        try {
            const url = new URL(value);

            if (
                url.protocol === "http:" ||
                url.protocol === "https:"
            ) {
                return escapeHTML(url.href);
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    // Gets the current value of a form field.
    function getValue(id) {
        const field = document.getElementById(id);
        return field ? field.value.trim() : "";
    }

    // Formats the acknowledgment date for the introduction page.
    function formatDate(dateValue) {
        if (!dateValue) {
            return "";
        }

        const parts = dateValue.split("-");
        return `${Number(parts[1])}/${Number(parts[2])}/${parts[0]}`;
    }

    // Makes sure every course has a Remove Course button.
    function ensureRemoveButtons() {
        const entries =
            coursesContainer.querySelectorAll(".course-entry");

        entries.forEach(function (entry) {
            if (!entry.querySelector(".remove-course")) {
                const removeButton = document.createElement("button");

                removeButton.type = "button";
                removeButton.className = "remove-course";
                removeButton.textContent = "Remove Course";

                entry.appendChild(removeButton);
            }
        });
    }

    // Updates course headings after adding or removing courses.
    function updateCourseNumbers() {
        const entries =
            coursesContainer.querySelectorAll(".course-entry");

        entries.forEach(function (entry, index) {
            const heading = entry.querySelector("h4");

            if (heading) {
                heading.textContent = `Course ${index + 1}`;
            }
        });
    }

    // Adds another course entry to the form.
    function addCourse() {
        const courseNumber =
            coursesContainer.querySelectorAll(".course-entry").length + 1;

        const courseEntry = document.createElement("div");
        courseEntry.className = "course-entry";

        courseEntry.innerHTML = `
            <h4>Course ${courseNumber}</h4>

            <label>
                Department *
                <input type="text" name="department"
                    placeholder="Example: ITIS" required>
            </label>

            <label>
                Course Number *
                <input type="text" name="courseNumber"
                    placeholder="Example: 3135" required>
            </label>

            <label>
                Course Name *
                <input type="text" name="courseTitle"
                    placeholder="Enter course name" required>
            </label>

            <label>
                Reason for Taking *
                <textarea name="reasonForTaking"
                    placeholder="Why are you taking this course?"
                    required></textarea>
            </label>

            <button type="button" class="remove-course">
                Remove Course
            </button>
        `;

        coursesContainer.appendChild(courseEntry);
        updateCourseNumbers();
    }

    addCourseButton.addEventListener("click", addCourse);

    // Removes a course when its Remove Course button is clicked.
    coursesContainer.addEventListener("click", function (event) {
        if (event.target.classList.contains("remove-course")) {
            const entries =
                coursesContainer.querySelectorAll(".course-entry");

            if (entries.length > 1) {
                event.target.closest(".course-entry").remove();
                updateCourseNumbers();
            } else {
                alert("You must keep at least one course.");
            }
        }
    });

    // Displays an uploaded image in the preview.
    pictureInput.addEventListener("change", function () {
        const file = pictureInput.files[0];

        if (!file) {
            uploadedImage = "";
            imagePreview.src = defaultImage;
            imagePreview.alt = defaultImageAlt;
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image file.");
            pictureInput.value = "";
            uploadedImage = "";
            imagePreview.src = defaultImage;
            imagePreview.alt = defaultImageAlt;
            return;
        }

        const reader = new FileReader();

        reader.onload = function () {
            uploadedImage = reader.result;
            imagePreview.src = uploadedImage;
        };

        reader.onerror = function () {
            alert("The image could not be loaded. Please try again.");
            pictureInput.value = "";
            uploadedImage = "";
            imagePreview.src = defaultImage;
            imagePreview.alt = defaultImageAlt;
        };

        reader.readAsDataURL(file);
    });

    // Clears all fields and leaves one empty course entry.
    clearButton.addEventListener("click", function () {
        form.querySelectorAll("input, textarea").forEach(function (field) {
            field.value = "";
        });

        coursesContainer.innerHTML = `
            <div class="course-entry">
                <h4>Course 1</h4>

                <label>
                    Department *
                    <input type="text" name="department"
                        placeholder="Example: ITIS" required>
                </label>

                <label>
                    Course Number *
                    <input type="text" name="courseNumber"
                        placeholder="Example: 3135" required>
                </label>

                <label>
                    Course Name *
                    <input type="text" name="courseTitle"
                        placeholder="Enter course name" required>
                </label>

                <label>
                    Reason for Taking *
                    <textarea name="reasonForTaking"
                        placeholder="Why are you taking this course?"
                        required></textarea>
                </label>

                <button type="button" class="remove-course">
                    Remove Course
                </button>
            </div>
        `;

        uploadedImage = "";
        imagePreview.src = defaultImage;
        imagePreview.alt = defaultImageAlt;

        outputContainer.innerHTML = "";
        updateCourseNumbers();
    });

    // Restores the original form values when Reset is clicked.
    form.addEventListener("reset", function (event) {
        event.preventDefault();

        coursesContainer.innerHTML = originalCoursesHTML;

        form.querySelectorAll("input, textarea").forEach(function (field) {
            if (field.type === "file") {
                field.value = "";
            } else {
                field.value = field.defaultValue;
            }
        });

        ensureRemoveButtons();

        uploadedImage = "";
        imagePreview.src = defaultImage;
        imagePreview.alt = defaultImageAlt;

        outputContainer.innerHTML = "";
        updateCourseNumbers();
    });

    // Collects all footer profile links.
    function getFooterLinks() {
        const links = [];

        for (let i = 1; i <= 6; i++) {
            links.push({
                label: getValue(`linkLabel${i}`),
                url: getValue(`linkUrl${i}`)
            });
        }

        return links;
    }

    // Collects all courses currently entered in the form.
    function getCourses() {
        const entries =
            coursesContainer.querySelectorAll(".course-entry");

        return Array.from(entries).map(function (entry) {
            return {
                department: entry.querySelector(
                    '[name="department"]').value.trim(),

                courseNumber: entry.querySelector(
                    '[name="courseNumber"]').value.trim(),

                courseTitle: entry.querySelector(
                    '[name="courseTitle"]').value.trim(),

                reasonForTaking: entry.querySelector(
                    '[name="reasonForTaking"]').value.trim()
            };
        });
    }

    // Collects the latest information from every form field.
    function collectFormData() {
        const firstName = getValue("firstName");
        const middleName = getValue("middleName");
        const nickname = getValue("nickname");
        const lastName = getValue("lastName");

        return {
            firstName: firstName,
            middleName: middleName,
            nickname: nickname,
            lastName: lastName,

            fullName: [firstName, middleName, lastName]
                .filter(Boolean)
                .join(" "),

            acknowledgment: getValue("acknowledgment"),
            acknowledgmentDate: getValue("acknowledgmentDate"),
            formattedDate: formatDate(getValue("acknowledgmentDate")),

            mascot: {
                adjective: getValue("adjectives"),
                animal: getValue("animal"),
                divider: getValue("prettyNameDivider")
            },

            picture: {
                source: uploadedImage || defaultImage,
                alt: getValue("pictureAlt"),
                caption: getValue("caption")
            },

            personalStatement: getValue("personalStatement"),

            background: {
                personal: getValue("personalBackground"),
                professional: getValue("professionalBackground"),
                academic: getValue("academicBackground"),
                primaryWorkComputer: getValue("primaryWorkComputer"),
                alternateComputer: getValue("alternateComputer"),
                primaryWorkLocation: getValue("primaryWorkLocation"),
                alternateComputerLocation:
                    getValue("alternateComputerLocation"),
                interests: getValue("interests")
            },

            courses: getCourses(),

            favoriteQuote: {
                quote: getValue("quote"),
                author: getValue("quoteAuthor")
            },

            additionalInformation: {
                funnyItem: getValue("funnyItem"),
                somethingToShare: getValue("somethingToShare")
            },

            links: getFooterLinks()
        };
    }

    // Checks that all profile links use valid HTTP or HTTPS URLs.
    function validateLinks(links) {
        for (const link of links) {
            if (!safeURL(link.url)) {
                alert(
                    "Please enter a valid HTTP or HTTPS URL for each profile link."
                );
                return false;
            }
        }

        return true;
    }

    // Checks required form fields and profile links.
    function validateForm() {
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }

        const data = collectFormData();
        return validateLinks(data.links);
    }

    // Creates the background list for the introduction page.
    function createBackgroundHTML(background) {
        const backgroundItems = [
            ["Personal Background", background.personal],
            ["Professional Background", background.professional],
            ["Academic Background", background.academic],
            ["Primary Work Computer", background.primaryWorkComputer],
            ["Alternate Computer", background.alternateComputer],
            ["Primary Work Location", background.primaryWorkLocation],
            [
                "Backup Work Computer and Location",
                background.alternateComputerLocation
            ]
        ];

        return backgroundItems.map(function (item) {
            return `
                <li>
                    <strong>${escapeHTML(item[0])}:</strong>
                    ${escapeHTML(item[1])}
                </li>
            `;
        }).join("");
    }

    // Creates the nested course list.
    function createCoursesHTML(courses) {
        return courses.map(function (course) {
            const courseName =
                `${course.department} ${course.courseNumber} - ${course.courseTitle}`;

            return `
                <li>
                    <strong>${escapeHTML(courseName)}:</strong>
                    ${escapeHTML(course.reasonForTaking)}
                </li>
            `;
        }).join("");
    }

    // Creates the footer profile links.
    function createLinksHTML(links) {
        return links.map(function (link) {
            const url = safeURL(link.url);

            return `
                <a href="${url}" target="_blank"
                    rel="noopener noreferrer">
                    ${escapeHTML(link.label)}
                </a>
            `;
        }).join(" | ");
    }

    // Adds optional information only when the user entered it.
    function createOptionalHTML(additionalInformation) {
        const optionalItems = [];

        if (additionalInformation.funnyItem) {
            optionalItems.push(`
                <h3>Funny or Interesting Item</h3>
                <p>${escapeHTML(additionalInformation.funnyItem)}</p>
            `);
        }

        if (additionalInformation.somethingToShare) {
            optionalItems.push(`
                <h3>Something I Would Like to Share</h3>
                <p>${escapeHTML(additionalInformation.somethingToShare)}</p>
            `);
        }

        return optionalItems.join("");
    }

    // Builds the introduction page using the current form information.
    function buildIntroductionHTML(data) {
        const mascotName =
            `${data.mascot.adjective} ${data.mascot.animal}`;

        return `
            <h2>Introduction</h2>

            <section aria-labelledby="intro-heading">
                <h6 id="intro-heading" class="intro-name">
                    ${escapeHTML(data.firstName)}
                    ${data.nickname ? "'" + escapeHTML(data.nickname) + "'" : ""}
                    ${escapeHTML(data.lastName)}
                    ${escapeHTML(data.mascot.divider)}
                    ${escapeHTML(mascotName)}
                </h6>

                <figure>
                    <img src="${escapeHTML(data.picture.source)}"
                        alt="${escapeHTML(data.picture.alt)}"
                        width="160" height="160">
                    <figcaption>
                        ${escapeHTML(data.picture.caption)}
                    </figcaption>
                </figure>

                <p>${escapeHTML(data.personalStatement)}</p>
            </section>

            <section aria-labelledby="background-heading">
                <h3 id="background-heading">My Background</h3>
                <ul>
                    ${createBackgroundHTML(data.background)}
                </ul>
            </section>

            <section aria-labelledby="courses-heading">
                <h3 id="courses-heading">Courses I'm Taking, and Why</h3>
                <ol>
                    <li>
                        Current Courses
                        <ol>
                            ${createCoursesHTML(data.courses)}
                        </ol>
                    </li>
                </ol>
            </section>

            <section aria-labelledby="quote-heading">
                <h3 id="quote-heading">My Favorite Quote</h3>
                <blockquote>
                    <p>${escapeHTML(data.favoriteQuote.quote)}</p>
                    <p>- ${escapeHTML(data.favoriteQuote.author)}</p>
                </blockquote>
            </section>

            ${createOptionalHTML(data.additionalInformation)}

            <section aria-label="Additional website links">
                <h3>My Links</h3>
                <p>${createLinksHTML(data.links)}</p>
                <p>
                    Explore my <a href="index.html">course projects</a>
                    or visit my <a href="../">personal homepage</a>.
                </p>
            </section>

            <p>
                <a href="#" id="start-over">
                    Reset the form and start over
                </a>
            </p>
        `;
    }

    // Displays generated source code in a text area.
    // Clicking the same generator again updates its existing text area.
    function showOutput(type, title, content) {
        const sectionId = `${type}-output-section`;
        const textareaId = `${type}-output`;

        let section = document.getElementById(sectionId);

        if (!section) {
            section = document.createElement("section");
            section.id = sectionId;

            const heading = document.createElement("h3");
            heading.textContent = title;

            const label = document.createElement("label");
            label.htmlFor = textareaId;
            label.textContent = `${title} Source Code`;

            const textarea = document.createElement("textarea");
            textarea.id = textareaId;
            textarea.rows = 20;
            textarea.readOnly = true;
            textarea.setAttribute(
                "aria-label",
                `${title} generated code`
            );

            section.appendChild(heading);
            section.appendChild(label);
            section.appendChild(textarea);

            outputContainer.appendChild(section);
        }

        document.getElementById(textareaId).value = content;

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Generates the complete HTML source code.
    function generateHTML(data) {
        const pageTitle =
            `${data.fullName}'s ${data.mascot.adjective} ${data.mascot.animal} | ITIS3135 | Introduction`;

        const description =
            `Introduction to ${data.fullName}, a student at UNC Charlotte.`;

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description"
        content="${escapeHTML(description)}">
    <title>${escapeHTML(pageTitle)}</title>
    <link rel="stylesheet" href="styles/default.css">
    <link rel="icon" href="images/favicon.ico" type="image/x-icon">

    <!-- Vicunadator (Llama) validation script. -->
    <script src="https://divonbriesen.github.io/teaching/tools/standards-check.js" defer><\/script>

    <!-- Accumulus validation script: keep this last in the head. -->
    <script src="https://lint.page/kit/4d0fe3.js" crossorigin="anonymous"><\/script>
</head>
<body>
    <div data-include="components/header.html"><\/div>

    <main id="main-content">
${buildIntroductionHTML(data)}
    </main>

    <div data-include="components/footer.html"><\/div>

    <script src="scripts/HTMLInclude.min.js"><\/script>
    <script>
        const startOverLink = document.getElementById("start-over");

        if (startOverLink) {
            startOverLink.addEventListener("click", function (event) {
                event.preventDefault();
                window.location.reload();
            });
        }
    <\/script>
</body>
</html>`;
    }

    // Generates nicely formatted JSON using the current form values.
    function generateJSON(data) {
        const introductionData = {
            firstName: data.firstName,
            middleName: data.middleName,
            nickname: data.nickname,
            lastName: data.lastName,

            acknowledgment: data.acknowledgment,
            acknowledgmentDate: data.acknowledgmentDate,

            prettyNameDivider: data.mascot.divider,
            adjectives: data.mascot.adjective,
            animal: data.mascot.animal,

            img: data.picture.source,
            pictureAlt: data.picture.alt,
            caption: data.picture.caption,

            personalInfo: {
                statement: data.personalStatement,
                personalBackground: data.background.personal,
                professionalBackground: data.background.professional,
                academicBackground: data.background.academic,
                primaryWorkComputer: data.background.primaryWorkComputer,
                primaryWorkLocation: data.background.primaryWorkLocation,
                alternateComputerLocation:
                    data.background.alternateComputerLocation
            },

            courses: data.courses,

            quote: data.favoriteQuote.quote,
            quoteAuthor: data.favoriteQuote.author,

            funnyItem: data.additionalInformation.funnyItem,
            somethingToShare:
                data.additionalInformation.somethingToShare,

            footerLinks: data.links
        };

        return JSON.stringify(introductionData, null, 4);
    }

    // Creates one properly escaped XML element.
    function xmlElement(name, value, indentation) {
        const spaces = indentation || "    ";

        return `${spaces}<${name}>${escapeXML(value)}</${name}>`;
    }

    // Generates XML using the current form values.
    function generateXML(data) {
        const coursesXML = data.courses.map(function (course) {
            return `        <course>
${xmlElement("department", course.department, "            ")}
${xmlElement("courseNumber", course.courseNumber, "            ")}
${xmlElement("courseTitle", course.courseTitle, "            ")}
${xmlElement("reasonForTaking", course.reasonForTaking, "            ")}
        </course>`;
        }).join("\n");

        const linksXML = data.links.map(function (link) {
            return `        <link>
${xmlElement("label", link.label, "            ")}
${xmlElement("url", link.url, "            ")}
        </link>`;
        }).join("\n");

        return `<?xml version="1.0" encoding="UTF-8"?>
<introduction>
    <personalInformation>
${xmlElement("firstName", data.firstName)}
${xmlElement("middleName", data.middleName)}
${xmlElement("nickname", data.nickname)}
${xmlElement("lastName", data.lastName)}
${xmlElement("fullName", data.fullName)}
    </personalInformation>

    <acknowledgment>
${xmlElement("text", data.acknowledgment)}
${xmlElement("date", data.acknowledgmentDate)}
    </acknowledgment>

    <mascot>
${xmlElement("adjective", data.mascot.adjective)}
${xmlElement("animal", data.mascot.animal)}
${xmlElement("divider", data.mascot.divider)}
    </mascot>

    <picture>
${xmlElement("source", data.picture.source)}
${xmlElement("alt", data.picture.alt)}
${xmlElement("caption", data.picture.caption)}
    </picture>

    <personalStatement>
${escapeXML(data.personalStatement)}
    </personalStatement>

    <background>
${xmlElement("personalBackground", data.background.personal)}
${xmlElement("professionalBackground", data.background.professional)}
${xmlElement("academicBackground", data.background.academic)}
${xmlElement("primaryWorkComputer", data.background.primaryWorkComputer)}
${xmlElement("alternateComputer", data.background.alternateComputer)}
${xmlElement("primaryWorkLocation", data.background.primaryWorkLocation)}
${xmlElement("alternateComputerLocation", data.background.alternateComputerLocation)}
${xmlElement("interests", data.background.interests)}
    </background>

    <courses>
${coursesXML}
    </courses>

    <favoriteQuote>
${xmlElement("quote", data.favoriteQuote.quote)}
${xmlElement("author", data.favoriteQuote.author)}
    </favoriteQuote>

    <additionalInformation>
${xmlElement("funnyItem", data.additionalInformation.funnyItem)}
${xmlElement("somethingToShare", data.additionalInformation.somethingToShare)}
    </additionalInformation>

    <links>
${linksXML}
    </links>
</introduction>`;
    }

    // Generate HTML when the HTML button is clicked.
    generateHTMLButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        showOutput("html", "Generated HTML", generateHTML(data));
    });

    // Generate JSON when the JSON button is clicked.
    generateJSONButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        showOutput("json", "Generated JSON", generateJSON(data));
    });

    // Generate XML when the XML button is clicked.
    generateXMLButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        showOutput("xml", "Generated XML", generateXML(data));
    });

    // Generates the introduction page when Submit is clicked.
    function generateIntroduction() {
        const data = collectFormData();

        main.innerHTML = buildIntroductionHTML(data);

        document.title =
            `${data.fullName}'s ${data.mascot.adjective} ${data.mascot.animal} | ITIS3135 | Introduction`;

        const startOverLink = document.getElementById("start-over");

        if (startOverLink) {
            startOverLink.addEventListener("click", function (event) {
                event.preventDefault();
                window.location.reload();
            });
        }
    }

    // Handles form submission without navigating away from the page.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        generateIntroduction();
    });

    // Sets up the original course entries.
    ensureRemoveButtons();
    updateCourseNumbers();
});
