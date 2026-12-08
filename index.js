let processOrder = ["developer", "stopbath", "fixer", "hypoclear", "water", "photoflo"];

let chemicalNames = {
    developer: "Developer",
    stopbath: "Stop Bath",
    fixer: "Fixer",
    hypoclear: "Hypo Clear",
    water: "Water",
    photoflo: "Photo Flo"
};
let liquidColors = {
    developer: "#f39a2b",
    stopbath: "#ee8fc8",
    fixer: "#f1b734",
    hypoclear: "#6a5fc1",
    water: "#7fd0f0",
    photoflo: "#a9b4f5"
};

let stepMessages = {
    developer: "Your image is appearing! Next, stop the development.",
    stopbath: "Development stopped. Now make the print permanent.",
    fixer: "The print is fixed and safe from light. Next, clear out the fixer.",
    hypoclear: "Fixer cleared. Now wash the print with water.",
    water: "Washed clean. Last step: Photo Flo so it dries without spots.",
    photoflo: "Your print is finished! Hang it up to dry."
};

let paperClasses = {
    developer: "developed",
    stopbath: "developed",
    fixer: "fixed",
    hypoclear: "fixed",
    water: "fixed",
    photoflo: "finished"
};

let paperReady = false;
let nextStep = 0;
let draggedStep = "";

$("#tank").on("click", function () {
    paperReady = true;
    $("#paper").addClass("exposed");
    $("#row-tank").addClass("done");
    $("#tank").prop("disabled", true);
    $("#result").text("Paper exposed. Drag the first chemical onto the tray.");
});

$(".chemical").on("dragstart", function (event) {
    draggedStep = $(this).data("step");
    event.originalEvent.dataTransfer.setData("text/plain", draggedStep);
});

$(".chemical").on("dragend", function () {
    draggedStep = "";
    $("#tray").removeClass("drag-over");
});

$("#tray").on("dragover", function (event) {
    event.preventDefault();
    $("#tray").addClass("drag-over");
});

$("#tray").on("dragleave", function () {
    $("#tray").removeClass("drag-over");
});

$("#tray").on("drop", function (event) {
    event.preventDefault();
    $("#tray").removeClass("drag-over");

    if (draggedStep == "") {
        return;
    }

    if (paperReady == false) {
        $("#result").text("There's no paper yet. Click the film tank first.");
        return;
    }

    if (nextStep >= processOrder.length) {
        $("#result").text("This print is already finished. Start a new print.");
        return;
    }

    let expected = processOrder[nextStep];

    if (draggedStep == expected) {
        useChemical(draggedStep);
    }
    else {
        $("#result").text("Not yet! " + chemicalNames[expected] + " comes first.");
        shakeBottle(draggedStep);
    }
});

function useChemical(step) {
    $("#liquid").css("background-color", liquidColors[step]);
    $("#paper").addClass(paperClasses[step]);
    $("#row-" + step).addClass("done");
    $("#" + step).addClass("used").attr("draggable", "false");
    $("#result").text(stepMessages[step]);
    nextStep = nextStep + 1;

    if (nextStep == processOrder.length) {
        $("#reset").show();
    }
}

function shakeBottle(step) {
    let bottle = $("#" + step);
    bottle.removeClass("wrong");
    setTimeout(function () {
        bottle.addClass("wrong");
    }, 10);
}

$("#reset").on("click", function () {
    paperReady = false;
    nextStep = 0;
    $("#paper").removeClass("exposed developed fixed finished");
    $("#liquid").css("background-color", "transparent");
    $("#process-list tr").removeClass("done");
    $(".chemical").removeClass("used wrong").attr("draggable", "true");
    $("#tank").prop("disabled", false);
    $("#reset").hide();
    $("#result").text("Click the film tank to begin.");
});

$(document).on("dragover drop", function (event) {
    event.preventDefault();
});
<<<<<<< HEAD

const images = [
  'images/img1.jpg',
  'images/img2.jpg',
  'images/img3.jpg',
  'images/img4.jpg',
  'images/img5.jpg',
  'images/img6.jpg',
  'images/img7.jpg',
  'images/img8.jpg',
  'images/img9.jpg',
  'images/img10.jpg'
];

const randomImage = images[
  Math.floor(Math.random() * images.length)
];

const overlay = document.createElement("div");

Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "9999",
});

const img = document.createElement ("img");

img.src = randomImage;

Object.assign(img.style, {
    objectFit: "contain",
    borderRadius: "12px",
});

overlay.appendChild(img);

overlay.addEventListener("click", () => {
    overlay.remove();
});

documet.body.appendChild(overlay);

document.addEventListener("keydown", (event) => {
    if (event.key === " ") {
        
    }
})
=======
>>>>>>> 2b03a1ac4c5156433ecbaba4aab2fcea71a03057
