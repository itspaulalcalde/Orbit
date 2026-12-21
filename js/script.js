// AOS

if (typeof AOS !== "undefined") {

    AOS.init({
        duration: 800,
        once: true
    });

}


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

// ECLIPSES POR AÑO

if ($("#eclipseCards").length > 0) {

    var eclipseApi = "https://aa.usno.navy.mil/api/eclipses/solar/year?year=";

    var firstYear = 1800;
    var lastYear = 2050;
    var eclipseToday = new Date();
    var eclipseYear = eclipseToday.getFullYear();

    function showEclipses(eclipses) {

        $("#eclipseCards").empty();

        if (eclipses.length === 0) {

            $("#eclipseStatus").text("NO SOLAR ECLIPSES FOUND IN " + eclipseYear);

        } else {

            $("#eclipseStatus").text("");

            for (var i = 0; i < eclipses.length; i++) {

                var eclipse = eclipses[i];

                var month = eclipse.month;
                var day = eclipse.day;

                if (month < 10) {
                    month = "0" + month;
                }

                if (day < 10) {
                    day = "0" + day;
                }

                var date = eclipse.year + "/" + month + "/" + day;

                var type = eclipse.event.split(" of ")[0];

                var card =
                    '<article class="eclipse-card">' +
                        '<p class="eclipse-card-date">' + date + '</p>' +
                        '<h3 class="eclipse-card-type">' + type + '</h3>' +
                    '</article>';

                $("#eclipseCards").append(card);
            }

            $("#eclipseCards").hide().fadeIn(400);
        }
    }

    function loadEclipses() {

        $("#eclipseCards").empty();
        $("#eclipseStatus").text("LOADING ECLIPSES...");

        fetch(eclipseApi + eclipseYear)
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                console.log(data);    
                showEclipses(data.eclipses_in_year);
            })
            .catch(function () {       
                $("#eclipseStatus").text("COULD NOT LOAD THE ECLIPSES. TRY AGAIN LATER.");
            });
    }


    var yearsHtml = "";

    for (var year = firstYear; year <= lastYear; year++) {
        yearsHtml = yearsHtml + "<li>" + year + "</li>";
    }

    $("#eclipseYearList").html(yearsHtml);

    $("#eclipseYearList li").eq(eclipseYear - firstYear).addClass("eclipse-year-selected");
    $("#eclipseYearButton").text(eclipseYear);

    $("#eclipseYearButton").on("click", function () {

        $("#eclipseYearList").stop(true, true).slideToggle(200);

        $(this).toggleClass("abierto");

        $(this).attr("aria-expanded", $(this).hasClass("abierto"));

        $("#eclipseYearList").scrollTop((eclipseYear - firstYear - 1) * 34);

    });

    $("#eclipseYearList li").on("click", function () {

        eclipseYear = Number($(this).text());

        $("#eclipseYearList li").removeClass("eclipse-year-selected");
        $(this).addClass("eclipse-year-selected");

        $("#eclipseYearButton").text(eclipseYear);

        $("#eclipseYearList").slideUp(200);
        $("#eclipseYearButton").removeClass("abierto");
        $("#eclipseYearButton").attr("aria-expanded", "false");

        loadEclipses();

    });

    loadEclipses();

}



