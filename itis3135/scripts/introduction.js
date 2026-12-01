
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("introduction-form");
    const main = document.getElementById("main-content");
    const coursesContainer = document.getElementById("courses-container");
    const addCourseButton = document.getElementById("add-course");
    const clearButton = document.getElementById("clear-form");
    const pictureInput = document.getElementById("picture");
    const imagePreview = document.getElementById("image-preview");

    // M13 buttons and output container.
    const generateHTMLButton = document.getElementById("generate-html");
    const generateJSONButton = document.getElementById("generate-json");
    const generateXMLButton = document.getElementById("generate-xml");
    const outputContainer = document.getElementById("output-container");

    // Store original form values for the Reset button.
    const originalCoursesHTML = coursesContainer.innerHTML;
    const defaultImage = "images/disco-bunny.svg";

    let uploadedImage = "";

    // Escape user input before inserting it into HTML.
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

    // Escape special characters for XML.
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

    // Check that a URL uses HTTP or HTTPS.
    function safeURL(value) {
        try {
            const url = new URL(value);

            if (url.protocol === "http:" || url.protocol === "https:") {
                return escapeHTML(url.href);
            }
        } catch (error) {
            return "";
        }

        return "";
    }

    // Get the value of a form field.
    function getValue(id) {
        return document.getElementById(id).value.trim();
    }

    // Convert the date into month/day/year format.
    function formatDate(dateValue) {
        if (!dateValue) {
            return "";
        }

        const parts = dateValue.split("-");
        return `${Number(parts[1])}/${Number(parts[2])}/${parts[0]}`;
    }

    // Update course numbers after adding or removing a course.
    function updateCourseNumbers() {
        const entries = coursesContainer.querySelectorAll(".course-entry");

        entries.forEach(function (entry, index) {
            const heading = entry.querySelector("h4");

            if (heading) {
                heading.textContent = `Course ${index + 1}`;
            }
        });
    }

    // Create a new course entry.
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

    // Add a course when the button is clicked.
    addCourseButton.addEventListener("click", addCourse);

    // Remove a course when its button is clicked.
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

    // Preview an uploaded picture.
    pictureInput.addEventListener("change", function () {
        const file = pictureInput.files[0];

        if (!file) {
            uploadedImage = "";
            imagePreview.src = defaultImage;
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image file.");
            pictureInput.value = "";
            uploadedImage = "";
            imagePreview.src = defaultImage;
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
        };

        reader.readAsDataURL(file);
    });

    // Clear all fields and leave one empty course entry.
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
            </div>
        `;

        uploadedImage = "";
        imagePreview.src = defaultImage;
        imagePreview.alt =
            "Illustrated Disco Bunny mascot wearing sunglasses";

        outputContainer.innerHTML = "";
        updateCourseNumbers();
    });

    // Restore the original prefilled form when Reset is clicked.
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

        uploadedImage = "";
        imagePreview.src = defaultImage;
        imagePreview.alt =
            "Illustrated Disco Bunny mascot wearing sunglasses";

        outputContainer.innerHTML = "";
        updateCourseNumbers();
    });

    // Collect the six footer links.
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

    // Collect all course information.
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

    // Collect all current form information.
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

    // Check that all six profile links have valid URLs.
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

    // Validate the form before generating output.
    function validateForm() {
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }

        const data = collectFormData();

        return validateLinks(data.links);
    }

    // Create the seven background bullet points.
    function createBackgroundHTML(background) {
        const backgroundItems = [
            ["Personal Background", background.personal],
            ["Professional Background", background.professional],
            ["Academic Background", background.academic],
            ["Primary Work Computer", background.primaryWorkComputer],
            ["Primary Work Location", background.primaryWorkLocation],
            ["Backup Work Computer and Location",
                background.alternateComputerLocation],
            ["Interests and Hobbies", background.interests]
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

    // Create the course list.
    function createCoursesHTML(courses) {
        return courses.map(function (course) {
            const courseName =
                `${course.department} ${course.courseNumber} - ${course.courseTitle}`;

            return `
                <li>
                    ${escapeHTML(courseName)}:
                    ${escapeHTML(course.reasonForTaking)}
                </li>
            `;
        }).join("");
    }

    // Create the footer profile links.
    function createLinksHTML(links) {
        return links.map(function (link) {
            return `
                <a href="${safeURL(link.url)}" target="_blank"
                    rel="noopener noreferrer">
                    ${escapeHTML(link.label)}
                </a>
            `;
        }).join(" | ");
    }

    // Create optional sections only when they contain information.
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

    // Build the Introduction page HTML.
    function buildIntroductionHTML(data) {
        const mascotName =
            `${data.mascot.adjective} ${data.mascot.animal}`;

        return `
            <h2>Introduction Form</h2>

            <h6 class="intro-name">
                ${escapeHTML(data.fullName)}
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

            <p>
                ${escapeHTML(data.acknowledgment)}
                - ${escapeHTML(data.firstName.charAt(0))}.
                ${escapeHTML(data.lastName.charAt(0))}.
                ${escapeHTML(data.formattedDate)}
            </p>

            <p>${escapeHTML(data.personalStatement)}</p>

            <ul>
                ${createBackgroundHTML(data.background)}
            </ul>

            <h3>Courses I'm Taking</h3>

            <ul>
                <li>
                    <strong>Courses I'm Taking, and Why:</strong>
                    <ol>
                        ${createCoursesHTML(data.courses)}
                    </ol>
                </li>
            </ul>

            <h3>My Favorite Quote</h3>

            <blockquote>
                <p>${escapeHTML(data.favoriteQuote.quote)}</p>
                <p>- ${escapeHTML(data.favoriteQuote.author)}</p>
            </blockquote>

            ${createOptionalHTML(data.additionalInformation)}

            <h3>My Links</h3>
            <p>${createLinksHTML(data.links)}</p>

            <p>
                Explore my <a href="index.html">course projects</a>
                or visit my <a href="../">personal homepage</a>.
            </p>

            <p>
                <a href="#" id="start-over">
                    Reset the form and start over
                </a>
            </p>
        `;
    }

    // Display generated code in a textarea.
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
            textarea.setAttribute("aria-label", `${title} generated code`);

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

    // Generate a complete HTML document as text.
    function generateHTML(data) {
        const pageTitle =
            "Duyen Bachu’s Disco Bunny | ITIS3135 | Introduction Form";

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(pageTitle)}</title>
</head>
<body>
    <main>
${buildIntroductionHTML(data)}
    </main>
</body>
</html>`;
    }

    // Generate JSON using the Introduction Form assignment field names.
    function generateJSON(data) {
        const introductionData = {
            firstName: data.firstName,
            middleName: data.middleName,
            nickname: data.nickname,
            lastName: data.lastName,

            acknowledgment: data.acknowledgment,
            acknowledgmentDate: data.formattedDate,

            prettyNameDivider: data.mascot.divider,
            adjectives: data.mascot.adjective,
            animal: data.mascot.animal,

            img: data.picture.source,
            pictureAlt: data.picture.alt,
            caption: data.picture.caption,

            personalInfo: data.personalStatement,
            personalBackground: data.background.personal,
            professionalBackground: data.background.professional,
            academicBackground: data.background.academic,
            primaryWorkComputer: data.background.primaryWorkComputer,
            primaryWorkLocation: data.background.primaryWorkLocation,
            alternateComputerLocation:
                data.background.alternateComputerLocation,
            interests: data.background.interests,

            courses: data.courses,

            quote: data.favoriteQuote.quote,
            quoteAuthor: data.favoriteQuote.author,

            funnyItem: data.additionalInformation.funnyItem,
            somethingToShare: data.additionalInformation.somethingToShare,

            footerLinks: data.links
        };

        return JSON.stringify(introductionData, null, 4);
    }

    // Generate XML elements safely.
    function xmlElement(name, value) {
        return `    <${name}>${escapeXML(value)}</${name}>`;
    }

    // Generate XML from the current form information.
    function generateXML(data) {
        const coursesXML = data.courses.map(function (course) {
            return `        <course>
${xmlElement("department", course.department)}
${xmlElement("courseNumber", course.courseNumber)}
${xmlElement("courseTitle", course.courseTitle)}
${xmlElement("reasonForTaking", course.reasonForTaking)}
        </course>`;
        }).join("\n");

        const linksXML = data.links.map(function (link) {
            return `        <link>
${xmlElement("label", link.label)}
${xmlElement("url", link.url)}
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

    <personalStatement>${escapeXML(data.personalStatement)}</personalStatement>

    <background>
${xmlElement("personalBackground", data.background.personal)}
${xmlElement("professionalBackground", data.background.professional)}
${xmlElement("academicBackground", data.background.academic)}
${xmlElement("primaryWorkComputer", data.background.primaryWorkComputer)}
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

    // Generate HTML when the Generate HTML button is clicked.
    generateHTMLButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        const htmlCode = generateHTML(data);

        showOutput("html", "Generated HTML", htmlCode);
    });

    // Generate JSON when the Generate JSON button is clicked.
    generateJSONButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        const jsonCode = generateJSON(data);

        showOutput("json", "Generated JSON", jsonCode);
    });

    // Generate XML when the Generate XML button is clicked.
    generateXMLButton.addEventListener("click", function () {
        if (!validateForm()) {
            return;
        }

        const data = collectFormData();
        const xmlCode = generateXML(data);

        showOutput("xml", "Generated XML", xmlCode);
    });

    // Generate the completed Introduction page.
    function generateIntroduction() {
        const data = collectFormData();

        main.innerHTML = buildIntroductionHTML(data);

        document.title =
            "Duyen Bachu’s Disco Bunny | ITIS3135 | Introduction Form";

        document.getElementById("start-over").addEventListener(
            "click",
            function (event) {
                event.preventDefault();
                window.location.reload();
            }
        );
    }

    // Validate and process the form when Submit is clicked.
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        generateIntroduction();
    });

    // Set the correct course numbers when the page first loads.
    updateCourseNumbers();
});
