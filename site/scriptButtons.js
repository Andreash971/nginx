// Adds class to currently selected button and removes from previously selected
document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.button-container button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove the class from all buttons
            buttons.forEach(btn => btn.classList.remove('selected-button'));
            // Add the class to the clicked button
            button.classList.add('selected-button');
        });
    });
});

// Event listeners for buttons
d3.selectAll("button").on("click", function() {
    var name = this.id.substring(3);
    createStatsChart(name);
    createBubbleChart(name);
    selectButton(name);
  });

// Function to highlight the button corresponding to the selected name
function selectButton(name) {
    // Remove the 'selected-button' class from all buttons first
    d3.selectAll("button")
      .classed("selected-button", false);
  
    // Add the 'selected-button' class to the button
    d3.select("#btn" + name)
      .classed("selected-button", true)
  
  // Remove the 'glowLine' class from all lines
  d3.selectAll(".glowLine")
  .classed("glowLine", false);
  
  // Add the 'glowLine' class to the line for the selected name
  d3.select("#line-" + name.replace(/\s/g, ''))
  .classed("glowLine", true);
  }