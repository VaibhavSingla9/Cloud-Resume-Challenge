
async function updateVisitorCount() {
    try {
        const response = await fetch(
            "https://xsvgo96vcj.execute-api.ap-south-1.amazonaws.com/count"
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        document.getElementById("visitor-count").textContent =
            data.visitorCount;

    } catch (error) {
        console.error("Visitor counter error:", error);

        document.getElementById("visitor-count").textContent =
            "Unavailable";
    }
}

updateVisitorCount();