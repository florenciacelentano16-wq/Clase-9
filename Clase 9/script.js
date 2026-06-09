document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-suscripcion');
    const tituloSaludo = document.getElementById('titulo-saludo');

    const validaciones = {
        nombre: (val) => {
            const letras = val.replace(/\s/g, '');
            if (letras.length <= 6) return 'Debe tener más de 6 letras.';
            if (!val.includes(' ')) return 'Debe contener al menos un espacio entre medio.';
            return '';
        },
        email: (val) => {
            const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
            return regex.test(val) ? '' : 'Formato de email inválido.';
        },
        password: (val) => {
            if (val.length < 8) return 'Al menos 8 caracteres.';
            let tieneLetra = false;
            let tieneNumero = false;
            for (let i = 0; i < val.length; i++) {
                const c = val[i];
                if (c >= '0' && c <= '9') tieneNumero = true;
                if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) tieneLetra = true;
            }
            return (tieneLetra && tieneNumero) ? '' : 'Debe estar formada por letras y números.';
        },
        repetirPassword: (val) => {
            const pass = document.getElementById('password').value;
            return val === pass ? '' : 'Las contraseñas no coinciden.';
        },
        edad: (val) => {
            if (val.trim() === '') return 'Debe ingresar un número.';
            const num = Number(val);
            if (!Number.isInteger(num)) return 'Debe ser un número entero.';
            return num >= 18 ? '' : 'Debe ser mayor o igual a 18.';
        },
        telefono: (val) => {
            if (val.includes(' ') || val.includes('-') || val.includes('(') || val.includes(')')) {
                return 'No se aceptan espacios, guiones ni paréntesis.';
            }
            const regex = /^[0-9]+$/;
            if (!regex.test(val)) return 'Solo se permiten números.';
            return val.length >= 7 ? '' : 'Debe tener al menos 7 dígitos.';
        },
        direccion: (val) => {
            if (val.length < 5) return 'Al menos 5 caracteres.';
            if (!val.includes(' ')) return 'Debe contener un espacio en el medio.';
            let tieneLetra = false;
            let tieneNumero = false;
            for (let i = 0; i < val.length; i++) {
                const c = val[i];
                if (c >= '0' && c <= '9') tieneNumero = true;
                if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) tieneLetra = true;
            }
            return (tieneLetra && tieneNumero) ? '' : 'Debe contener letras, números y un espacio.';
        },
        ciudad: (val) => {
            return val.length >= 3 ? '' : 'Al menos 3 caracteres.';
        },
        codigoPostal: (val) => {
            return val.length >= 3 ? '' : 'Al menos 3 caracteres.';
        },
        dni: (val) => {
            const regex = /^[0-9]+$/;
            if (!regex.test(val)) return 'Solo se permiten números.';
            return (val.length === 7 || val.length === 8) ? '' : 'Número de 7 u 8 dígitos.';
        }
    };

    function validarCampo(input) {
        const id = input.id;
        const valor = input.value;
        const msgError = validaciones[id] ? validaciones[id](valor) : '';
        const divError = document.getElementById(`error-${id}`);

        if (msgError) {
            divError.textContent = msgError;
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            return msgError;
        } else {
            divError.textContent = '';
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            return '';
        }
    }

    Object.keys(validaciones).forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('blur', () => {
                validarCampo(input);
            });

            input.addEventListener('focus', () => {
                const divError = document.getElementById(`error-${id}`);
                divError.textContent = '';
                input.classList.remove('is-invalid');
            });
        }
    });

    const inputNombre = document.getElementById('nombre');

    inputNombre.addEventListener('focus', () => {
        const valorActual = inputNombre.value.toUpperCase();
        tituloSaludo.textContent = valorActual ? `HOLA ${valorActual}` : 'HOLA';
    });

    inputNombre.addEventListener('keydown', () => {
        setTimeout(() => {
            const valorActual = inputNombre.value.toUpperCase();
            tituloSaludo.textContent = valorActual ? `HOLA ${valorActual}` : 'HOLA';
        }, 0);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let errores = [];
        let datosCargados = [];

        Object.keys(validaciones).forEach(id => {
            const input = document.getElementById(id);
            const errorStr = validarCampo(input);
            const nombreCampo = input.previousElementSibling.textContent;
            
            if (errorStr) {
                errores.push(`${nombreCampo}: ${errorStr}`);
            } else {
                datosCargados.push(`${nombreCampo}: ${input.value}`);
            }
        });

        if (errores.length > 0) {
            alert(`Errores detectados en el formulario:\n\n${errores.join('\n')}`);
        } else {
            alert(`¡Suscripción Exitosa!\n\nDatos registrados:\n\n${datosCargados.join('\n')}`);
            form.reset();
            tituloSaludo.textContent = 'HOLA';
            document.querySelectorAll('input').forEach(i => {
                i.classList.remove('is-valid', 'is-invalid');
            });
        }
    });
});