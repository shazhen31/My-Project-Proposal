
document.addEventListener("DOMContentLoaded", function () {

    // PAGE NAVIGATION

    const navLinks = document.querySelectorAll(".nav-link");
    const pages = document.querySelectorAll(".page");

    function showPage(pageName) {

        pages.forEach(page => {
            page.classList.remove("active");
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);

        if (selectedPage) {
            selectedPage.classList.add("active");
        }

        const selectedLink = document.querySelector(
            `.nav-link[data-page="${pageName}"]`
        );

        if (selectedLink) {
            selectedLink.classList.add("active");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            showPage(this.dataset.page);
        });
    });

    document.querySelectorAll("[data-go]").forEach(button => {
        button.addEventListener("click", function () {
            showPage(this.dataset.go);
        });
    });


    // LOAD FEEDBACK FROM LOCAL STORAGE

    let feedbacks = [];

    try {
        feedbacks = JSON.parse(
            localStorage.getItem("univoiceFeedback")
        ) || [];

        if (!Array.isArray(feedbacks)) {
            feedbacks = [];
        }
    } catch (error) {
        feedbacks = [];
    }


    function saveFeedback() {
        localStorage.setItem(
            "univoiceFeedback",
            JSON.stringify(feedbacks)
        );
    }


    // SUBMIT FEEDBACK

    const feedbackForm = document.getElementById("feedback-form");

    feedbackForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("student-name").value.trim();
        const category = document.getElementById("category").value;
        const type = document.getElementById("feedback-type").value;
        const message = document.getElementById("message").value.trim();
        const anonymous = document.getElementById("anonymous").checked;

        if (!category || !type || !message) {
            alert("Please complete all required fields.");
            return;
        }

        const newFeedback = {
            id: Date.now(),
            name: anonymous || !name ? "Anonymous Student" : name,
            category: category,
            type: type,
            message: message,
            date: new Date().toLocaleDateString()
        };

        feedbacks.unshift(newFeedback);

        saveFeedback();

        renderEverything();

        feedbackForm.reset();

        alert("Thank you! Your feedback has been submitted.");

        showPage("suggestions");
    });


    // DISPLAY FEEDBACK

    function renderFeedback() {

        const feedbackList = document.getElementById("feedback-list");

        if (feedbacks.length === 0) {

            feedbackList.innerHTML = `
                <div class="empty-state">
                    <div>💬</div>
                    <h3>No feedback yet</h3>
                    <p>Be the first to share your thoughts!</p>
                </div>
            `;

            return;
        }

        feedbackList.innerHTML = "";

        feedbacks.forEach(feedback => {

            const card = document.createElement("div");
            card.className = "feedback-item";

            const top = document.createElement("div");
            top.className = "feedback-item-top";

            const title = document.createElement("h3");
            title.textContent = feedback.category;

            const badge = document.createElement("span");
            badge.className = "type-badge";
            badge.textContent = feedback.type;

            top.appendChild(title);
            top.appendChild(badge);

            const message = document.createElement("p");
            message.textContent = feedback.message;

            const meta = document.createElement("div");
            meta.className = "feedback-meta";

            meta.textContent =
                feedback.name + " • " + feedback.date;

            card.appendChild(top);
            card.appendChild(message);
            card.appendChild(meta);

            feedbackList.appendChild(card);
        });
    }


    // UPDATE STATISTICS

    function renderStats() {

        const total = feedbacks.length;

        const suggestions = feedbacks.filter(
            item => item.type === "Suggestion"
        ).length;

        const complaints = feedbacks.filter(
            item => item.type === "Complaint"
        ).length;

        const appreciations = feedbacks.filter(
            item => item.type === "Appreciation"
        ).length;

        document.getElementById("total-feedback").textContent = total;

        document.getElementById("total-suggestions").textContent =
            suggestions;

        document.getElementById("total-appreciations").textContent =
            appreciations;

        document.getElementById("suggestion-total").textContent = total;

        document.getElementById("suggestion-count").textContent =
            suggestions;

        document.getElementById("complaint-count").textContent =
            complaints;
    }


    // REFRESH ALL CONTENT

    function renderEverything() {
        renderFeedback();
        renderStats();
    }

    renderEverything();

});
