function getScores(){
    let input = prompt("Enter test scores separated by commas: ");
    if (input === null || input.trim() === ""){
        alert("No scores were entered.");
        return null;
    }
    return input.split(",").map(score => Number(score.trim()));
}
function calculateLow(scores){
    return Math.min(...scores);
}
function calculateHigh(scores){
    return Math.max(...scores);
}
function calculateAverage(scores){
    let total = scores.reduce((sum, score) => sum + score, 0);
    return (total / scores.length).toFixed(1);
}
function displayResults(scores){
    let low = calculateLow(scores);
    let high = calculateHigh(scores);
    let avg = calculateAverage(scores);

    alert(
        "Scores: " + scores.join(",") + "\n" +
        "Low Score: " + low + "\n" + 
        "High Score: " + high + "\n" +
        "Average Score: " + avg
    );
}

let scores = getScores();
if (scores !== null) {
    displayResults(scores);
}