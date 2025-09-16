
d3.csv("dreamData.csv").then(function(data) {
  var defaultName = "Alexander";  // Set the default person's name for first load
  createLegendChart();            // Create the legend chart
  createStatsChart(defaultName);  // Create stats chart for the default name
  createBubbleChart(defaultName);  // Create bubble chart for the default name
  selectButton(defaultName);       // Highlight the corresponding button

///////////////////////////////////////////////////////////////////
// CLOUDS
///////////////////////////////////////////////////////////////////

  var typeCounts = {};
  data.forEach(function(d) {
      d.quality = +d.quality; 
      if (typeCounts[d.type]) {
          typeCounts[d.type]++;
      } else {
          typeCounts[d.type] = 10;
      }
  });

  var typeData = Object.keys(typeCounts).map(function(type) {
      return { type: type, count: typeCounts[type] };
  });

  var marginType = {top: 0, right: 80, bottom: 0, left: 80},
      widthType = screen.width - marginType.left - marginType.right,
      heightType = screen.height/3 + 20 - marginType.top - marginType.bottom;

    var customCoordinates = [
        { x: 330 , y: -14 }, //Pleasant
        { x: 750, y: 50 }, //Forgotten
        { x: 680, y: 10 }, //Reoccuring
        { x: 1000, y: 120 }, //Bizarre
        { x: 950, y: 50 }, //Nightmare
        { x: 125, y: 90 }, //Neutral
    ];
    
    // Make sure the number of coordinates matches the number of data points
    while (customCoordinates.length < typeData.length) {
        customCoordinates.push({ x: Math.random() * widthType, y: Math.random() * heightType });
    }

  // type count
  var svgType = d3.select("#chart")
      .append("svg")
      .attr("width", widthType + marginType.left + marginType.right)
      .attr("height", heightType + marginType.top + marginType.bottom)
      .append("g") 
      .attr( "transform","translate(" + marginType.left + "," + (marginType.top + 50) + ")"  ); 

      // cloud shape. can be replaced with another shape!!
  const cloudPaths = [
      "M28.736,9.38c0.155-0.602,0.247-1.229,0.247-1.88c0-4.143-3.357-7.5-7.5-7.5c-3.375,0-6.228,2.229-7.17,5.295C13.429,4.498,12.269,4,10.983,4C8.455,4,6.387,5.883,6.052,8.32C2.648,8.692,0,11.637,0,15.139C0,18.894,3.043,22,6.798,22c3.756,0,14.5,0,18.254,0c3.757,0,6.801-3.106,6.801-6.861C31.853,12.744,30.607,10.6,28.736,9.38z"
  ];    

  // Count the amount of each dream type
var dreamCounts = {};
data.forEach(function(d) {
    var type = d.type;
    if (dreamCounts[type]) {
        dreamCounts[type]++;
    } else {
        dreamCounts[type] = 1;
    }
});


  //clouds + add count
  var clouds = svgType.selectAll(".cloudGroup") // Select by class name for groups
  .data(typeData)
  .enter()
  .append("g") // Append a group element to hold both the cloud and the text
    .attr("class", "cloudGroup")
    .attr("transform", function (d, i) {
        var scale = d.count * 0.2; // Scale the cloud based on the count
        var coord = customCoordinates[i];
        //var x = i * 240 - widthType / 2;
        //var y = 0;
        return `translate(${coord.x}, ${coord.y}) scale(${scale})`;
      })
    .on("click", function(event, d) { // Add click event listener
        console.log("Cloud clicked:", d.type);
        highlightBubbles(d.type);
    });

    // Append the cloud shape to the group
    clouds.append("path")
        .attr("d", function(d) { return cloudPaths.join(' '); })
        .attr("class", function(d) { return "cloud " + d.type; }); // Add class to identify clouds

    // Append text to the group
    clouds.append("text")
        .attr("x", 16) // X coordinate of the text relative to the group
        .attr("y", 12) // Y coordinate of the text relative to the group
        .attr("dy", ".35em") // Vertical alignment for the text
        .attr("class", "cloud-text") // Apply the CSS class
        .text(function(d) { return d.type; }) // First line of text
    .append("tspan")
        .attr("x", 16) // X coordinate for the second line
        .attr("dy", "1.2em") // Vertical offset for the second line
        .text("dreams"); // Second line of text

///////////////////////////////////////////////////////////////////
// LINE GRAPH
///////////////////////////////////////////////////////////////////

  // Set dimensions and margins of the graph
  var margin = {top: 0, right: 50, bottom: 40, left: 200},
      width = screen.width - 70 - margin.left - margin.right,
      height = 400 - margin.top - margin.bottom;

  // Append SVG object to the body of the page
  var svg = d3.select("#chart")
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g") //group
      .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

  // Add X axis
  var x = d3.scaleBand()
      .range([ 0, width ])
      .domain(data.map(function(d) { return d.dateFilled; }))
      .padding(0.2);

  // Add Y axis
  var y = d3.scaleBand()
    .range([height, 0])
    .domain(data.map(function(d) { return d.name; }).sort().reverse()) // Reversing the sorted names
    .padding(0.1);

  // Define data array for names
  var names = y.domain();

  // Add horizontal lines for each name
  y.domain().forEach(function (name) {
    svg.append("line")
        .attr("y1", y(name) + y.bandwidth() / 2)
        .attr("y2", y(name) + y.bandwidth() / 2)
        .attr("x1", 0)
        .attr("x2", width)
        .style("stroke", "grey")
        .style("stroke-width", 0.5);
  });

  // Add horizontal lines for each name
  y.domain().forEach(function (name, index) {
    var line = svg.append("line")
        .attr("id", "line-" + name.replace(/\s/g, ''))
        .attr("y1", y(name) + y.bandwidth() / 2)
        .attr("y2", y(name) + y.bandwidth() / 2)
        .attr("x1", 0)
        .attr("x2", width)

    // Add the glowLine class to the first line
    if (index === 4) {
        line.classed("glowLine", true);
    } else {
        line.classed("glowLine", false);
    }
});

  // Add bubbles with conditional color
  svg.selectAll(".bubble")
  .data(data)
  .enter()
  .append("circle")
    .attr("cx", function(d) { return x(d.dateFilled) + x.bandwidth() / 2; }) // Center the bubble in the band
    .attr("cy", function(d) { return y(d.name) + y.bandwidth() / 2; }) // Center the bubble in the name band
    .attr("r", function(d) { return d.quality * 4; }) // Size multiplier
    .attr("class", function(d) { return "bubble " + d.type; }) // Apply the CSS class based on type
    .on("mouseover", mouseover) // Call tooltip functions
    .on("mousemove", mousemove)
    .on("mouseleave", mouseleave);
});

