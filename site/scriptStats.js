function createStatsChart(name) {
    d3.csv("dreamData.csv").then(function(data) {

        // Filter data for a specific name
        var filteredData = data.filter(d => d.name === name);

        // Calculate the average of d.quality
        let totalQuality = 0;
        filteredData.forEach(d => {
            totalQuality += +d.quality; // Convert d.quality to number and add to total
        });
        let averageQuality = Math.round(totalQuality / filteredData.length); // Compute average and round to nearest whole number

        // Convert averageQuality from number to description
        let qualityDescription;
        switch (averageQuality) {
            case 1:
                qualityDescription = "Bad";
                break;
            case 2:
                qualityDescription = "Neutral";
                break;
            case 3:
                qualityDescription = "Good";
                break;
            default:
                qualityDescription = "No data"; // In case there are values other than 1, 2, or 3
        }

        // Count occurrences of each type and mood
        var typeCounts = {};
        var moodCounts = {};
        filteredData.forEach(d => {
            if (typeCounts[d.type]) {
                typeCounts[d.type]++;
            } else {
                typeCounts[d.type] = 1;
            }
            if (moodCounts[d.mood]) {
                moodCounts[d.mood]++;
            } else {
                moodCounts[d.mood] = 1;
            }
        });

        // Calculate total number of entries for this name
        var totalEntries = filteredData.length;

        // Convert counts to percentages and find the dream type with the highest percentage
        var maxType = { type: "", percentage: 0 };
        for (let type in typeCounts) {
            let percentage = (typeCounts[type] / totalEntries) * 100;
            if (percentage > maxType.percentage) {
                maxType.type = type;
                maxType.percentage = percentage;
            }
        }

        // Find the dream type with the minimum count
        var minType = Object.entries(typeCounts).reduce((a, b) => a[1] < b[1] ? a : b, [null, Infinity]);

        // Find the mood with the maximum count
        var maxMood = Object.entries(moodCounts).reduce((a, b) => a[1] > b[1] ? a : b, [null, 0]);

        // Define text content
        var textContent1 = `Out of ${totalEntries} dreams, ${name} had mostly ${maxType.type} dreams.`;
        var textContent2 = `The ${maxType.type} dreams were ${maxType.percentage.toFixed(2)}% of all their dreams.`;
        var textContent3 = `Their least common type of dream were ${minType[0]} dreams.`;
        var textContent4 = `${name}'s most common mood before going to bed was ${maxMood[0]}.`;
        var textContent5 = `The average quality of ${name}'s sleep was ${qualityDescription}.`;

        // Define SVG dimensions
        var width = 600, height = 360;

        // Select or append the SVG container
        var svg = d3.select("#statsChart").select("svg");
        if (svg.empty()) {
            svg = d3.select("#statsChart").append("svg")
                .attr("id", "statsSVG")
                .attr("width", width)
                .attr("height", height);
        }

        // Update or append the title text
        var title = svg.select("text.title");
        if (title.empty()) {
            title = svg.append("text")
                .attr("class", "title");
        }
        
        title.attr("x", width / 2)
            .attr("y", 60)
            .attr("id", "statsTitle")
            .text(name + "'s Dream Analysis");


        // Append or update the text elements
        var textData = [textContent1, textContent2, textContent3, textContent4, textContent5];
        var text = svg.selectAll("text.statsText").data(textData); // Use a class to differentiate

        text.enter().append("text")
            .attr("class", "statsText") // Add a class for other text elements
            .merge(text)
            .attr("x", width / 2)
            .attr("y", (d, i) => 100 + i * 50)
            .attr("dy", "0.35em")
            .text(d => d);

        text.exit().remove();
    });
}