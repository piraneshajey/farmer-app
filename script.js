* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Arial, sans-serif;
}

body {
    background: #f3f7ef;
    color: #263c2d;
}

.hidden {
    display: none !important;
}

button {
    border: none;
    background: #287a43;
    color: white;
    padding: 13px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s;
}

button:hover {
    background: #17572d;
    transform: translateY(-2px);
}

input, textarea, select {
    width: 100%;
    padding: 14px;
    border: 1px solid #dce6da;
    border-radius: 8px;
    margin: 9px 0 20px;
    outline: none;
    background: white;
}

input:focus, textarea:focus {
    border-color: #287a43;
}

label {
    display: block;
    font-weight: 600;
    font-size: 14px;
}

/* LOGIN */

.page {
    min-height: 100vh;
    display: flex;
}

.login-left {
    width: 55%;
    background: #1f6037;
    color: white;
    padding: 55px;
}

.logo {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 65px;
}

.login-left h1 {
    font-size: 55px;
    line-height: 1.2;
}

.login-left h1 span {
    color: #b9e79e;
}

.login-left p {
    margin: 25px 0;
    line-height: 1.8;
    color: #d9ead9;
    max-width: 500px;
}

.login-left img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    border-radius: 15px;
    margin: 15px 0;
}

.login-right {
    width: 45%;
    display: grid;
    place-items: center;
    padding: 30px;
}

.form-box {
    width: 100%;
    max-width: 430px;
    background: white;
    padding: 40px;
    border-radius: 18px;
    box-shadow: 0 10px 35px #00000010;
}

.form-box h2 {
    font-size: 30px;
    margin-bottom: 10px;
}

.form-box p {
    color: #788879;
    margin-bottom: 25px;
}

.form-box button {
    width: 100%;
}

.note {
    font-size: 12px;
    margin-top: 20px;
    color: #819083;
}

/* REGISTRATION */

.registration {
    width: 650px;
    max-width: 95%;
    background: white;
    margin: 40px auto;
    padding: 40px;
    border-radius: 18px;
    box-shadow: 0 10px 40px #00000010;
}

.registration h1 {
    color: #287a43;
    margin-bottom: 10px;
}

.registration > p {
    color: #849184;
    margin-bottom: 30px;
}

.registration button {
    width: 100%;
}

.two {
    display: flex;
    gap: 15px;
}

.two > div {
    flex: 1;
}

/* ROLE SELECTION */

.role-container {
    width: 100%;
    padding: 60px 30px;
    text-align: center;
}

.role-container h1 {
    font-size: 40px;
    color: #236c3b;
}

.role-container > p {
    margin: 15px 0 40px;
    color: #839084;
}

.role-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    max-width: 1250px;
    margin: auto;
}

.role-card {
    background: white;
    padding: 15px;
    border-radius: 15px;
    box-shadow: 0 5px 25px #00000009;
    transition: 0.3s;
}

.role-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px #00000015;
}

.role-card img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 10px;
}

.role-card h2 {
    margin: 20px 0 10px;
}

.role-card p {
    color: #839084;
    font-size: 14px;
    min-height: 45px;
    margin-bottom: 15px;
}

.role-card button {
    width: 100%;
}

/* DASHBOARD */

.sidebar {
    position: fixed;
    width: 245px;
    height: 100vh;
    background: #174c2d;
    color: white;
    padding: 30px 20px;
}

.sidebar h2 {
    margin-bottom: 8px;
}

.sidebar p {
    font-size: 10px;
    letter-spacing: 2px;
    color: #b9d9bc;
    margin-bottom: 40px;
}

.sidebar a {
    display: block;
    color: white;
    text-decoration: none;
    padding: 15px;
    border-radius: 8px;
    margin: 5px 0;
    transition: 0.3s;
}

.sidebar a:hover {
    background: #36794b;
}

.logout {
    position: absolute;
    bottom: 30px;
    left: 20px;
    width: 200px;
    background: #d85c4e;
}

.dashboard {
    margin-left: 245px;
    padding: 30px;
}