// MOON PHASES 
if ($("#hoyFase").length > 0) {


    // PASO 1: VARIABLES

    var urlApi = "https://aa.usno.navy.mil/api/";
    var coordenadas = "40.42,-3.70";      

   
    var fechaActual = new Date();
    var anioHoy = fechaActual.getFullYear();
    var mesHoy = fechaActual.getMonth() + 1;     
    var diaHoy = fechaActual.getDate();

    var anioVista = anioHoy;
    var mesVista = mesHoy;

    var fechaElegida = null;

 
    var datosFase = {
        "New Moon":      { iluminacion: 0,   edad: 0 },
        "First Quarter": { iluminacion: 50,  edad: 7.4 },
        "Full Moon":     { iluminacion: 100, edad: 14.8 },
        "Last Quarter":  { iluminacion: 50,  edad: 22.1 }
    };

    var nombresMes = [
        "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
        "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
    ];


    // PASO 2: FUNCIONES PEQUEÑAS

    function formatoFecha(anio, mes, dia) {
        return anio + "/" + mes + "/" + dia;
    }


    function lunaHtml(iluminacion, fase) {


        var creciente = (fase.indexOf("Waxing") !== -1 || fase === "First Quarter");

        var lado = 1;

        if (creciente === false) {
            lado = -1;
        }

        var k = 1 - 2 * (iluminacion / 100);

        var puntos = [
            "50% 0%",
            (50 + 60 * lado) + "% 0%",
            (50 + 60 * lado) + "% 100%",
            "50% 100%"
        ];

        for (var grados = 90; grados >= -90; grados = grados - 5) {

            var radianes = grados * Math.PI / 180;

            var x = lado * k * Math.cos(radianes);
            var y = Math.sin(radianes);

            puntos.push(
                (50 + 50 * x).toFixed(1) + "% " +
                (50 + 50 * y).toFixed(1) + "%"
            );
        }

        var recorte = "polygon(" + puntos.join(", ") + ")";

        return '<div class="luna__sombra"></div>' +
               '<div class="luna__brillo">' +
                   '<div class="luna__luz" style="-webkit-clip-path: ' + recorte +
                   '; clip-path: ' + recorte + ';"></div>' +
               '</div>';
    }


    // PASO 3: FUNCIÓN QUE LLAMA A LA API

    function llamarApi(ruta, cuandoLlegue) {

        $.getJSON(urlApi + ruta, function (datos) {

            console.log(ruta, datos);      
            cuandoLlegue(datos);

        }).fail(function () {

            console.log("Error al llamar a la API: " + ruta);
            $("#errorLunar").text("COULD NOT LOAD THE MOON DATA. TRY AGAIN LATER.");

        });

    }


    // PASO 4: FASE, ILUMINACIÓN Y EDAD DE UN DÍA 

    function consultarDia(anio, mes, dia, cuandoTermine) {

        // LLAMADA 1: fase e iluminación de ese día
        var rutaDia = "rstt/oneday?date=" + anio + "-" + mes + "-" + dia +
                      "&coords=" + coordenadas;

        llamarApi(rutaDia, function (datosDia) {

            var info = datosDia.properties.data;

            var fase = info.curphase;                       
            var iluminacion = parseFloat(info.fracillum);   

            // LLAMADA 2: la edad es el tiempo desde la última luna nueva
            var desde = new Date(anio, mes - 1, dia - 30);

            var rutaFases = "moon/phases/date?date=" +
                            desde.getFullYear() + "-" +
                            (desde.getMonth() + 1) + "-" +
                            desde.getDate() + "&nump=8";

            llamarApi(rutaFases, function (datosFases) {

                var referencia = Date.UTC(anio, mes - 1, dia, 12, 0);   
                var ultimaNueva = 0;
                var lista = datosFases.phasedata;


                for (var i = 0; i < lista.length; i++) {

                    if (lista[i].phase === "New Moon") {

                        var hora = lista[i].time.split(":");

                        var momento = Date.UTC(
                            lista[i].year,
                            lista[i].month - 1,
                            lista[i].day,
                            Number(hora[0]),
                            Number(hora[1])
                        );

                        if (momento <= referencia) {
                            ultimaNueva = momento;
                        }
                    }
                }

                var edad = ((referencia - ultimaNueva) / 86400000).toFixed(1);

                cuandoTermine(fase, iluminacion, edad);

            });

        });

    }

    

    // PASO 5: LA LUNA PRINCIPAL 

    var peticionActual = 0;    

    function pintarLunaPrincipal(anio, mes, dia) {

        peticionActual = peticionActual + 1;
        var numero = peticionActual;

        consultarDia(anio, mes, dia, function (fase, iluminacion, edad) {

            if (numero !== peticionActual) {
                return;
            }

            $("#hoyFecha").text("MOON PHASE · " + formatoFecha(anio, mes, dia));
            $("#hoyFase").text(fase);
            $("#hoyIluminacion").text(iluminacion + "%");
            $("#hoyEdad").text(edad + " DAYS");
            $("#hoyLuna").html(lunaHtml(iluminacion, fase));

        });
    }

    // Al cargar: la luna de hoy
    pintarLunaPrincipal(anioHoy, mesHoy, diaHoy);


    // PASO 6: FECHA DE NACIMIENTO 
    $("#botonTrace").on("click", function () {

        if (fechaElegida === null) {
            $("#errorLunar").text("PICK A DATE IN THE CALENDAR FIRST.");
            return;
        }

        $("#errorLunar").text("");

        var anio = fechaElegida.anio;
        var mes = fechaElegida.mes;
        var dia = fechaElegida.dia;

        consultarDia(anio, mes, dia, function (fase, iluminacion, edad) {

            $("#nacFecha").text(formatoFecha(anio, mes, dia));
            $("#nacFase").text(fase);
            $("#nacDatos").text("ILLUMINATION: " + iluminacion + "% · AGE: " + edad + " DAYS");
            $("#nacLuna").html(lunaHtml(iluminacion, fase));

            $("#tarjetaNacimiento").fadeIn(400);

        });

    });


    // PASO 7: PRÓXIMAS FASES (a partir de hoy)

    var rutaProximas = "moon/phases/date?date=" + anioHoy + "-" + mesHoy + "-" + diaHoy +
                       "&nump=8";

    llamarApi(rutaProximas, function (datos) {

        var lista = datos.phasedata;
        var html = "";

        for (var i = 0; i < lista.length; i++) {

            var f = lista[i];
            var extra = datosFase[f.phase];

            html += '<div class="lunar-tarjeta" data-aos="fade-up" data-aos-delay="' + (i * 100) + '">' +
                        '<div class="lunar-tarjeta__fila">' +
                            '<div class="luna" role="img" aria-label="' + f.phase + '">' +
                                lunaHtml(extra.iluminacion, f.phase) +
                            '</div>' +
                            '<div>' +
                                '<p class="lunar-tarjeta__fecha">' + formatoFecha(f.year, f.month, f.day) + '</p>' +
                                '<h3>' + f.phase + '</h3>' +
                                '<p class="lunar-tarjeta__datos">ILLUMINATION: ' + extra.iluminacion +
                                '% · AGE: ' + extra.edad + ' DAYS</p>' +
                            '</div>' +
                        '</div>' +
                    '</div>';
        }

        $("#listaProximas").html(html);

        if (typeof AOS !== "undefined") {
        AOS.refresh();
}

    });


    // PASO 8: CALENDARIO INTERACTIVO

    function dibujarCalendario() {

        $("#calMes").text(nombresMes[mesVista - 1]);
        $("#calAnio").val(anioVista);

        var primerDia = new Date(anioVista, mesVista - 1, 1).getDay();   
        var huecos = (primerDia + 6) % 7;                                
        var totalDias = new Date(anioVista, mesVista, 0).getDate();      

        var html = "";

        // Huecos vacíos antes del día 1
        for (var h = 0; h < huecos; h++) {
            html += '<span class="cal-vacio"></span>';
        }

        // Los días del mes
        for (var d = 1; d <= totalDias; d++) {

            var clases = "cal-dia";

            // Hoy
            if (d === diaHoy && mesVista === mesHoy && anioVista === anioHoy) {
                clases += " cal-hoy";
            }

            // Día elegido
            if (fechaElegida !== null &&
                fechaElegida.dia === d &&
                fechaElegida.mes === mesVista &&
                fechaElegida.anio === anioVista) {
                clases += " cal-elegido";
            }

            html += '<span class="' + clases + '">' + d + '</span>';
        }

        $("#calDias").html(html);


     
        $(".cal-dia").on("click", function () {

            var dia = Number($(this).text());

            fechaElegida = { anio: anioVista, mes: mesVista, dia: dia };

            $("#birth-date").val(formatoFecha(anioVista, mesVista, dia));
            $("#errorLunar").text("");

            $(".cal-dia").removeClass("cal-elegido");
            $(this).addClass("cal-elegido");

            pintarLunaPrincipal(anioVista, mesVista, dia);

            window.location.hash = "hoy";

        });


      
        var anioPedido = anioVista;
        var mesPedido = mesVista;

        var rutaMes = "moon/phases/date?date=" + anioPedido + "-" + mesPedido + "-1&nump=6";

        llamarApi(rutaMes, function (datos) {

            if (anioPedido !== anioVista || mesPedido !== mesVista) {
                return;
            }

            var lista = datos.phasedata;

            for (var i = 0; i < lista.length; i++) {

                if (Number(lista[i].month) === mesPedido) {
                    $("#calDias .cal-dia").eq(Number(lista[i].day) - 1).addClass("cal-fase");
                }
            }

        });
    }


    var opcionesAnio = "";

    for (var a = 1900; a <= 2100; a++) {
        opcionesAnio += '<option value="' + a + '">' + a + '</option>';
    }

    $("#calAnio").html(opcionesAnio);

    $("#calAnio").on("change", function () {
        anioVista = Number($(this).val());
        dibujarCalendario();
    });


    // Flecha: mes anterior
    $("#calAnterior").on("click", function () {

        mesVista = mesVista - 1;

        if (mesVista < 1) {
            mesVista = 12;
            anioVista = anioVista - 1;
        }

        if (anioVista < 1900) {
            anioVista = 1900;
            mesVista = 1;
        }

        dibujarCalendario();
    });


    // Flecha: mes siguiente
    $("#calSiguiente").on("click", function () {

        mesVista = mesVista + 1;

        if (mesVista > 12) {
            mesVista = 1;
            anioVista = anioVista + 1;
        }

        if (anioVista > 2100) {
            anioVista = 2100;
            mesVista = 12;
        }

        dibujarCalendario();
    });


    dibujarCalendario();

}




