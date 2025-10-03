const switchLink = document.getElementById('show-register');
const authText = document.getElementById('auth-text');
const loginBtn = document.getElementById('login-btn');
let isLogin = true;

switchLink.addEventListener('click', (e) => {
    e.preventDefault(); // Sayfa yenilenmesin
    isLogin = !isLogin; // Giriş / Kayıt değişimi

    if (isLogin) {
        authText.textContent = "Lütfen hesabınıza giriş yapınız";
        loginBtn.textContent = "Giriş Yap";
        switchLink.textContent = "Kayıt olun";
    } else {
        authText.textContent = "Lütfen hesap oluşturun";
        loginBtn.textContent = "Kayıt Ol";
        switchLink.textContent = "Giriş yap";
    }
});
