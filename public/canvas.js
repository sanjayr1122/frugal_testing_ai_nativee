
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ROWS = 10;
const COLS = 10;

const CELL_WIDTH = canvas.width / COLS;
const CELL_HEIGHT = canvas.height / ROWS;

const COLORS = {
    inactive: "#808080",
    active: "#00C800",
    border: "#1f2937"
};

let activeCell = null;

let state = "LOADING";
let frameNumber = 0;

// Draw the grid
function drawGrid() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            const x = col * CELL_WIDTH;
            const y = row * CELL_HEIGHT;

            const isActive =
                activeCell !== null &&
                row === activeCell.row &&
                col === activeCell.col;

            ctx.fillStyle = isActive
                ? COLORS.active
                : COLORS.inactive;

            ctx.fillRect(
                x + 2,
                y + 2,
                CELL_WIDTH - 4,
                CELL_HEIGHT - 4
            );

            ctx.strokeStyle = COLORS.border;
            ctx.lineWidth = 2;

            ctx.strokeRect(
                x,
                y,
                CELL_WIDTH,
                CELL_HEIGHT
            );
        }
    }

    frameNumber++;
}

// Update application status
function updateStatus(newState) {

    state = newState;

    document.getElementById("appStatus").textContent =
        newState;
}

// Connect to WebSocket
const socket = new WebSocket("ws://localhost:8080");

socket.addEventListener("open", () => {

    console.log("WebSocket connected!");

    updateStatus("ACTIVE");

});

socket.addEventListener("message", (event) => {

    try {

        
const data = JSON.parse(event.data);

// Validate corrupted mathematical state
if (Object.prototype.hasOwnProperty.call(data, "balance")) {

    const balance = String(data.balance);

    // Accept only whole-number balance strings
    if (
    !/^-?\d+$/.test(balance) ||
    !Number.isSafeInteger(Number(balance))
) {

        const validationError = {
            name: "StateValidationError",
            code: "INVALID_BALANCE_FORMAT",
            field: "balance",
            received: data.balance,
            message: "Balance must be a valid whole-number string."
        };

        console.error(
            "STRUCTURED VALIDATION ERROR:",
            validationError
        );

        updateStatus("ERROR");
        return;
    }
}

if (data.type !== "GRID_UPDATE") {
    return;
}


        if (
            !Number.isInteger(data.row) ||
            !Number.isInteger(data.col) ||
            data.row < 0 ||
            data.row >= ROWS ||
            data.col < 0 ||
            data.col >= COLS
        ) {
            console.error("Invalid grid coordinates:", data);
            updateStatus("ERROR");
            return;
        }

        activeCell = {
            row: data.row,
            col: data.col
        };

        updateStatus("ACTIVE");

        drawGrid();

        console.log("Received update:", data);

    } catch (error) {

        console.error("Message parsing failed:", error);

        updateStatus("ERROR");
    }
});

socket.addEventListener("close", () => {

    console.log("WebSocket disconnected!");

    updateStatus("DISCONNECTED");

});

socket.addEventListener("error", (error) => {

    console.error("WebSocket error:", error);

    updateStatus("ERROR");

});

// Initial drawing
drawGrid();

// Testing information
window.canvasTestbed = {

    getState: () => state,

    getActiveCell: () => activeCell ? { ...activeCell } : null,

    getFrameNumber: () => frameNumber,

    getSocketState: () => socket.readyState

};
