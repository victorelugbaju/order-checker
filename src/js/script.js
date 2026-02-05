const prompt = require("prompt-sync")();

const menu = [
    {name: "Jollof Rice", price: 1900},
    {name: "Amala and Ewedu", price: 2500},
    {name: "Ice Cream", price: 1500}
];

for (let i = 0; i < menu.length; i++) {
    let quantity = parseInt(prompt(`Enter the quantity of ${menu[i].name} that you want `));
    let total = quantity * menu[i].price;

    console.log(`The total cost for ${menu[i].name} is ${total}`);
}