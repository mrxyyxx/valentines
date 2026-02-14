document.querySelectorAll(".song").forEach(card => {

    let offsetX, offsetY;
    let isDragging = false;

    card.addEventListener("mousedown", startDrag);
    card.addEventListener("touchstart", startDrag);

    function startDrag(e) {
        isDragging = true;
        card.style.cursor = "grabbing";
        const rect = card.getBoundingClientRect();

        offsetX = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
        offsetY = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

        document.addEventListener("mousemove", drag);
        document.addEventListener("touchmove", drag);
        document.addEventListener("mouseup", stopDrag);
        document.addEventListener("touchend", stopDrag);
    }

    function drag(e) {
        if (!isDragging) return;
        const x = (e.touches ? e.touches[0].clientX : e.clientX);
        const y = (e.touches ? e.touches[0].clientY : e.clientY);

        card.style.left = (x - offsetX) + "px";
        card.style.top = (y - offsetY) + "px";
    }

    function stopDrag() {
        isDragging = false;
        card.style.cursor = "grab";
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("touchmove", drag);
    }

});