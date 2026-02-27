const savedData = localStorage.getItem('user')
const isLoggedIn = localStorage.getItem('loggedIn')

if (!savedData || !isLoggedIn) {
    window.location.href = '../html/index.html'
} else {
    const savedUser = JSON.parse(savedData)

    const profilePhoto = document.getElementById('profilePhoto')
    const profileName = document.getElementById('profileName')
    const profileEmail = document.getElementById('profileEmail')
    const regDiv = document.getElementById('reg')

    if (profileName) {
        profileName.textContent = savedUser.firstname + ' ' + savedUser.lastname
    }

    if (profileEmail) {
        profileEmail.textContent = savedUser.email
    }

    if (profilePhoto) {
        if (savedUser.photo) {
            profilePhoto.src = savedUser.photo
        } else {
            profilePhoto.src = '../images/default.png'
        }
    }

    if (regDiv) {
        regDiv.style.display = 'none'
    }

    const logoutBtn = document.getElementById('logoutBtn')

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('loggedIn')
            window.location.href = '../html/index.html'
        })
    }
}
