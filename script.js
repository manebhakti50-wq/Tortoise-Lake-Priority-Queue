
let tortoises = [
    { name: "Tortoise 1", distance: 80, emoji: "🐢" },
    { name: "Tortoise 2", distance: 60, emoji: "🐢" },
    { name: "Tortoise 3", distance: 40, emoji: "🐢" },
    { name: "Tortoise 4", distance: 20, emoji: "🐢" }
];

function displayTrack() {
    const track = document.getElementById("track");
    track.innerHTML = "";

    tortoises.forEach((t, index) => {
        const row = document.createElement("div");
        row.className = "tortoise-row";

        row.innerHTML = `
            <span>${t.name}</span>
            <div class="lane">
                <span class="tortoise"
                    style="position:absolute; left:${100 - t.distance}%; transform:translateX(-50%);">
                    ${t.emoji}
                </span>
            </div>
            <span class="lake">🏞️</span>
        `;

        track.appendChild(row);
    });

    displayPriority();
}

function displayPriority() {
    const list = document.getElementById("priorityList");
    list.innerHTML = "";

    let sorted = [...tortoises].sort(
        (a, b) => a.distance - b.distance
    );

    sorted.forEach((t, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${index + 1}. ${t.name}
            - ${t.distance} units from lake
        `;

        list.appendChild(li);
    });
}

function moveTortoise() {
    const index = parseInt(
        document.getElementById("tortoiseSelect").value
    );

    if (tortoises[index].distance <= 0) {
        alert("This tortoise has already reached the lake!");
        return;
    }

    tortoises[index].distance = Math.max(
        0,
        tortoises[index].distance - 10
    );

    if (tortoises[index].distance === 0) {
        document.getElementById("winner").innerText =
            "🏆 " + tortoises[index].name + " reached the lake!";
    }

    displayTrack();
}

function swapTortoises() {
    const a = parseInt(document.getElementById("swapA").value);
    const b = parseInt(document.getElementById("swapB").value);

    if (a === b) {
        alert("Please select two different tortoises!");
        return;
    }

    let temp = tortoises[a].distance;

    tortoises[a].distance = tortoises[b].distance;
    tortoises[b].distance = temp;

    document.getElementById("winner").innerText =
        "🔄 Tortoise positions swapped!";

    displayTrack();
}

function resetGame() {
    tortoises = [
        { name: "Tortoise 1", distance: 80, emoji: "🐢" },
        { name: "Tortoise 2", distance: 60, emoji: "🐢" },
        { name: "Tortoise 3", distance: 40, emoji: "🐢" },
        { name: "Tortoise 4", distance: 20, emoji: "🐢" }
    ];

    document.getElementById("winner").innerText = "";

    displayTrack();
}

displayTrack();
