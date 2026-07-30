function addNote() {

    let text = document.getElementById("noteText").value;

    if (text === "") {
        alert("Please write something!");
        return;
    }

    let note = document.createElement("div");
    note.className = "note";

    note.innerHTML = `
        <p>${text}</p>
        <button onclick="deleteNote(this)">Delete</button>
    `;

    document.getElementById("notes").appendChild(note);

    document.getElementById("noteText").value = "";
}

function deleteNote(button) {
    button.parentElement.remove();
}