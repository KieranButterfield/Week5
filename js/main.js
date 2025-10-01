function onLoading() {
  /* onLoading method creates an array of vacation list (string value) items */
  let listItems = [
    "Make itinerary",
    "Find pet-sitter",
    "Schedule flight",
    "Pack luggage",
    "Include snacks",
    "Add entertainment",
    "Pack raincoat",
    "Park at airport",
    "Board flight",
  ];

  let divList =
    document.getElementById("div-list"); /* Create divList variable */
  let tallySpan =
    document.getElementById("tally"); /* Create tallySpan variable */

  listItems.forEach((item, index) => {
    /* For each list item, create checkbox (variable, with type checkbox) and index it */
    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "item" + index;

    // Create label with proper spacing
    let label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = " " + item;

    // Add event listener for tally, updates when a checkbox is checked or unchecked
    checkbox.addEventListener("change", updateTally);

    // Append checkbox and label to list
    let wrapper = document.createElement("div");
    wrapper.appendChild(checkbox);
    wrapper.appendChild(label);
    divList.appendChild(wrapper);
  });

  /* updateTally function counts which boxes are check-marked and updates the tally display */
  function updateTally() {
    let checkedCount = document.querySelectorAll(
      "#div-list input:checked"
    ).length;
    tallySpan.textContent = checkedCount;
  }
}
