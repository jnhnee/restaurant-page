export default function loadHome() {

    const content = document.querySelector("#content");

    const title = document.createElement("h1");
    title.textContent = "The Nine Realms Buffet";
    title.id = "title";

    const description = document.createElement("div");
    description.textContent = "Odin, the All-Father of Norse mythology, has traveled across the Nine Realms in a relentless pursuit of culinary perfection. Guided by ancient runes and unmatched wisdom, he gathered the finest recipes hidden among the branches and roots of Yggdrasil, the great World Tree. At Odin's All You Can Eat, every dish tells a tale worthy of Valhalla.";
    description.id = "description";

    const hoursSection = document.createElement("div");
    const hoursTitle = document.createElement("h2");
    hoursTitle.textContent = "Hours";
    const hoursList = document.createElement("ul");
    hoursList.innerHTML = `
        <li>Sunday: 10 AM - 12 AM</li>
        <li>Monday: 10 AM - 10 PM</li>
        <li>Tuesday: 10 AM - 10 PM</li>
        <li>Wednesday: 10 AM - 10 PM</li>
        <li>Thursday: 10 AM - 10 PM</li>
        <li>Friday: 10 AM - 12 AM</li>
        <li>Saturday: 10 AM - 12 AM</li>
    `;
    hoursSection.append(hoursTitle, hoursList);
    hoursSection.id = "hoursSection";

    const locationSection = document.createElement("div");
    const storeTitle = document.createElement("h2");
    storeTitle.textContent = "Location";
    const storeAddress = document.createElement("div");
    storeAddress.textContent = "999 Valhalla Drive, Idavollr, Asgard";
    locationSection.append(storeTitle, storeAddress);
    locationSection.id = "locationSection";


    content.append(title, description, hoursSection, locationSection);

}