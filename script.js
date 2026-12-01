// Study Track 

// =====================================
// 1.Variable and application structure outline
// =====================================
// Create an empty array to store assignments.
// Each assignment will be an object containing:
// id, title, course, dueDate, priority, completed.

// Example:
// {
//   id: "assignment-001",
//   title: "Client Project Brief",
//   course: "Web Development",
//   dueDate: "2026-11-24",
//   priority: "High",
//   completed: false
// }

// Create a variable for the active filter.
// Default value: "All".

// Set the Local Storage key to:
// "studyTrackAssignments".

// =====================================
// 2. Select HTML elements
// =====================================
// Select the assignment form.
// Select the title input.
// Select the course input.
// Select the due date input.
// Select the priority radio buttons.
// Select the assignment list container.
// Select the filter controls.
// Select the Clear All button.
// Select the success and error message areas.


// =====================================
// 3. Startup and Initialization
// =====================================
// When the page loads:
// 1. Create an empty assignments array.
// 2. Check Local Storage for saved assignments.
// 3. If saved assignments exist, restore them.
// 4. If no saved assignments exist, keep the array empty.
// 5. Set the active filter to "All".
// 6. Display the assignments.
// 7. Display the correct empty state if necessary.
// 8. Set the priority field to Medium.

// =====================================
// 4. Validate assignment form inputs
// =====================================
// Create validateAssignment().

// 1. Read the title and course inputs.
// 2. Remove spaces from the beginning and end.
// 3. Check that the title is not empty.
// 4. Check that the course is not empty.
// 5. Check that both contain at least one letter or number.
// 6. Check title length is between 1 and 100 characters.
// 7. Check course length is between 1 and 80 characters.
// 8. Check that priority is Low, Medium, or High.
// 9. Check that an entered due date is a real calendar date.
// 10. Allow past dates.
// 11. Show specific errors beside invalid fields.
// 12. Return true if everything is valid.
// 13. Otherwise return false.

// =====================================
// 4. Assignments (F1)
// =====================================
// When the form is submitted:

// 1. Prevent the page from refreshing.
// 2. Read the form information.
// 3. Call validateAssignment().
// 4. Stop if the information is invalid.
// 5. Create a new assignment object.
// 6. Generate a unique ID.
// 7. Set completed to false.
// 8. Add the new assignment to the beginning
//    of the assignments array.
// 9. Save the assignments.
// 10. Change the filter to All.
// 11. Update the displayed assignment list.
// 12. Clear the form fields.
// 13. Reset priority to Medium.
// 14. Display "Assignment added".


// =====================================
// 6. Save and load data
// =====================================
// Create saveAssignments().

// 1. Convert the assignments array into JSON.
// 2. Save it using the Local Storage key:
//    "studyTrackAssignments".
// 3. If saving fails, display:
//    "Your changes could not be saved.
//     Keep this page open and try again."
// 4. Do not show a success message if saving fails.

// Create loadAssignments().

// 1. Retrieve saved assignments from Local Storage.
// 2. Convert the saved JSON back into an array.
// 3. Restore the assignments when available.
// 4. Use an empty array if nothing has been saved.


// =====================================
// 7. Display assignments
// =====================================
// Create renderAssignments().

// 1. Clear the existing assignment display.
// 2. Get assignments matching the active filter.
// 3. Create an assignment card for each result.
// 4. Display its title, course, due date, and priority.
// 5. Display its completion checkbox.
// 6. Display its delete button.
// 7. Apply completed styling when necessary.
// 8. Update the assignment count.
// 9. Display an empty-state message when necessary.

// =====================================
// 8. Track completion (F2)
// =====================================
// When a completion checkbox changes:

// 1. Identify the assignment using its unique ID.
// 2. Change its completed value.
// 3. Update the assignment display.
// 4. Save the updated assignments.
// 5. Display a success message.


// =====================================
// 9. Filter assignments (F3)
// =====================================
// When a filter is selected:

// 1. Update the active filter.
// 2. If All is selected, display every assignment.
// 3. If Incomplete is selected, display assignments
//    where completed is false.
// 4. If Completed is selected, display assignments
//    where completed is true.
// 5. Display an appropriate empty-filter message
//    when there are no matching assignments.


// =====================================
// 10. Delete assignments (F4)
// =====================================
// When a delete button is clicked:

// 1. Identify the selected assignment by ID.
// 2. Remove only that assignment from the array.
// 3. Update the assignment display.
// 4. Save the updated array.
// 5. Display "Assignment deleted".


// =====================================
// 11. Clear all assignments
// =====================================
// When Clear All is clicked:

// 1. Open a confirmation dialog.
// 2. Give the user Cancel and Clear All options.
// 3. If Cancel is selected, do not change anything.
// 4. If confirmed, remove every assignment.
// 5. Clear the Local Storage key.
// 6. Reset the filter to All.
// 7. Update the page to show the empty state.
// 8. Keep any unfinished form information unchanged.


// =====================================
// 12. Event listeners
// =====================================
// Listen for the assignment form submission.
// Listen for completion checkbox changes.
// Listen for filter selection changes.
// Listen for individual delete button clicks.
// Listen for the Clear All button.
// Listen for confirmation and cancellation.
// Connect each event to its appropriate function.


// =====================================
// 13. Progression tracking
// =====================================
// Calculate the total number of assignments.
// Calculate the number of completed assignments.
// Calculate the number of incomplete assignments.
// Update the displayed counts.