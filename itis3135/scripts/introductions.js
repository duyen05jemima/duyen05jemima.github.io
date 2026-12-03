
document.addEventListener("DOMContentLoaded", function () {

    // Find the HTML elements where introductions will be displayed.
    const classmatesContainer =
        document.getElementById("classmates-container");

    const loadingMessage =
        document.getElementById("loading-message");

    // Make sure this script is running on the correct page.
    if (!classmatesContainer || !loadingMessage) {
        return;
    }

    // Safely convert a value into readable text.
    function getText(value) {
        if (value === null || value === undefined) {
            return "";
        }

        if (typeof value === "object") {
            return "";
        }

        return String(value).trim();
    }

    // Create an HTML element and add text safely.
    function createElement(tagName, text, parent) {
        const element = document.createElement(tagName);
        element.textContent = text;
        parent.appendChild(element);
        return element;
    }

    // Get the student's full name.
    function getFullName(data, username) {
        const firstName = getText(data.firstName);
        const middleName = getText(data.middleName);
        const lastName = getText(data.lastName);

        const fullName = [
            firstName,
            middleName,
            lastName
        ].filter(Boolean).join(" ");

        return fullName || getText(data.fullName) || username;
    }

    // Get the student's mascot.
    function getMascot(data) {
        if (data.mascot && typeof data.mascot === "object") {
            return [
                getText(data.mascot.adjective),
                getText(data.mascot.animal)
            ].filter(Boolean).join(" ");
        }

        return [
            getText(data.adjectives),
            getText(data.animal)
        ].filter(Boolean).join(" ");
    }

    // Get the student's picture.
    function getPicture(data) {
        if (data.picture && typeof data.picture === "object") {
            return getText(
                data.picture.source ||
                data.picture.img ||
                data.picture.url
            );
        }

        return getText(data.img || data.picture);
    }

    // Get the student's personal statement.
    function getPersonalStatement(data) {
        return getText(
            data.personalInfo ||
            data.personalStatement
        );
    }

    // Get the student's interests and hobbies.
    function getInterests(data) {
        const interests = data.interests || data.hobbies;

        if (Array.isArray(interests)) {
            return interests.map(getText).filter(Boolean).join(", ");
        }

        return getText(interests);
    }

    // Get the student's favorite quote.
    function getFavoriteQuote(data) {
        if (data.favoriteQuote && typeof data.favoriteQuote === "object") {
            return getText(
                data.favoriteQuote.quote ||
                data.favoriteQuote.text
            );
        }

        return getText(
            data.quote ||
            data.favoriteQuote
        );
    }

    // Create a card for one student's introduction.
    function createClassmateCard(username, record) {

        const data = record.introductionData || record;

        const card = document.createElement("article");
        card.className = "classmate-card";

        // Display the student's name.
        const fullName = getFullName(data, username);

        createElement("h3", fullName, card);

        // Display the student's picture.
        const pictureSource = getPicture(data);

        if (pictureSource) {
            const picture = document.createElement("img");

            picture.src = pictureSource;
            picture.alt = getText(data.pictureAlt) ||
                "Picture of " + fullName;

            picture.loading = "lazy";

            picture.addEventListener("error", function () {
                picture.remove();
            });

            card.appendChild(picture);
        }

        // Display the student's mascot.
        const mascot = getMascot(data);

        if (mascot) {
            createElement("p", "Mascot: " + mascot, card);
        }

        // Display the student's personal statement.
        const personalStatement = getPersonalStatement(data);

        if (personalStatement) {
            createElement("h4", "About Me", card);
            createElement("p", personalStatement, card);
        }

        // Display the student's interests and hobbies.
        const interests = getInterests(data);

        if (interests) {
            createElement("h4", "Interests and Hobbies", card);
            createElement("p", interests, card);
        }

        // Display the student's favorite quote.
        const quote = getFavoriteQuote(data);

        if (quote) {
            createElement("h4", "Favorite Quote", card);

            const blockquote = document.createElement("blockquote");
            blockquote.textContent = quote;

            card.appendChild(blockquote);

            const quoteAuthor = getText(
                data.quoteAuthor ||
                (data.favoriteQuote &&
                    typeof data.favoriteQuote === "object" &&
                    data.favoriteQuote.author)
            );

            if (quoteAuthor) {
                createElement("p", "- " + quoteAuthor, card);
            }
        }

        // Display the student's courses.
        if (Array.isArray(data.courses) && data.courses.length > 0) {

            createElement("h4", "Courses", card);

            const courseList = document.createElement("ul");

            data.courses.forEach(function (course) {

                let courseText = "";

                if (typeof course === "string") {
                    courseText = getText(course);
                } else if (course && typeof course === "object") {

                    const department = getText(course.department);
                    const number = getText(course.courseNumber);

                    const title = getText(
                        course.courseTitle ||
                        course.courseName ||
                        course.title
                    );

                    const courseName = [
                        department,
                        number
                    ].filter(Boolean).join(" ");

                    courseText = [
                        courseName,
                        title
                    ].filter(Boolean).join(" - ");
                }

                if (courseText) {
                    createElement("li", courseText, courseList);
                }
            });

            if (courseList.children.length > 0) {
                card.appendChild(courseList);
            }
        }

        // Display the submission username.
        createElement("p", "Username: " + username, card);

        return card;
    }

    // Fetch all introductions from the class server.
    async function loadIntroductions() {

        try {
            loadingMessage.textContent =
                "Loading classmates' introductions...";

            const response = await fetch(
                "https://intro-form.tommyhost.ing/"
            );

            if (!response.ok) {
                throw new Error(
                    "Server returned status " + response.status
                );
            }

            const all = await response.json();

            // Make sure the API returned an object.
            if (!all || typeof all !== "object" || Array.isArray(all)) {
                throw new Error(
                    "The API returned an unexpected data format."
                );
            }

            classmatesContainer.replaceChildren();

            let numberOfStudents = 0;

            // Loop through every submitted introduction.
            for (const username in all) {

                if (!Object.prototype.hasOwnProperty.call(all, username)) {
                    continue;
                }

                const record = all[username];

                if (!record || typeof record !== "object") {
                    continue;
                }

                const card = createClassmateCard(username, record);

                classmatesContainer.appendChild(card);
                numberOfStudents++;
            }

            // Display the final loading message.
            if (numberOfStudents === 0) {

                loadingMessage.textContent =
                    "No introductions have been submitted yet.";

            } else {

                loadingMessage.textContent =
                    "Showing " + numberOfStudents +
                    " classmates' introductions.";
            }

        } catch (error) {

            console.error(
                "There was a problem loading introductions:",
                error
            );

            loadingMessage.textContent =
                "Unable to load introductions. Please try again later.";
        }
    }

    // Load the introductions when the page opens.
    loadIntroductions();

});
