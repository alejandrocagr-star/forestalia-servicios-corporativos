
const casos = [
    {
        tema: "Procesos corporativos",
        pregunta: "Una solicitud urgente de contratación llega con el visto bueno verbal de Dirección, pero sin validación de requisitos ni registro. ¿Cómo actuar?",
        opciones: [
            "Ejecutar la contratación y registrar el visto bueno al cierre del mes.",
            "Registrar la solicitud y ejecutar con la aprobación verbal disponible.",
            "Validar requisitos, obtener aprobación y registrar la actuación.",
            "Solicitar confirmación al proveedor y archivar su respuesta."
        ],
        correcta: 2,
        explicaciones: [
            "La urgencia no elimina los controles previos.",
            "Registrar no sustituye la validación ni la aprobación formal.",
            "Integra validación, autorización y evidencia antes de ejecutar.",
            "El proveedor no sustituye la autorización interna."
        ]
    },
    {
        tema: "RR. HH. y relaciones laborales",
        pregunta: "Un empleado finaliza su relación laboral hoy, pero su responsable pide mantener su cuenta activa una semana para consultar documentación. ¿Qué procede?",
        opciones: [
            "Revocar el acceso y transferir la documentación por vía autorizada.",
            "Mantener la cuenta activa con cambio de contraseña por IT.",
            "Limitar la cuenta al correo y revisar su actividad diariamente.",
            "Conservar los permisos hasta que el responsable confirme el traspaso."
        ],
        correcta: 0,
        explicaciones: [
            "Protege la información y permite un traspaso controlado.",
            "Mantener una identidad de baja genera riesgos de acceso.",
            "La monitorización no sustituye la revocación de accesos.",
            "El traspaso no justifica retrasar la baja de permisos."
        ]
    },
    {
        tema: "PRL y Sistema Integrado de Gestión",
        pregunta: "Un contratista debe iniciar trabajos hoy. Falta acreditar una formación preventiva exigible para la tarea, aunque asegura haberla realizado. ¿Qué decisión corresponde?",
        opciones: [
            "Autorizar el inicio con supervisión directa del responsable.",
            "Aceptar una declaración del contratista y revisar al finalizar.",
            "Permitir la tarea si firma el registro de acceso a instalaciones.",
            "Posponer la tarea hasta verificar el requisito y dejar constancia."
        ],
        correcta: 3,
        explicaciones: [
            "La supervisión no acredita el requisito pendiente.",
            "Una declaración no sustituye la acreditación exigible.",
            "El registro de acceso no acredita formación preventiva.",
            "Evita iniciar trabajos sin verificar el requisito preventivo."
        ]
    },
    {
        tema: "IT y seguridad de la información",
        pregunta: "Se envía por error un fichero de empleados a un destinatario externo. Este confirma que lo ha eliminado. ¿Qué debe hacerse?",
        opciones: [
            "Archivar la confirmación y cerrar el asunto sin abrir incidencia.",
            "Comunicar el incidente a IT y DPO y conservar las evidencias.",
            "Esperar a confirmar si el destinatario abrió el documento.",
            "Solicitar una declaración de confidencialidad y cerrar el envío."
        ],
        correcta: 1,
        explicaciones: [
            "La eliminación declarada no descarta una brecha.",
            "Permite evaluar el riesgo y las obligaciones aplicables.",
            "Esperar retrasa la evaluación y la respuesta.",
            "La declaración no sustituye la gestión del incidente."
        ]
    },
    {
        tema: "Gestión documental y garantías",
        pregunta: "Existen dos versiones de una garantía contractual en carpetas distintas. La más reciente no tiene aprobación registrada y vence pronto. ¿Qué hacer?",
        opciones: [
            "Validar la versión con su responsable y revisar vigencia y archivo.",
            "Usar la versión más reciente y actualizar el registro de garantías.",
            "Mantener ambas versiones disponibles hasta la próxima auditoría.",
            "Usar la versión aprobada sin revisar los cambios posteriores."
        ],
        correcta: 0,
        explicaciones: [
            "Resuelve la incertidumbre sobre versión, aprobación y vencimiento.",
            "La fecha no demuestra que la versión esté autorizada.",
            "Mantener ambas sin control favorece errores de uso.",
            "Ignora posibles cambios relevantes y el riesgo de vencimiento."
        ]
    },
    {
        tema: "Pagos y controles internos",
        pregunta: "Un proveedor habitual solicita por correo cambiar su cuenta bancaria para un pago urgente. La factura y el importe coinciden. ¿Cómo proceder?",
        opciones: [
            "Confirmar el cambio respondiendo al mismo correo recibido.",
            "Ejecutar el pago si el responsable valida la factura original.",
            "Suspender el pago y verificar el cambio por un canal independiente.",
            "Actualizar la cuenta y solicitar confirmación tras la transferencia."
        ],
        correcta: 2,
        explicaciones: [
            "El mismo canal podría estar comprometido.",
            "Validar la factura no acredita la nueva cuenta bancaria.",
            "Reduce el riesgo de fraude antes de autorizar el pago.",
            "La comprobación posterior no evita una transferencia fraudulenta."
        ]
    },
    {
        tema: "Canal interno e incidentes",
        pregunta: "Un compañero detecta indicios de pagos irregulares, pero no dispone de pruebas concluyentes. ¿Cuál es la actuación adecuada?",
        opciones: [
            "Consultar a los implicados para contrastar sus versiones.",
            "Comunicar los hechos por el canal habilitado y preservar evidencias.",
            "Esperar a disponer de pruebas suficientes para demostrar el fraude.",
            "Compartir los documentos con el equipo para valorar la sospecha."
        ],
        correcta: 1,
        explicaciones: [
            "Puede comprometer la confidencialidad y la investigación.",
            "Permite evaluar indicios de buena fe sin investigar por cuenta propia.",
            "No se exige demostrar el fraude antes de comunicar indicios.",
            "Difundir documentos puede vulnerar la confidencialidad."
        ]
    },
    {
        tema: "Checklist de Dirección y Servicios Corporativos",
        pregunta: "Antes de cerrar un proceso se detecta que un pago está aprobado, pero falta evidencia de recepción del servicio y existe una alerta pendiente. ¿Qué hacer?",
        opciones: [
            "Cerrar el proceso y registrar las carencias como mejora futura.",
            "Cerrar la parte financiera y trasladar la alerta al siguiente periodo.",
            "Solicitar una confirmación verbal y conservar la factura aprobada.",
            "Mantener abierto el proceso, resolver la alerta y completar evidencias."
        ],
        correcta: 3,
        explicaciones: [
            "La mejora futura no resuelve las carencias actuales.",
            "La alerta pendiente impide un cierre suficientemente controlado.",
            "La confirmación verbal no aporta evidencia suficiente de recepción.",
            "Asegura trazabilidad, resolución de alertas y cierre verificable."
        ]
    }
];

