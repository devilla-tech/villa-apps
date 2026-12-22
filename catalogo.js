const contenedor = document.getElementById("apps");
const buscador = document.getElementById("search");
const resultados = document.getElementById("results");

let plataformaActiva = "Todas";

function mostrarAplicaciones() {

    const busqueda = buscador.value.trim().toLowerCase();

    const filtradas = aplicaciones.filter(app => {

        const coincidePlataforma =
            plataformaActiva === "Todas" ||
            app.plataformas.includes(plataformaActiva);

        const coincideBusqueda = [
            app.nombre,
            app.descripcion,
            app.categoria
        ].join(" ").toLowerCase().includes(busqueda);

        return coincidePlataforma && coincideBusqueda;
    });

    contenedor.innerHTML = "";

    resultados.textContent =
        `${filtradas.length} aplicaciones`;

    if (filtradas.length === 0) {
        contenedor.innerHTML = `
            <div class="empty">
                No se encontraron aplicaciones.
            </div>
        `;
        return;
    }

    filtradas.forEach(app => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "app-card";

        tarjeta.innerHTML = `
            <div class="app-header">

                <img src="${app.imagen}"
                     class="app-icon"
                     alt="${app.nombre}">

                <div>
                    <h3 class="app-name">${app.nombre}</h3>
                    <div class="app-category">
                        ${app.categoria}
                    </div>
                </div>

                <span class="app-version">
                    v${app.version}
                </span>

            </div>

            <p class="app-description">
                ${app.descripcion}
            </p>

            <div class="platforms">
                ${app.plataformas.map(plataforma => `
                    <span class="platform">${plataforma}</span>
                `).join("")}
            </div>

            <div class="app-details">
                <span>Formato: ${app.formato}</span>
                <span>${app.licencia}</span>
            </div>

            <div class="app-actions">

                ${(app.descargas || [])
                    .filter(descarga => descarga.url)
                    .map(descarga => `
                        <a href="${descarga.url}"
                           class="btn btn-download"
                           download>
                            ${descarga.texto}
                        </a>
                    `).join("")}

                ${app.web ? `
                    <a href="${app.web}"
                       class="btn btn-web"
                       target="_blank"
                       rel="noopener noreferrer">
                        Abrir versión web
                    </a>
                ` : ""}

            </div>
        `;

        contenedor.appendChild(tarjeta);

    });
}

// Buscador

buscador.addEventListener("input", mostrarAplicaciones);

// Filtros

document.querySelectorAll(".filter").forEach(boton => {

    boton.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        boton.classList.add("active");

        plataformaActiva = boton.dataset.platform;

        mostrarAplicaciones();

    });

});

// Cargar aplicaciones automáticamente

mostrarAplicaciones();