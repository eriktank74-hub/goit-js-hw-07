
const form = document.querySelector('.login-form');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const {elements} = form;
    const password = elements.password.value;
    const email = elements.email.value.trim();

    if(!email) {
        alert('All form fields must be filled in');
        return;
    }
    if(!password || password.length < 3) {
        alert('All form fields must be filled in');
        return;
    }

    console.log({email, password});
    form.reset();
});