function highlightBubbles(type) {
    // Check if the clicked cloud is already selected
    var isSelected = d3.select('.cloud.' + type).classed("glowCloud");

    // If the cloud is clicked again, it will unhighlight
    if (isSelected && d3.select('.cloud.' + type).classed("glowCloud")) {
        d3.select('.cloud.' + type).classed("glowCloud", false);
        // Clear existing bubble selections
        d3.selectAll('.bubble')
            .attr("stroke", null)
            .attr("stroke-width", null)
            .classed("glow", false);
        d3.select("#bubbleChart").selectAll("circle").filter(function(d) { return d.data.type === type;})
          .attr("stroke", null)
          .attr("stroke-width", null)
          .classed("glow", false);
        return; // Exit the function early
    }

    // Clear existing selections
    d3.selectAll('.bubble')
        .attr("stroke", null)
        .attr("stroke-width", null)
        .classed("glow", false);
    d3.selectAll('.cloud')
        .classed("glowCloud", false);

    // Toggle cloud highlighting
    d3.select('.cloud.' + type)
        .classed("glowCloud", true);

    // Highlight bubbles of the selected type
    d3.selectAll('.bubble').filter(function(d) { return d.type === type; })
        .attr("stroke", "white")
        .attr("stroke-width", 0.1)
        .classed("glow", true);

    // Nodes
    d3.select("#bubbleChart").selectAll("circle")
        .attr("stroke", null)
        .attr("stroke-width", null)
        .classed("glow", false);

    d3.select("#bubbleChart").selectAll("circle").filter(function(d) { return d.data.type === type;})
        .attr("stroke", "white") 	
        .attr("stroke-width", 0.1)     
        .classed("glow", true);
}

///////////////////////////////////////////////////////////////////
// BUBBLE CHART
///////////////////////////////////////////////////////////////////
function createBubbleChart(name) {
  d3.csv("dreamData.csv").then(function(data) {
      var filteredData = data.filter(d => d.name === name);

      // Color mapping for different types
      const typeColors = {
          "Nightmare": "#ca7474",
          "Bizarre": "#c6c89c",
          "Pleasant": "#efd4a3",
          "Neutral": "#b6f0ef",
          "Forgotten": "#a79ab7",
          "Reoccuring": "#83a4ac"
      };

      const moodImages = {
          "Happy": "assets/emojis/Happy.png",
          "Sad": "assets/emojis/Sad.png",
          "Neutral": "assets/emojis/Neutral.png",
          "Tired": "assets/emojis/Tired.png",
          "Tense": "assets/emojis/Tense.png",
          "Sensitive": "assets/emojis/Sensitive.png"
      };

      var svgWidth = 700, svgHeight = 800;
      var pack = d3.pack()
                   .size([svgWidth - 50, svgHeight - 50])
                   .padding(10);

      var rootNode = d3.hierarchy({children: filteredData})
                       .sum(function(d) { return Math.pow(d.quality, 2) * 2; });

      var nodes = pack(rootNode).descendants();

      var svg = d3.select("#bubbleChart")
                  .html("")
                  .append("svg")
                  .attr("width", svgWidth)
                  .attr("height", svgHeight);

      var node = svg.selectAll(".node")
                    .data(nodes.slice(1))
                    .enter().append("g")
                    .attr("class", "node")
                    .attr("transform", function(d) { return "translate(" + d.x + "," + d.y + ")"; });

      node.append("circle")
          .attr("r", function(d) { return d.r; })
          .style("fill", function(d) { return typeColors[d.data.type]; })
          .on("mouseover", mouseover)  // Adding mouseover event
          .on("mousemove", mousemoveBubble)  // Adding mousemove event
          .on("mouseleave", mouseleave);  // Adding mouseleave event

      node.append("image")
          .attr("href", function(d) { return moodImages[d.data.mood]; })
          .attr("x", function(d) { return -d.r * 0.7; })
          .attr("y", function(d) { return -d.r * 0.7; })
          .attr("height", function(d) { return d.r * 1.4; })
          .attr("width", function(d) { return d.r * 1.4; })
          .on("mouseover", mouseover)  // Adding mouseover event
          .on("mousemove", mousemoveBubble)  // Adding mousemove event
          .on("mouseleave", mouseleave)  // Adding mouseleave event
  });
}
