function toggleTheme() {
    document.body.classList.toggle("dark");

    const button = document.querySelector("button");

    if (document.body.classList.contains("dark")) {
        button.innerHTML = "☀️ Light Mode";
    } else {
        button.innerHTML = "🌙 Dark Mode";
    }
}