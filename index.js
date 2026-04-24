const express = require('express');
const mongoose = require('mongoose');
const authController = require('./authController'); 
const roleMiddleware = require('./middleware/roleMiddleware'); // 1. ДОБАВЬ ЭТУ СТРОКУ НАВЕРХУ

const PORT = 5000;
const app = express();

app.use(express.json());

// Маршруты
app.post('/registration', authController.registration);
app.post('/login', authController.login);

// 2. ВСТАВЛЯЙ СЮДА (после обычных маршрутов):
app.get('/users', roleMiddleware(["ADMIN"]), (req, res) => {
    res.json({ message: "Поздравляю! Ты зашла как админ и видишь этот секретный текст." });
});

const start = async () => {
    try {
        const url = `mongodb+srv://parpibekovn_db_user:12345qwerty@cluster0.sqswxb0.mongodb.net/myFirstDatabase?retryWrites=true&w=majority`;
        
        await mongoose.connect(url);
        
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
        console.log("Подключение к MongoDB прошло успешно!");
    } catch (e) {
        console.log("Ошибка при запуске сервера:");
        console.log(e);
    }
}

start();