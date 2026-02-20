const form = document.querySelector('#registrationForm');
const inputs = form.querySelectorAll('input');

form.addEventListener('submit', (e) => {
  let isFormValid = true;
  inputs.forEach(input => {
    const errorMsg = input.nextElementSibling
    const errorIcon = input.parentElement.querySelector('.error-icon')
    let isInputValid = true

    // Validar no vacío
    if(input.value.trim() === '') {
      isInputValid = false
    }

    // Validar email
    if(input.type === 'email'){
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailRegex.test(input.value)) {
        isInputValid = false
        errorMsg.textContent = "Looks like this is not an email";
      }
    }

    if(!isInputValid) {
      isFormValid = false
      input.classList.add('border-Red-400', 'text-Red-400')
      errorMsg.classList.remove('hidden')
      if(errorIcon) errorIcon.classList.remove('hidden')
    } else {
      input.classList.remove('border-Red-400', 'text-Red-400') 
      errorMsg.classList.add('hidden')
      if(errorIcon) errorIcon.classList.add('hidden')
    }
  })
  if(!isFormValid) {
    e.preventDefault()
  }
})

// Limpia errores mientras se escribe
inputs.forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('border-Red-400', 'text-Red-400')
    input.nextElementSibling.classList.add('hidden')
    const icon = input.parentElement.querySelector('.error-icon')
    if(icon) icon.classList.add('hidden')
  })
})

