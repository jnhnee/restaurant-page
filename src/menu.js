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
            "Odin's Burger of Wisdom",
            "A legendary burger favored by the All-Father himself. A flame-grilled beef patty crowned with melted cheese, crispy bacon, and a golden egg said to grant a glimpse of wisdom with every bite.",
            burgerImg
        ),
        createMenuItem(
            "Freyr's Harvest Pasta",
            "Fresh herbs gathered from the fertile fields of Vanaheim are woven through tender pasta and savory meat. A hearty dish blessed by Freyr, lord of prosperity and abundance.",
            pastaImg
        ),
        createMenuItem(
            "Midgard Silk Noodles",
            "Inspired by the trade routes that stretch beyond the Nine Realms, these glass noodles are tossed with beef, mushrooms, and garden vegetables. A favorite among wandering merchants and adventurers.",
            japchaeImg
        ),
        createMenuItem(
            "Wings of Hraesvelgr",
            "Legend tells of the giant eagle Hraesvelgr whose wings create the winds of the world. These honey barbecue wings carry a sweet storm of flavor worthy of his mighty flight.",
            wingsImg
        ),
        createMenuItem(
            "Valkyrie's Crispy Dumplings",
            "Golden dumplings forged to perfection and filled with seasoned chicken. Served as a reward for warriors welcomed into Valhalla after a glorious battle.",
            dumplingsImg
        ),
        createMenuItem(
            "Njord's Ocean Tribute",
            "Pristine salmon and tuna sashimi adorned with jeweled caviar. A luxurious offering to Njord, god of the sea and patron of sailors seeking fortune on the waves.",
            sashimiImg
        ),
        createMenuItem(
            "Loki's Flame-Kissed Tataki",
            "Seared tuna touched briefly by fire before revealing its cool center. As cunning and unpredictable as Loki himself, this dish balances smoke, spice, and elegance.",
            tatakiImg
        ),
        createMenuItem(
            "Thor's Thunder Skewers",
            "Succulent chicken and vibrant vegetables roasted over crackling flames. A meal hearty enough to fuel the God of Thunder before a journey across the realms.",
            kebabImg
        ),
        createMenuItem(
            "Summer Rolls of Idunn",
            "Fresh shrimp and crisp vegetables wrapped in delicate rice paper. Light and refreshing, like the enchanted apples that keep the gods forever youthful.",
            rollsImg
        ),
        createMenuItem(
            "Aegir's Seasoned Shrimp",
            "Plump shrimp seasoned with sea-born spices and prepared in honor of Aegir, host of the grand feasts beneath the waves where gods and heroes gather.",
            shrimpsImg
        ),
        createMenuItem(
            "Tyr's Battle Tacos",
            "Bold carne asada tucked into warm tortillas and prepared with fearless flavor. Named for Tyr, the one-handed god whose courage inspired warriors throughout Midgard.",
            beeftacosImg
        ),
        createMenuItem(
            "Butter Chicken of Asgard",
            "Tender chicken simmered in a rich, creamy sauce infused with exotic spices from distant lands beyond the Nine Realms. A royal favorite among Asgard's nobility.",
            butterchickenImg
        ),
        createMenuItem(
            "The King's Cut of Valhalla",
            "The finest steak to grace the tables of the gods. Hand-selected and expertly prepared, this legendary cut is reserved for jarls, kings, and champions who have earned eternal glory.",
            steakImg
        ),
        createMenuItem(
            "Freyja's Emerald Mussels",
            "Ocean mussels bathed alongside vibrant spinach, bringing together the bounty of sea and earth. A graceful dish worthy of Freyja's legendary feasts in Fólkvangr.",
            musselsImg
        )
    );
}