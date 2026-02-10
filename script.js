window.addEventListener("load", function() {
    const header = document.querySelector("header p");
    const hour = new Date().getHours();
    let greeting;

    if(hour < 12) greeting = "Good morning! Check out my projects.";
    else if(hour < 18) greeting = "Good afternoon! Check out my projects.";
    else greeting = "Good evening! Check out my projects.";

    header.textContent = greeting;
});
