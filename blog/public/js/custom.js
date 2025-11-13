document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('validateform');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value.trim();

      if (email === '' || password === '') {
        Toastify({
          text: "Enter Your Email! And Password",
          duration: 3000,
          gravity: "top",
          position: "right",
          style: { background: "linear-gradient(to right, #00b049ff, #96c93d)" },
        }).showToast();
        return;
      }
      form.submit();
    });
  }
    setTimeout(() => {
            const alert = document.querySelector('.alert');
            if (alert) {
            alert.remove();
            }
        }, 1500);
});

