// En el teléfono, cierra el menú al elegir una sección para que no la tape.
document.querySelectorAll('#mainNavigation a').forEach(function (enlace) {
    enlace.addEventListener('click', function () {
        var menu = bootstrap.Collapse.getInstance('#mainNavigation');
        if (menu && enlace.hash) {
            menu.hide();
        }
    });
});

// Al llegar a una sección desde otra página, la acomoda cuando terminan de cargar las tipografías.
var seccion = document.getElementById(location.hash.slice(1));
var llegada = performance.getEntriesByType('navigation')[0];
if (seccion && llegada && llegada.type === 'navigate') {
    document.fonts.ready.then(function () {
        seccion.scrollIntoView();
    });
}
