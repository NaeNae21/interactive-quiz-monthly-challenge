document.getElementById("quiz-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const form = e.target;
    const answers = new FormData(form);
    const score = {};

    for (let [question, value] of answers.entries()) {
        score[value] = (score[value] || 0) + 1;
    }

    let topCharacters = [];
    let max = 0;

    for (let character in score) {
        if (score[character] > max) {
            topCharacters = [character];
            max = score[character];
        } else if (score[character] === max) {
            topCharacters.push(character);
        }
    }

    const resultText = {
        luke: "Luke Skywalker – You are brave, loyal, and never give up on your friends.",
        vader: "Darth Vader – You’re powerful, driven, and not afraid to use the dark side.",
        leia: "Leia Organa – You’re a natural leader who fights for justice.",
        yoda: "Yoda – Wise you are. The Force is strong with you.",
        han: "Han Solo – You’ve got charm, guts, and a soft spot under that tough exterior."
      };

    const characterNames = {
        luke: "Luke Skywalker",
        vader: "Darth Vader",
        leia: "Leia Organa",
        yoda: "Yoda",
        han: "Han Solo"
    }

    let resultMessage = "";

    if (topCharacters.length === 1) {
        resultMessage = resultText[topCharacters[0]];
    }

    if (topCharacters.length === 2) {
        resultMessage = `...a unique mix of ${characterNames[topCharacters[0]]} and ${characterNames[topCharacters[1]]}, a powerful combination!`
    }

    if (topCharacters.length === 5) {
        resultMessage = "...beyond labels — the Force flows uniquely through you."
    }

    document.getElementById('character-result').textContent = resultMessage || "A mystery character...";
    document.getElementById("result").style.display = "flex";
})