// StudyTrack - Assignment Tracker
// =====================================
// 1. Variables and application structure
// =====================================
// Store all assignments.
// Each assignment contains:
// id, title, course, dueDate, priority, completed.
let assignments = [];

// Store the current filter.
let currentFilter = "All";

// Local Storage key.
const STORAGE_KEY = "studyTrackAssignments";

// Sample assignments for the first time the website opens.
const sampleAssignments = [
    {
        id: "1",
        title: "Client Project Brief",
        course: "Web Development",
        dueDate: "2026-11-24",
        priority: "High",
        completed: false
    },
    {
        id: "2",
        title: "JavaScript Exercise",
        course: "Programming",
        dueDate: "",
        priority: "Medium",
        completed: true
    },
    {
        id: "3",
        title: "Typography Practice",
        course: "Graphic Design",
        dueDate: "2026-12-01",
        priority: "Low",
        completed: false
    }
];

// =====================================
// 2. Select HTML elements
// =====================================
// Form elements.
const assignmentForm = document.getElementById("assignment-form");
const titleInput = document.getElementById("title");
const courseInput = document.getElementById("course");
const dueDateInput = document.getElementById("due-date");

// Assignment display.
const assignmentsSection = document.querySelector(".assignments-section");

// Feedback messages.
const successMessage = document.querySelector(".success-message");
const errorMessage = document.querySelector(".error-message");
const emptyState = document.querySelector(".empty-state");

// Navigation buttons.
const filterButtons = document.querySelectorAll(".header nav button");

// =====================================
// 3. Save and load assignments
// =====================================
// Save all assignments to Local Storage.
function saveAssignments() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(assignments)
        );
        return true;
    } catch (error) {
        console.error("Could not save assignments:", error);
        showError("Your changes could not be saved. Keep this page open and try again.");
        return false;
    }
}

// Load assignments from Local Storage.
function loadAssignments() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData !== null) {
        try {
            const parsedData = JSON.parse(savedData);
            if (Array.isArray(parsedData)) {
                assignments = parsedData;
            } else {
                assignments = [];
            }
        } catch (error) {
            console.error("Could not load saved assignments:", error);
            assignments = [...sampleAssignments];
            saveAssignments();
        }
    } else {
        // Show sample assignments on the first visit.
        assignments = [...sampleAssignments];
        saveAssignments();
    }
}

// =====================================
// 4. Display assignments
// =====================================
function displayAssignments() {
    // Remove previously displayed assignment cards.
    document.querySelectorAll(".assignment-card").forEach(card => {
        card.remove();
    });
    // Get the assignments section heading.
    const heading = assignmentsSection.querySelector("h2");
    // Get the assignment count paragraph.
    const countText = assignmentsSection.querySelector(
        "p:not(.empty-state)"
    );

    // Filter assignments.
    let filteredAssignments = assignments;
    if (currentFilter === "Incomplete") {
        filteredAssignments = assignments.filter(
            assignment => !assignment.completed
        );
    }
    if (currentFilter === "Completed") {
        filteredAssignments = assignments.filter(
            assignment => assignment.completed
        );
    }

    // Update assignment heading.
    heading.textContent =
        `Assignments (${filteredAssignments.length})`;

    // Update assignment count.
    if (countText) {
        countText.textContent =
            `Showing ${filteredAssignments.length} of ${assignments.length} assignments`;
    }

    // Show the empty state when there are no assignments.
    emptyState.hidden = assignments.length !== 0;

    // Create a message for filters with no matching assignments.
    let noResults = document.getElementById("no-results");
    if (!noResults) {
        noResults = document.createElement("p");
        noResults.id = "no-results";
        noResults.className = "empty-state";
        assignmentsSection.appendChild(noResults);
    }
    noResults.hidden =
        filteredAssignments.length !== 0 || assignments.length === 0;
    noResults.textContent =
        `No ${currentFilter.toLowerCase()} assignments found.`;

    // Create a card for EVERY assignment.
    filteredAssignments.forEach(assignment => {
        // Create assignment card.
        const card = document.createElement("article");
        card.className = "assignment-card";
        if (assignment.completed) {
            card.classList.add("completed");
        }

        // Create completion checkbox.
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = assignment.completed;
        checkbox.setAttribute(
            "aria-label",
            `Mark ${assignment.title} completed`
        );
        checkbox.addEventListener("change", () => {
            toggleCompletion(assignment.id);
        });

        // Create assignment details.
        const details = document.createElement("div");
        details.className = "assignment-details";
        const title = document.createElement("h3");
        title.textContent = assignment.title;
        const course = document.createElement("p");
        course.textContent = assignment.dueDate
            ? `${assignment.course} Due: ${formatDate(assignment.dueDate)}`
            : `${assignment.course} No due date`;
        
        // Create priority label.
        const priority = document.createElement("span");
        priority.className =
            `priority ${assignment.priority.toLowerCase()}`;
        priority.textContent = assignment.priority;
        details.append(title, course, priority);
        
        // Create complete/incomplete button.
        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.textContent = assignment.completed
            ? "Mark Incomplete"
            : "Mark Complete";
        completeButton.addEventListener("click", () => {
            toggleCompletion(assignment.id);
        });

        // Create delete button.
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute(
            "aria-label",
            `Delete ${assignment.title}`
        );
        deleteButton.addEventListener("click", () => {
            deleteAssignment(assignment.id);
        });

        // Add all elements to the assignment card.
        card.append(
            checkbox,
            details,
            completeButton,
            deleteButton
        );
    
        // Add the card before the assignment count.
        assignmentsSection.insertBefore(card, countText);
    });
}

