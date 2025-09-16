// Global tooltip
const tooltip = d3.select("body")
    .append("div")
    .style("position", "absolute")
    .style("opacity", 0)
    .attr("class", "tooltip")
    .style("background-color", "white")
    .style("border", "solid")
    .style("border-width", "0.5px")
    .style("border-radius", "5px")
    .style("padding", "10px");

// Mouseover event handler
function mouseover(event, d) {
    tooltip.style("opacity", 1);
    d3.select(this).style("stroke", "black").style("stroke-width", 2);
}

// Mousemove event handler
function mousemove(event, d) {
  // Mapping of type numbers to descriptive strings
  const typeMapping = {
      1: "Bad",
      2: "Neutral",
      3: "Good"
  };

  // Use the mapping to convert d.type to its corresponding string
  const qualityDescription = typeMapping[d.quality];

  tooltip.html("Date: " + d.dateFilled + 
               "<br/>Type: " + d.type +
               "<br/>Theme: " + d.theme + 
               "<br/>Quality: " + qualityDescription +
               "<br/>Mood: " + d.mood)
      .style("left", (event.pageX + 10) + "px")
      .style("top", (event.pageY - 30) + "px");
}

// Musemove event handler (For Bubble Chart, handles data differently)
function mousemoveBubble(event, d) {
  // Mapping of type numbers to descriptive strings
  const typeMapping = {
      1: "Bad",
      2: "Neutral",
      3: "Good"
  };

  // Use the mapping to convert d.type to its corresponding string
  const qualityDescription = typeMapping[d.data.quality];

  tooltip.html("Date: " + d.data.dateFilled + 
               "<br/>Type: " + d.data.type +
               "<br/>Theme: " + d.data.theme + 
               "<br/>Quality: " + qualityDescription +
               "<br/>Mood: " + d.data.mood)
      .style("left", (event.pageX + 10) + "px")
      .style("top", (event.pageY - 30) + "px");
}

// Mouseleave event handler
function mouseleave(event, d) {
    tooltip.style("opacity", 0);
    d3.select(this).style("stroke", null).style("stroke-width", null);
}