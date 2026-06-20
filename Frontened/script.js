async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLanguage").value;
    const target = document.getElementById("targetLanguage").value;
    const btn = document.getElementById("translateBtn");

    if (text.trim() === "") {
        alert("Please enter text");
        return;
    }

    btn.innerText = "Translating...";
    btn.disabled = true;

    try {

        const response = await fetch("http://localhost:5000/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text,
                sourceLanguage: source,
                targetLanguage: target
            })
        });

        const data = await response.json();

        // Output textarea me show karo
        document.getElementById("translatedText").value =
            data.translatedText;

    } catch (error) {
        console.error(error);
        alert("Backend not connected");
    }

    btn.innerText = "Translate";
    btn.disabled = false;
}


// Copy Button
function copyText() {

    const text = document.getElementById("translatedText").value;

    if (!text.trim()) {
        alert("Nothing to copy");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => {
            alert("Copied successfully!");
        })
        .catch(err => {
            console.error(err);
            alert("Copy failed");
        });
}


// Speak Button
function speakText() {

    const text = document.getElementById("translatedText").value;

    if (!text.trim()) {
        alert("Nothing to speak");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const targetLanguage =
        document.getElementById("targetLanguage").value;

    // Language selection
    switch (targetLanguage) {
        case "hi":
            utterance.lang = "hi-IN";
            break;
        case "fr":
            utterance.lang = "fr-FR";
            break;
        case "es":
            utterance.lang = "es-ES";
            break;
        case "de":
            utterance.lang = "de-DE";
            break;
        default:
            utterance.lang = "en-US";
    }

    window.speechSynthesis.speak(utterance);
}


// Swap Languages
function swapLanguages() {

    const source = document.getElementById("sourceLanguage");
    const target = document.getElementById("targetLanguage");

    const temp = source.value;
    source.value = target.value;
    target.value = temp;
}