const letras = ["A", "B", "C", "D"];

let casoActual = 0;
let aciertos = 0;
let respondido = false;

const inicio = document.getElementById("inicio");
const juego = document.getElementById("juego");
const final = document.getElementById("final");

const botonComenzar = document.getElementById("comenzar");
const botonSiguiente = document.getElementById("siguiente");
const botonReiniciar = document.getElementById("reiniciar");

const contador = document.getElementById("contador");
const puntuacion = document.getElementById("puntuacion");
const progreso = document.getElementById("progreso");

const numeroCaso = document.getElementById("numero-caso");
const tema = document.getElementById("tema");
const pregunta = document.getElementById("pregunta");
const opciones = document.getElementById("opciones");

const resolucion = document.getElementById("resolucion");
const resultadoRespuesta = document.getElementById("resultado-respuesta");
const respuestaCorrecta = document.getElementById("respuesta-correcta");
const explicaciones = document.getElementById("explicaciones");

botonComenzar.addEventListener("click", comenzarReto);
botonSiguiente.addEventListener("click", siguienteCaso);
botonReiniciar.addEventListener("click", reiniciarReto);

function comenzarReto() {
    casoActual = 0;
    aciertos = 0;

    inicio.classList.add("oculto");
    final.classList.add("oculto");
    juego.classList.remove("oculto");

    mostrarCaso();
}

