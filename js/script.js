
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

