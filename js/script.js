
// ACORDEÓN

if (typeof jQuery !== "undefined") {

    $(".acordeon__titulo").on("click", function() {

        var contenido = $(this).next();

        contenido.stop(true, true).slideToggle(300);

        $(this).toggleClass("abierto");

        $(this).attr(
            "aria-expanded",
            $(this).hasClass("abierto")
        );

    });

}




// MOON PHASES

if (typeof jQuery !== "undefined") {

    // Variables

    var botonCalendar = $(".calendar-btn");
    var calendario = $(".calendar-content");
    var fechaNacimiento = $("#birth-date");


    // Desplegar calendario

    botonCalendar.on("click", function() {

        calendario.stop(true, true).slideToggle(300);

        $(this).toggleClass("abierto");

        $(this).attr(
            "aria-expanded",
            $(this).hasClass("abierto")
        );

    });




// SOLAR ECLIPSE 

const eclipseRange = document.getElementById("eclipseRange");

if (eclipseRange) {

    const eclipseMoon = document.getElementById("moon");
    const eclipseGlow = document.getElementById("sunGlow");

    const darkeningText = document.getElementById("darkening");
    const eclipseTypeText = document.getElementById("eclipseType");
    const magnitudeText = document.getElementById("magnitude");

    const sunRadius = 82;
    const moonRadius = 84;


    // Calcular superficie cubierta

    function calculateOverlap(distance) {

        const r1 = sunRadius;
        const r2 = moonRadius;

        if (distance >= r1 + r2) return 0;

        if (distance <= Math.abs(r1 - r2)) {
            return Math.PI * Math.min(r1, r2) ** 2;
        }

        const part1 = r1 * r1 * Math.acos(
            (distance ** 2 + r1 ** 2 - r2 ** 2) /
            (2 * distance * r1)
        );

        const part2 = r2 * r2 * Math.acos(
            (distance ** 2 + r2 ** 2 - r1 ** 2) /
            (2 * distance * r2)
        );

        const triangle = 0.5 * Math.sqrt(
            (-distance + r1 + r2) *
            (distance + r1 - r2) *
            (distance - r1 + r2) *
            (distance + r1 + r2)
        );

        return part1 + part2 - triangle;
    }


    // Actualizar eclipse

    function updateEclipse() {

        const value = Number(eclipseRange.value);

        const moonX = (value / 100) * 205;

        eclipseMoon.style.transform =
            `translate(calc(-50% + ${moonX}px), -50%)`;

        const distance = Math.abs(moonX);

        const overlap = calculateOverlap(distance);

        const sunArea = Math.PI * sunRadius ** 2;

        const darkening = Math.round(
            (overlap / sunArea) * 100
        );

        const magnitude = Math.max(
            0,
            (sunRadius + moonRadius - distance) /
            (2 * sunRadius)
        );

        let eclipseType = "NO ECLIPSE";

        if (overlap > 0) {
            eclipseType = "PARTIAL ECLIPSE";
        }

        if (distance + sunRadius <= moonRadius) {
            eclipseType = "TOTAL ECLIPSE";
        }

        darkeningText.textContent = darkening + "%";

        eclipseTypeText.textContent = eclipseType;

        magnitudeText.textContent = magnitude.toFixed(2);

        eclipseGlow.style.opacity =
            darkening > 0 ? "1" : "0";
    }


    eclipseRange.addEventListener("input", updateEclipse);

    updateEclipse();

}

    


    // CALENDARIO

    var hoy = new Date();

    var fechaMaxima =
        hoy.getFullYear() + "-" +
        String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoy.getDate()).padStart(2, "0");

    fechaNacimiento.attr("max", fechaMaxima);


    fechaNacimiento.on("change", function() {

        var fechaSeleccionada = $(this).val();

        console.log(fechaSeleccionada);

    });

}

// TRAGALUZ 

if ($("#skylightSpot").length > 0) {

    var skylightSpot = $("#skylightSpot");
    var room = $("#skylightRoom");
    var sky = $("#skylightSky");
    var sun = $("#skylightSun");
    var arrows = $("#skylightArrows");
    var beam = $("#lightBeam");

    var t= 1 / 8;
    var direction =1;
    var dragging = false;
    var lastX = 0;

    function sunX(t) {
        return sky.width() * (0.5 - Math.cos(Math.PI * t) * 0.48);
    }

    function sunY(t) {
        return sky.height() * (0.66 - Math.sin(Math.PI * t) * 0.5);
    }

    function updateSkylight() {

        var x = sunX(t);
        var y = sunY(t);


        sun.css("left" , x + "px");
        sun.css("top" , y + "px");
        
        var angle = Math.atan2(sunY(t + 0.01) - y, sunX(t + 0.01) - x) * 180 / Math.PI;
        
        if (direction === -1) {
            angle = angle + 180; 
        }
        
        arrows.css("transform", "rotate(" + angle + "deg)");
        
        
        var altitude =Math.sin(Math.PI * t) * 90;
        var light =Math.sin(altitude * Math.PI / 180);
        
        var tilt = 90 - altitude;
        
        if (t > 0.5) {
            tilt = -tilt;
        }
        
        if (tilt > 65) {
            tilt = 65;
        }
        
        if (tilt < -65) {
            tilt = -65;
        }
        
        beam.css("transform", "skewX(" + tilt + "deg)");
        beam.css("opacity", light);
        
        
        room.css("filter", "brightness(" + (0.55 + light * 0.45) +")");
    }
    
    skylightSpot.on("pointerdown", function (event) {
        dragging = true;
        lastX = event.clientX;
        skylightSpot.addClass("dragging");
        skylightSpot.addClass("touched");     
    });

    $(window).on("pointermove", function (event) {

        if (dragging === true) {

            var move = event.clientX - lastX;
            lastX = event.clientX;

            if (move > 0) {
                direction = 1;
            }

            if (move < 0) {
                direction = -1;
            }

            
            t = t + move / sky.width();

            if (t < 0) {
                t = 0;
            }

            if (t > 1) {
                t = 1;
            }

            updateSkylight();
        }

    });

    function stopDragging() {
        dragging = false;
        skylightSpot.removeClass("dragging");
    }

    $(window).on("pointerup", stopDragging);
    $(window).on("pointercancel", stopDragging);

    $(window).on("resize", updateSkylight);

    updateSkylight();

}



