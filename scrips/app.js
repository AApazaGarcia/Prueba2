const formulario= document.getElementById('contactForm');


formulario.addEventListener('submit', function(event)){
    event.preventDefault();

    const nombre=document.getElementById('nombre').value.trim();

    if(nombre === '')
    {
        alert('error por favor ingrese su nombre completo.')
        return;
    }
}