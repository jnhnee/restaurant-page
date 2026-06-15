export default function loadContact() {
    const content = document.querySelector("#content");

    const title = document.createElement("h1");
    title.textContent = "Contact";

    const phone = document.createElement("p");
    phone.textContent = "(999) 999-9999";

    content.append(title, phone);
}