const cookieNaam = "cookiekeuze";
const geldigeKeuzes = ["geaccepteerd", "geweigerd"];
const cookieKeuze = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${cookieNaam}=`))
    ?.slice(cookieNaam.length + 1);
let opgeslagenKeuze = geldigeKeuzes.includes(cookieKeuze) ? cookieKeuze : null;

if (!opgeslagenKeuze) {
    try {
        const lokaleKeuze = localStorage.getItem(cookieNaam);
        const [keuze, verlooptOp] = lokaleKeuze ? lokaleKeuze.split("|") : [];

        if (geldigeKeuzes.includes(keuze) && Number(verlooptOp) > Date.now()) {
            opgeslagenKeuze = keuze;
        }
    } catch (error) {
        console.error("De eerder opgeslagen cookiekeuze kon niet worden gelezen.", error);
    }
}

if (!opgeslagenKeuze) {
    const cookieGeaccepteerd = confirm("Deze website maakt gebruik van cookies. Klik op OK om cookies te accepteren of klik op Annuleren om cookies te weigeren.");
    const keuze = cookieGeaccepteerd ? "geaccepteerd" : "geweigerd";

    document.cookie = `${cookieNaam}=${keuze}; Max-Age=31536000; Path=/; SameSite=Lax`;

    const cookieIsOpgeslagen = document.cookie
        .split(";")
        .some((cookie) => cookie.trim() === `${cookieNaam}=${keuze}`);

    if (!cookieIsOpgeslagen) {
        try {
            localStorage.setItem(cookieNaam, `${keuze}|${Date.now() + 31536000000}`);
        } catch (error) {
            console.error("De cookiekeuze kon niet worden opgeslagen.", error);
        }
    }

    if (cookieGeaccepteerd) {
        alert("Je hebt cookies geaccepteerd!");
    } else {
        alert("Je hebt cookies geweigerd!");
    }
}
