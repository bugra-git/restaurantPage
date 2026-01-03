import restaurantImage from "../images/pexels-elevate-1267320.jpg";

function addElements() {
    const imgElement = document.createElement("img");
    imgElement.src = restaurantImage;
    imgElement.alt = "restaurant photo";
    imgElement.style.width = "720px";

    const h1Element = document.createElement("h1");
    h1Element.textContent = "Restaurant Home";

    const pElement = document.createElement("p");
    pElement.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda omnis molestiae molestias quidem vel ut repudiandae quo? Quam, eius ab! Consequatur animi dolor autem. Deserunt tenetur cum dolores quod dolor.";

    const homeText = document.createElement("article");
    homeText.append(h1Element,pElement);

    const contentDiv = document.querySelector("#content");
    contentDiv.innerHTML = "";
    contentDiv.append(imgElement, homeText);
}

export {addElements};