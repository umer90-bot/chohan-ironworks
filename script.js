/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");
}


/* Close mobile menu after clicking a link */

document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navMenu")
            .classList.remove("active");

    });

});


/* ================= PRICE CALCULATOR ================= */

function calculatePrice() {

    const product =
        document.getElementById("product").value;

    const width =
        parseFloat(document.getElementById("width").value);

    const height =
        parseFloat(document.getElementById("height").value);

    const weightRate =
        parseFloat(document.getElementById("weightRate").value);

    const ironRate =
        parseFloat(document.getElementById("ironRate").value);


    if (
        isNaN(width) ||
        isNaN(height) ||
        isNaN(weightRate) ||
        isNaN(ironRate) ||
        width <= 0 ||
        height <= 0
    ) {

        alert("Please enter valid measurements.");

        return;
    }


    /* Area */

    const area = width * height;


    /* Estimated weight */

    let weight = area * weightRate;


    /*
       Different products can have
       different estimated material factors.
    */

    if (product === "door") {

        weight = area * weightRate;

    }

    else if (product === "window") {

        weight = area * weightRate * 0.75;

    }

    else if (product === "grill") {

        weight = area * weightRate * 0.60;

    }


    /* Final estimated price */

    const price = weight * ironRate;


    document.getElementById("areaResult").innerText =
        area.toFixed(2);

    document.getElementById("weightResult").innerText =
        weight.toFixed(2);

    document.getElementById("result").innerText =
        "Rs. " + price.toLocaleString("en-PK", {
            maximumFractionDigits: 0
        });

}


/* ================= WHATSAPP CONTACT FORM ================= */

function sendWhatsApp(event) {

    event.preventDefault();


    const name =
        document.getElementById("customerName").value;

    const phone =
        document.getElementById("customerPhone").value;

    const message =
        document.getElementById("customerMessage").value;


    const whatsappNumber = "923122636888";


    const text =
        `Hello Chohan Iron Works!

Customer Name: ${name}

Phone: ${phone}

Requirement:
${message}

I would like to get a quotation.`;


    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(text);


    window.open(url, "_blank");

}


/* ================= SCROLL REVEAL ================= */

const cards =
    document.querySelectorAll(
        ".service-card, .gallery-item, .contact-card"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(30px)";

    card.style.transition =
        "all .7s ease";

    observer.observe(card);

});