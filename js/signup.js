const form = document.getElementById('form')
const pass = document.getElementById('pass')
const checkpass = document.getElementById('checkpass')

function showSuccess() {
    const toast = document.createElement('div')
    toast.className = 'toast'
    toast.innerHTML = 'Registered successfully!'
    document.body.appendChild(toast)
    setTimeout(
        function() { 
            toast.classList.add('show') 
        }, 100)
    setTimeout(
        function() {
            window.location.href = '../html/profile.html' 
        }, 1500)
}

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault()

        if (pass.value !== checkpass.value) {
            checkpass.style.border = '2px solid red'
            checkpass.value = ''
            checkpass.placeholder = 'Passwords do not match'
            return
        }

        const user = {
            firstname: document.getElementById('name').value,
            lastname: document.getElementById('lastname').value,
            email: document.getElementById('email').value,
            pass: pass.value,
            photo: '../images/pfp.webp'
        }

        localStorage.setItem('user', JSON.stringify(user))
        localStorage.removeItem('loggedIn')
        localStorage.setItem('loggedIn', 'true')
        showSuccess()
    })
}