function mostrarCaso() {

    respondido = false;

    const caso = casos[casoActual];

    contador.textContent =
        `Caso ${casoActual + 1} de ${casos.length}`;

    puntuacion.textContent =
        `Aciertos: ${aciertos}`;

    progreso.style.width =
        `${(casoActual / casos.length) * 100}%`;

    numeroCaso.textContent =
        `CASO PRÁCTICO ${String(casoActual + 1).padStart(2, "0")}`;

    tema.textContent = caso.tema;
    pregunta.textContent = caso.pregunta;

    opciones.innerHTML = "";
    explicaciones.innerHTML = "";

    resolucion.classList.add("oculto");
    botonSiguiente.classList.add("oculto");

    caso.opciones.forEach((texto, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";
        boton.type = "button";

        const letra = document.createElement("span");
        letra.className = "letra";
        letra.textContent = letras[indice];

        const contenido = document.createElement("span");
        contenido.textContent = texto;

        boton.appendChild(letra);
        boton.appendChild(contenido);

        boton.addEventListener("click", () => {
            comprobarRespuesta(indice);
        });

        opciones.appendChild(boton);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function comprobarRespuesta(indiceSeleccionado) {

    if (respondido) {
        return;
    }

    respondido = true;

    const caso = casos[casoActual];
    const botones = opciones.querySelectorAll(".opcion");

    botones.forEach((boton, indice) => {

        boton.disabled = true;

        if (indice === caso.correcta) {
            boton.classList.add("correcta");
        }

        if (
            indice === indiceSeleccionado &&
            indiceSeleccionado !== caso.correcta
        ) {
            boton.classList.add("incorrecta");
        }
    });

    if (indiceSeleccionado === caso.correcta) {

        aciertos++;

        resultadoRespuesta.textContent =
            "✓ ¡Respuesta correcta!";

        resultadoRespuesta.className =
            "acierto-texto";

    } else {

        resultadoRespuesta.textContent =
            "✗ Respuesta incorrecta";

        resultadoRespuesta.className =
            "error-texto";
    }

    puntuacion.textContent =
        `Aciertos: ${aciertos}`;

    progreso.style.width =
        `${((casoActual + 1) / casos.length) * 100}%`;

    respuestaCorrecta.textContent =
        `Respuesta correcta: ${letras[caso.correcta]}. ${caso.opciones[caso.correcta]}`;

    explicaciones.innerHTML = "";

    caso.explicaciones.forEach((texto, indice) => {

        const bloque = document.createElement("div");

        const esCorrecta = indice === caso.correcta;

        bloque.className =
            esCorrecta
                ? "explicacion bien"
                : "explicacion mal";

        const titulo = document.createElement("strong");

        titulo.textContent =
            `${esCorrecta ? "✓" : "✗"} Opción ${letras[indice]} — ${esCorrecta ? "Correcta" : "Incorrecta"}`;

        const contenido = document.createElement("div");

        contenido.textContent = texto;

        bloque.appendChild(titulo);
        bloque.appendChild(contenido);

        explicaciones.appendChild(bloque);
    });

    resolucion.classList.remove("oculto");

    botonSiguiente.textContent =
        casoActual === casos.length - 1
            ? "VER RESULTADO FINAL →"
            : "SIGUIENTE CASO →";

    botonSiguiente.classList.remove("oculto");

    resolucion.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function siguienteCaso() {

    if (!respondido) {
        return;
    }

    casoActual++;

    if (casoActual < casos.length) {
        mostrarCaso();
    } else {
        mostrarResultadoFinal();
    }
}

function mostrarResultadoFinal() {

    juego.classList.add("oculto");
    final.classList.remove("oculto");

    const porcentaje =
        Math.round((aciertos / casos.length) * 100);

    const errores =
        casos.length - aciertos;

    document.getElementById("porcentaje").textContent =
        `${porcentaje}%`;

    document.getElementById("resultado-final").textContent =
        `${aciertos} de ${casos.length} respuestas correctas`;

    document.getElementById("total-aciertos").textContent =
        aciertos;

    document.getElementById("total-errores").textContent =
        errores;

    let mensaje = "";

    if (porcentaje === 100) {

        mensaje =
            "¡Excelente! Has demostrado un dominio completo de los casos planteados y de los controles de Compliance aplicables a Servicios Corporativos.";

    } else if (porcentaje >= 75) {

        mensaje =
            "¡Muy buen trabajo! Has demostrado un conocimiento sólido de los principales riesgos y controles de Compliance.";

    } else if (porcentaje >= 50) {

        mensaje =
            "Buen esfuerzo. Conoces los conceptos principales, aunque todavía existen aspectos que conviene reforzar.";

    } else {

        mensaje =
            "Es recomendable revisar los contenidos de la formación y repetir el reto para reforzar tus conocimientos.";
    }

    document.getElementById("valoracion").textContent =
        mensaje;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function reiniciarReto() {

    casoActual = 0;
    aciertos = 0;
    respondido = false;

    final.classList.add("oculto");
    juego.classList.add("oculto");
    inicio.classList.remove("oculto");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
