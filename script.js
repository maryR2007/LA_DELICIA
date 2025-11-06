document.querySelector('.btn').addEventListener('click',e=>{
e.preventDefault();
const name = prompt('¿Cómo te llamas para la reserva?');
if(name) alert(`Gracias ${name}. Hemos guardado tu interés. Te contactaremos.`);
});