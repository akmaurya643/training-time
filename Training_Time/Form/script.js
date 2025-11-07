
const form = document.getElementById('form');
const box = document.querySelector('.box')
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const firstName = formData.get('firstNmae');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    console.table(firstName,lastName,email,password)
  
});

