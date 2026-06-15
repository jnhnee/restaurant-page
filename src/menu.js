import beeftacosImg from "./imgs/beeftacosImg.avif";
import burgerImg from "./imgs/burgerImg.avif";
import butterchickenImg from "./imgs/butterchickenImg.avif";
import dumplingsImg from "./imgs/dumplingsImg.avif";
import japchaeImg from "./imgs/japchaeImg.avif";
import kebabImg from "./imgs/kebabImg.avif";
import musselsImg from "./imgs/musselsImg.avif";
import pastaImg from "./imgs/pastaImg.avif";
import rollsImg from "./imgs/rollsImg.avif";
import sashimiImg from "./imgs/sashimiImg.avif";
import shrimpsImg from "./imgs/shrimpsImg.avif";
import steakImg from "./imgs/steakImg.avif";
import tatakiImg from "./imgs/tatakiImg.avif";
import wingsImg from "./imgs/wingsImg.avif";

function createMenuItem(name, description, imageSrc) {
    const container = document.createElement("div");
    container.classList.add("item-container");
    container.classList.add("menu-item");

    const itemTitle = document.createElement("h2");
    itemTitle.textContent = name;

    const desc = document.createElement("p");
    desc.textContent = description;

    const img = document.createElement("img");
    img.src = imageSrc;
    img.alt = name;
    img.classList.add("menu-imgs");

    container.append(itemTitle, desc, img);

    return container;
}

export default function loadMenu() {

    const content = document.querySelector("#content");

    const title = document.createElement("h1");
    title.textContent = "Menu";

    content.append(
        title,
        createMenuItem(
            "Odin's Burger of Immortality",
            "A legendary burger favored by the All-Father himself. A Dragon's fire-grilled beef patty crowned with golden cheese, crispy bacon, and a basilisk egg said to grant a glimpse of wisdom with every bite.",
            burgerImg
        ),
        createMenuItem(
            "Bountiful Harvest Pasta",
            "Fresh herbs gathered from the fertile fields of Vanaheim are crafted through pasta and savory meat, inspired from Freyr the lord of prosperity and good harvests.",
            pastaImg
        ),
        createMenuItem(
            "Midgard's Silk Noodles",
            "Inspired by the trade routes that stretch along the Nine Realms, these are glass noodles are tossed with beef, mushrooms, and veggies. A favorite among wandering merchants and adventurers.",
            japchaeImg
        ),
        createMenuItem(
            "Wings of Hraesvelgr",
            "Legend tells of the giant eagle Hraesvelgr whose wings create the winds of the world. These honey barbecue inspried wings carry a storm of flavor worthy of his mighty flight.",
            wingsImg
        ),
        createMenuItem(
            "Crispy Dumplings for Warriors",
            "Golden dumplings cooked to perfection and filled with seasoned chicken. Served as a reward for warriors welcomed into Valhalla after a glorious battle.",
            dumplingsImg
        ),
        createMenuItem(
            "Njord's Ocean Tribute",
            "Pristine salmon and tuna sashimi adorned with red caviar. An offering to Njord, god of the sea and patron of sailors seeking fortune on the waves.",
            sashimiImg
        ),
        createMenuItem(
            "Loki's Flame-Kissed Tataki",
            "Seared tuna touched briefly by fire before revealing its cool center. As cunning and unpredictable as Loki himself, this dish balances smoke, spice, and elegance.",
            tatakiImg
        ),
        createMenuItem(
            "Thor's Lightning Skewers",
            "Succulent chicken and vegetables roasted over crackling dragon flames. A meal that fuels the God of Thunder before a journey across the realms.",
            kebabImg
        ),
        createMenuItem(
            "Summer Rolls of Idunn",
            "Fresh shrimp and crisp vegetables wrapped in delicate rice paper that's Light and refreshing, like the enchanted apples that keep the gods forever youthful.",
            rollsImg
        ),
        createMenuItem(
            "Aegir's Seasoned Shrimps",
            "Plump shrimp seasoned with sea-born spices and prepared in honor of Aegir, host of the grand feasts beneath the waves where gods and heroes gather.",
            shrimpsImg
        ),
        createMenuItem(
            "Tyr's Battle Tacos",
            "Bold carne asada tucked into warm tortillas and prepared with fearless flavor. Made for Tyr, the one-handed god whose courage inspires warriors throughout Midgard.",
            beeftacosImg
        ),
        createMenuItem(
            "Asgard's Famous Butter Chicken",
            "Tender chicken simmered in a rich, creamy sauce infused with exotic spices from distant lands beyond the Nine Realms. A royal favorite among Asgard's nobility.",
            butterchickenImg
        ),
        createMenuItem(
            "The King's Cut of Valhalla",
            "The finest steak to grace the tables of the gods which are handselected and expertly prepared, this legendary cut is reserved for jarls, kings, and champions who have earned eternal glory.",
            steakImg
        ),
        createMenuItem(
            "Emerald Mussels of the Sea",
            "Ocean mussels bathed alongside vibrant spinach, bringing together the bounty of sea and earth. A graceful dish worthy of Freyja's legendary feasts.",
            musselsImg
        )
    );
}