header {
    background: white;
    padding: 20px 25px;
    border-radius: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

header p {
    color: #839084;
    margin-top: 5px;
}

.user-circle {
    width: 45px;
    height: 45px;
    background: #d9edda;
    color: #287a43;
    display: grid;
    place-items: center;
    border-radius: 50%;
    font-weight: bold;
}

.hero {
    background: linear-gradient(90deg, #174c2dce, #174c2d40),
    url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200");
    background-size: cover;
    background-position: center;
    min-height: 280px;
    padding: 50px;
    border-radius: 17px;
    color: white;
    display: flex;
    align-items: center;
    margin-bottom: 35px;
}

.hero h1 {
    font-size: 40px;
    margin-bottom: 15px;
}

.hero p {
    margin-bottom: 20px;
}

.stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin: 25px 0 40px;
}

.stat, .card {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 4px 15px #00000006;
}

.stat h3 {
    font-size: 30px;
    color: #287a43;
}

.stat p {
    color: #849184;
    margin-top: 10px;
}

.dashboard section {
    padding: 20px 0;
    scroll-margin-top: 20px;
}

.dashboard section h1 {
    margin-bottom: 12px;
}

.products {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 25px;
}

.product {
    background: white;
    padding: 12px;
    border-radius: 12px;
    box-shadow: 0 5px 20px #00000008;
    transition: 0.3s;
}

.product:hover {
    transform: translateY(-7px);
}

.product img {
    width: 100%;
    height: 190px;
    object-fit: cover;
    border-radius: 9px;
}

.product h3 {
    margin: 15px 0 8px;
}

.product p {
    color: #287a43;
    font-weight: bold;
    margin-bottom: 15px;
}

/* CHAT */

.chat-box {
    background: white;
    border-radius: 12px;
    padding: 20px;
    max-width: 750px;
}

#messages {
    min-height: 220px;
    max-height: 350px;
    overflow-y: auto;
    padding: 10px;
}

.received, .sent {
    padding: 12px;
    border-radius: 10px;
    margin: 10px 0;
    max-width: 80%;
}

.received {
    background: #e8f2e6;
}

.sent {
    background: #287a43;
    color: white;
    margin-left: auto;
}

.chat-input {
    display: flex;
    gap: 10px;
}

.chat-input input {
    margin: 0;
}

/* AI BOT */

.bot-button {
    position: fixed;
    right: 25px;
    bottom: 25px;
    width: 65px;
    height: 65px;
    border-radius: 50%;
    font-size: 25px;
    box-shadow: 0 5px 20px #00000030;
    z-index: 100;
}

.bot-window {
    position: fixed;
    right: 25px;
    bottom: 105px;
    width: 350px;
    height: 470px;
    background: white;
    border-radius: 15px;
    box-shadow: 0 5px 35px #00000025;
    z-index: 100;
    overflow: hidden;
    display: flex;
    flex-direction: column;
}

.bot-header {
    background: #1f6037;
    color: white;
    padding: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.bot-header p {
    font-size: 12px;
    margin-top: 5px;
    color: #d9ead9;
}

.bot-header button {
    background: transparent;
    font-size: 20px;
}

.bot-window select {
    margin: 10px;
    width: calc(100% - 20px);
}

.bot-messages {
    flex: 1;
    padding: 12px;
    overflow-y: auto;
}

.bot-reply, .bot-user {
    padding: 11px;
    border-radius: 10px;
    margin: 8px 0;
    font-size: 13px;
}

.bot-reply {
    background: #e8f2e6;
}

.bot-user {
    background: #287a43;
    color: white;
    margin-left: 30px;
}

.bot-input {
    display: flex;
    padding: 10px;
    gap: 7px;
}

.bot-input input {
    margin: 0;
}

.bot-input button {
    padding: 10px 15px;
}

/* RESPONSIVE */

@media(max-width: 1000px) {
    .role-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .stats {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media(max-width: 750px) {
    .page {
        flex-direction: column;
    }

    .login-left, .login-right {
        width: 100%;
    }

    .login-left {
        padding: 30px;
    }

    .login-left h1 {
        font-size: 38px;
    }

    .sidebar {
        position: relative;
        width: 100%;
        height: auto;
    }

    .logout {
        position: relative;
        left: 0;
        bottom: 0;
        margin-top: 20px;
    }

    .dashboard {
        margin-left: 0;
        padding: 15px;
    }

    .products {
        grid-template-columns: 1fr;
    }

    .hero {
        padding: 25px;
    }

    .hero h1 {
        font-size: 30px;
    }
}

@media(max-width: 500px) {
    .role-grid, .stats {
        grid-template-columns: 1fr;
    }

    .two {
        flex-direction: column;
        gap: 0;
    }

    .form-box {
        padding: 25px;
    }

    .bot-window {
        width: calc(100% - 30px);
        right: 15px;
    }
}