// =====================================
// 5. Format due dates
// =====================================
function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-CA", {
        year: "numeric",
        month: "short",
        day: "numeric"
    });
}

// =====================================
// 6. Validate and add assignments (F1)
// =====================================
// Listen for assignment form submission.
assignmentForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing.
    event.preventDefault();
    // Read and clean form values.
    const title = titleInput.value.trim();
    const course = courseInput.value.trim();
    const dueDate = dueDateInput.value;
    const selectedPriority = document.querySelector(
        'input[name="priority"]:checked'
    );
    // Validate required fields.
    if (!title || !course || !selectedPriority) {
        showError("Please complete all required fields.");
        return;
    }
    // Validate title and course lengths.
    if (title.length > 100 || course.length > 80) {
        showError("Please check the length of your title and course.");
        return;
    }
    // Validate priority.
    if (!["Low", "Medium", "High"].includes(selectedPriority.value)) {
        showError("Please select a valid priority.");
        return;
    }
    // Create a new assignment object.
    const newAssignment = {
        id: Date.now().toString(),
        title: title,
        course: course,
        dueDate: dueDate,
        priority: selectedPriority.value,
        completed: false
    };
    // Add the new assignment to the beginning of the array.
    assignments.unshift(newAssignment);
    // Save assignments.
    if (!saveAssignments()) {
        assignments.shift();
        return;
    }
    // Return to the All filter.
    currentFilter = "All";
    // Reset the form.
    assignmentForm.reset();
    // Set priority back to Medium.
    document.querySelector(
        'input[name="priority"][value="Medium"]'
    ).checked = true;
    // Update the assignment display.
    displayAssignments();
    // Show confirmation.
    showSuccess("Assignment added successfully!");
});

// =====================================
// 7. Track completion (F2)
// =====================================

function toggleCompletion(id) {
    // Find the selected assignment.
    const assignment = assignments.find(
        item => item.id === id
    );
    if (!assignment) return;
    // Change completion status.
    assignment.completed = !assignment.completed;
    // Save updated assignments.
    if (!saveAssignments()) {
        assignment.completed = !assignment.completed;
        return;
    }
    // Refresh the assignment display.
    displayAssignments();
}

// =====================================
// 8. Delete individual assignments (F4)
// =====================================
function deleteAssignment(id) {
    // Store the original assignments.
    const previousAssignments = [...assignments];
    // Remove only the selected assignment.
    assignments = assignments.filter(
        assignment => assignment.id !== id
    );
    // Save updated assignments.
    if (!saveAssignments()) {
        assignments = previousAssignments;
        return;
    }
    // Refresh the assignment display.
    displayAssignments();
    // Show confirmation.
    showSuccess("Assignment deleted successfully!");
}

// =====================================
// 9. Filter assignments (F3)
// =====================================
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.textContent.trim();
        // Handle Clear All separately.
        if (filter === "Clear All") {
            clearAllAssignments();
            return;
        }
        // Update current filter.
        currentFilter = filter;
        // Refresh assignment display.
        displayAssignments();
        // Highlight active filter.
        filterButtons.forEach(item => {
            item.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
    });
});

// =====================================
// 10. Clear all assignments
// =====================================
function clearAllAssignments() {
    // Check whether assignments exist.
    if (assignments.length === 0) {
        showError("There are no assignments to clear.");
        return;
    }
    // Ask for confirmation.
    const confirmed = confirm(
        "Are you sure you want to delete all assignments?"
    );
    if (!confirmed) return;
    // Store existing assignments in case saving fails.
    const previousAssignments = [...assignments];
    // Remove all assignments.
    assignments = [];
    // Save the empty array.
    if (!saveAssignments()) {
        assignments = previousAssignments;
        displayAssignments();
        return;
    }
    // Reset filter to All.
    currentFilter = "All";
    // Refresh the page display.
    displayAssignments();
    // Highlight All filter.
    filterButtons.forEach(button => {
        button.setAttribute(
            "aria-pressed",
            button.textContent.trim() === "All" ? "true" : "false"
        );
    });
    // Show confirmation.
    showSuccess("All assignments cleared!");
}

// =====================================
// 11. Success and error messages
// =====================================
function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.hidden = false;
    errorMessage.hidden = true;
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    successMessage.hidden = true;
}

// =====================================
// 12. Progression tracking
// =====================================
function updateProgress() {
    // Calculate total assignments.
    const totalAssignments = assignments.length;
    // Calculate completed assignments.
    const completedAssignments = assignments.filter(
        assignment => assignment.completed
    ).length;
    // Calculate incomplete assignments.
    const incompleteAssignments =
        totalAssignments - completedAssignments;
    // Return the assignment totals.
    return {
        total: totalAssignments,
        completed: completedAssignments,
        incomplete: incompleteAssignments
    };
}

// =====================================
// 13. Start the application
// =====================================
function initializeApp() {
    // Load saved assignments or sample assignments.
    loadAssignments();
    // Display all assignments.
    displayAssignments();
    // Hide feedback messages on startup.
    successMessage.hidden = true;
    errorMessage.hidden = true;
    // Set initial active filter to All.
    filterButtons.forEach(button => {
        button.setAttribute(
            "aria-pressed",
            button.textContent.trim() === "All" ? "true" : "false"
        );
    });
    // Calculate assignment progress.
    updateProgress();
}

// =====================================
// Start application
// =====================================
initializeApp();