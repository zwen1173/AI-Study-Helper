function searchWord() {

    const word = document.getElementById("wordInput").value.toLowerCase();

    const dictionary = {

        "apple": {
            korean: "사과",
            example: "I eat an apple every day."
        },

        "book": {
            korean: "책",
            example: "This book is very interesting."
        },

        "computer": {
            korean: "컴퓨터",
            example: "I use my computer for studying."
        },

        "student": {
            korean: "학생",
            example: "She is a university student."
        },

        "teacher": {
            korean: "선생님",
            example: "Our teacher is very kind."
        }

    };

    const result = document.getElementById("result");

    if (dictionary[word]) {

        result.innerHTML =
            `
            <h3>📖 Search Result</h3>
            <p><b>🇬🇧 English:</b> ${word}</p>
            <p><b>🇰🇷 Korean:</b> ${dictionary[word].korean}</p>
            <p><b>💡 Example:</b><br>${dictionary[word].example}</p>
            `;

    } else {

        result.innerHTML =
            `
            <h3>❌ Word Not Found</h3>
            <p>Please try another word.</p>
            `;

    }

}

function fillWord(word) {
    document.getElementById("wordInput").value = word;
}