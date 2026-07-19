function showMessage(){

    const messages = [

        "❤️ I love you more every single day.",

        "💕 Joice & John Carlo, forever and always.",

        "🌹 Every moment with you is my favorite memory.",

        "💖 Thank you for making my life beautiful.",

        "✨ You are my today, tomorrow, and forever.",

        "🥰 Every love story is beautiful, but ours is my favorite."

    ];

    let randomMessage = Math.floor(Math.random() * messages.length);

    document.getElementById("message").innerHTML = messages[randomMessage];

}