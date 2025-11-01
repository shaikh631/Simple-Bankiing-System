const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

const btn = document.getElementById("search-icon");
const search= document.getElementById("search-bar");

btn.addEventListener("click" ,() =>{
    const recognition=new
    webkitSpeechRecognition();
    recognition.lang="en-US";
    recognition.start();

    recognition.onresult=(event)=>{
        search.textContent=event.results[0][0].transcript;
    };

})\
// aleralt msg
loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const username = document.getElementById('Username').value;
            const password = document.getElementById('Password').value;
            
            // In a real application, this would connect to a backend
            // For now, we'll just show an alert
            alert(`Login attempted with:\nUsername: ${Username}\nPassword: ${Password}\n\nIn a real application, this would connect to the backend for authentication.`);
            
            // Reset form and close modal
            loginForm.reset();
            loginModal.style.display = 'none';
        });

// Mode
// 🌗 Dark Mode Toggle
const modeToggle = document.querySelector('.Mode');
const body = document.body;

// Check if user has a saved theme
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  modeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>'; // show sun icon
}

// Toggle on click
modeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  // Save user preference
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
    modeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    localStorage.setItem('theme', 'light');
    modeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});
