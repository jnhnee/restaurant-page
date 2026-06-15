export default function loadContact() {
    const content = document.querySelector("#content");

    const title = document.createElement("h1");
    title.textContent = "Contact Us";

    const contactContainer = document.createElement("div");
    contactContainer.id = "contact-container";

    const owner = document.createElement("h2");
    owner.textContent = "Questions? Reservations?"

    const phone = document.createElement("p");
    phone.textContent = "(323) 323-3232";

    contactContainer.append(owner, phone);

    content.append(title, contactContainer);
}