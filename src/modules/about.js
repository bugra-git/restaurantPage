function showAbout() {
    const h1Element = document.createElement("h1");
    h1Element.textContent = "About";

    const paragraph = document.createElement("p");
    paragraph.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda omnis molestiae molestias quidem vel ut repudiandae quo? Quam, eius ab! Consequatur animi dolor autem. Deserunt tenetur cum dolores quod dolor.";

    const contentDiv = document.querySelector("#content");
    contentDiv.innerHTML = "";
    contentDiv.append(h1Element, paragraph);
}

export {showAbout};