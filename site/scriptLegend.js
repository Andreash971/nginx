///////////////////////////////////////////////////////////////////
// LEGEND CHART
///////////////////////////////////////////////////////////////////
function createLegendChart() {
    d3.csv("dreamData.csv").then(function(data) {
  
    var legendDataQuality = [
      { quality: 1, size: 8, color: "white", text: "Bad" },
      { quality: 2, size: 16, color: "white", text: "Neutral" },
      { quality: 3, size: 24, color: "white", text: "Good" },
    ];
  
    var legendDataType = [
      { type: "Nightmare", size: 25, color: "white", text: "Nightmare" },
      { type: "Pleasant", size: 25, color: "white", text: "Pleasant" },
      { type: "Bizarre", size: 25, color: "white", text: "Bizarre" },
      { type: "Forgotten", size: 25, color: "white", text: "Forgotten" },
      { type: "Neutral", size: 25, color: "white", text: "Neutral" },
      { type: "Reoccuring", size: 25, color: "white", text: "Reoccuring" },
    ];
  
    var legendDataMood = [
      { mood: "Happy", image: "assets/emojis/Happy.png"},
      { mood: "Sad", image: "assets/emojis/Sad.png"},
      { mood: "Neutral", image: "assets/emojis/Neutral.png"},
      { mood: "Tired", image: "assets/emojis/Tired.png"},
      { mood: "Tense", image: "assets/emojis/Tense.png"},
      { mood: "Sensitive", image: "assets/emojis/Sensitive.png"}
    ];
  
    var legendItemSize = 50;
    var legendSpacing = 50;
    var xOffset = screen.width/2 + 100;
    var yOffset = 50;
  
    var svg = d3.select("#legendQuality")
      .append("svg")
      .attr("width", screen.width)
      .attr("height", 450);
  
      var legendItemsQuality = svg.selectAll('.legendItemQuality')
      .data(legendDataQuality)
      .enter()
      .append('g')
      .attr('class', 'legendItemQuality')
      .attr('transform', (d, i) => `translate(${xOffset + (legendItemSize + legendSpacing) * i}, ${yOffset})`);
  
    var legendItemsType = svg.selectAll('.legendItemType')
      .data(legendDataType)
      .enter()
      .append('g')
      .attr('class', 'legendItemType')
      .attr('transform', (d, i) => `translate(${xOffset + (legendItemSize + legendSpacing) * i}, ${yOffset + 100})`);
  
    var legendItemsMood = svg.selectAll('.legendItemMood')
      .data(legendDataMood)
      .enter()
      .append('g')
      .attr('class', 'legendItemMood')
      .attr('transform', (d, i) => `translate(${xOffset + (legendItemSize + legendSpacing) * i}, ${yOffset + 280})`);
  
    const cloudPaths = [
      "M28.736,9.38c0.155-0.602,0.247-1.229,0.247-1.88c0-4.143-3.357-7.5-7.5-7.5c-3.375,0-6.228,2.229-7.17,5.295C13.429,4.498,12.269,4,10.983,4C8.455,4,6.387,5.883,6.052,8.32C2.648,8.692,0,11.637,0,15.139C0,18.894,3.043,22,6.798,22c3.756,0,14.5,0,18.254,0c3.757,0,6.801-3.106,6.801-6.861C31.853,12.744,30.607,10.6,28.736,9.38z"
    ];
  
    legendItemsQuality
      .append("circle")
      .attr("cx", 0)
      .attr("cy", 50)
      .attr("r", d => d.size / 2)
      .style("fill", "white");
  
    legendItemsQuality.append("text")
      .style("fill", d => d.color)
      .style("font-size", "14px")
      .attr("x", 0)
      .attr("y", 80)
      .attr("text-anchor", "middle")
      .text(d => d.text);
  
    legendItemsType.append("path")
      .attr("d", cloudPaths.join(" "))
      .attr("transform", d => `translate(-15, 60) scale(${d.size / 25})`)
      .attr("class", d => `legendItemType ${d.type}`);
  
    legendItemsType.append("text")
      .style("fill", d => d.color)
      .style("font-size", "14px")
      .attr("x", 0)
      .attr("y", 100)
      .attr("text-anchor", "middle")
      .text(d => d.text);
  
    // Append a white circle for each mood item
    legendItemsMood.append("circle")
      .attr("cx", 0)
      .attr("cy", legendItemSize * 0.75 / 2)
      .attr("r", legendItemSize * 0.75 / 2)
      .style("fill", "white");
  
    // Append the image on top of the white circle
    legendItemsMood.append("image")
      .attr("xlink:href", d => d.image)
      .attr("x", -legendItemSize * 0.75 / 2)
      .attr("y", 0)
      .attr("width", legendItemSize * 0.75)
      .attr("height", legendItemSize * 0.75);
  
    // Add text labels below the images
    legendItemsMood.append("text")
      .style("fill", "white")
      .style("font-size", "14px")
      .attr("x", 0)
      .attr("y", legendItemSize + 10)
      .attr("text-anchor", "middle")
      .text(d => d.mood);
  
    // Title for Sleep Quality
    svg.append("text")
      .attr("x", screen.width/2 + 120)
      .attr("y", 60)
      .style("fill", "white")
      .style("font-size", "20px")
      .attr("text-anchor", "middle")
      .text("Sleep quality");
  
    // Title for Dream Type
    svg.append("text")
      .attr("x", screen.width/2 + 120)
      .attr("y", 180)
      .style("fill", "white")
      .style("font-size", "20px")
      .attr("text-anchor", "middle")
      .text("Dream type");
  
    // Title for Mood
    svg.append("text")
      .attr("x", screen.width/2 + 95)
      .attr("y", yOffset + 250)
      .style("fill", "white")
      .style("font-size", "20px")
      .attr("text-anchor", "middle")
      .text("Mood");
    });
  }