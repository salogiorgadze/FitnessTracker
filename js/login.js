const loginForm = document.getElementById('loginForm')

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault()

        const email = document.getElementById('loginEmail').value
        const password = document.getElementById('loginPass').value

        const savedData = localStorage.getItem('user')

        if (!savedData) {
            alert('No account found. Please sign up first.')
            return
        }

        const savedUser = JSON.parse(savedData)

        if (email !== savedUser.email || password !== savedUser.pass) {
            alert('Email or password is incorrect')
            return
        }

        localStorage.setItem('loggedIn', 'true')
        window.location.href = '../html/profile.html'
    })
}
