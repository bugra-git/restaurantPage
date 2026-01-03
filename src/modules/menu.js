function showMenu() {
    const h1Element = document.createElement("h1");
    h1Element.textContent = "Menu";

    const menu = document.createElement("ul");
    
    const item1 = document.createElement("li");
    item1.textContent = "item1";

    const item2 = document.createElement("li");
    item2.textContent = "item2";

        const item3 = document.createElement("li");
    item3.textContent = "item3";

        const item4 = document.createElement("li");
    item4.textContent = "item4";

        const item5 = document.createElement("li");
    item5.textContent = "item5";

        const item6 = document.createElement("li");
    item6.textContent = "item6";

    const item7 = document.createElement("li");
    item7.textContent = "item7";

    menu.append(item1, item2, item3, item4, item5, item6, item7);

    const contentDiv = document.querySelector("#content");
    contentDiv.innerHTML = "";
    contentDiv.append(h1Element,menu);
}

export {showMenu};