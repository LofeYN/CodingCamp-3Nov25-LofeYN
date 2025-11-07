welcomeMessage();

function welcomeMessage() {
    
    let name = prompt("Masukan Nama anda:");

    if (name != null) {

        
        document.getElementById('welcome-speech').innerHTML = 'Hellow ' + name + ', welcome to lofe Company!';
    }
}

/// Validate the contact form
function validateForm() { }