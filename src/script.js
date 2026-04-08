function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}
function showCookie(type) {
    const recipes = {
        chocolate: {
            name: "Chocolate Chip Cookie",
            ingredients: "Flour, sugar, butter, eggs, chocolate chips",
            steps: "Bake at 350°F for 10-12 minutes"
        },
        sugar: {
            name: "Sugar Cookie",
            ingredients: "Flour, sugar, butter, eggs, vanilla",
            steps: "Bake at 350°F for 8-10 minutes"
        },
        oatmeal: {
            name: "Oatmeal Raisin Cookie",
            ingredients: "Oats, flour, sugar, butter, raisins",
            steps: "Bake at 350°F for 10-12 minutes"
        }
    };

    const cookie = recipes[type];

    document.getElementById("recipe-box").innerHTML = `
    <h3>${cookie.name}</h3>
    <p><strong>Ingredients:</strong> ${cookie.ingredients}</p>
    <p><strong>Instructions:</strong> ${cookie.steps}</p>
  `;
}