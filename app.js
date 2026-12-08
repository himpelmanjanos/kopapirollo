
let jatekosPont = 0
let gepPont = 0
let email = ""
let nev = ""
let joNev = false
let joEmail = false
let beVanJelentkezve = false
let aktualisFelhasznalo = null
let jatekVege = false

document.getElementById("container").style.display = "none"

// felhasznalok
let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
]

// jatek
function jatek(elem) {
    if (beVanJelentkezve == false) {
        return
    }

    if (jatekVege == true) {
        return
    }
    document.getElementById("ko").style.border = "none"
    document.getElementById("papir").style.border = "none"
    document.getElementById("ollo").style.border = "none"
    document.getElementById(elem).style.border = "3px solid red"
    // gep valasztasa
    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    document.getElementById("gepValasztasKep").src =
        `img/${gepValasztas}.png`
    // eredmeny
    let eredmeny = ""
    if (elem == gepValasztas) {
        eredmeny = "Döntetlen"
    } else if (
        (elem == "ko" && gepValasztas == "ollo") ||
        (elem == "papir" && gepValasztas == "ko") ||
        (elem == "ollo" && gepValasztas == "papir")
    ) {
        eredmeny = nev + " nyert"
    } else {
        eredmeny = "A gép nyert"
    }
    // pontok
    if (eredmeny == nev + " nyert") {
        jatekosPont++
    } else if (eredmeny == "A gép nyert") {
        gepPont++
    }
    document.getElementById("jatekosPontja").innerHTML = jatekosPont
    document.getElementById("gepPontja").innerHTML = gepPont
    document.getElementById("eredmenyH1").innerHTML = "Eredmény: " + eredmeny

    // jatek vege
    if (gepPont == 10) {
        document.getElementById("vegsoEredmeny").innerHTML = "Végső eredmény: a gép nyert!"
        document.getElementById("kepek").style.pointerEvents = "none"
        jatekVege = true
    } else if (jatekosPont == 10) {
        document.getElementById("vegsoEredmeny").innerHTML =
            "Végső eredmény: " + nev + " nyert!"
        aktualisFelhasznalo.nyeresSzam++
        document.getElementById("nyeresek").innerHTML = aktualisFelhasznalo.nyeresSzam
        document.getElementById("kepek").style.pointerEvents = "none"
        jatekVege = true
    }
}

// ellenorzes
function ellenorzes() {
    email = document.getElementById("email").value.trim()
    nev = document.getElementById("nev").value.trim()
    joNev = false
    joEmail = false
    let szamok = /[0-9]/
    if (nev == "") {
        document.getElementById("nevhiba").innerHTML =
            "Nem adtál meg semmit!"
    } else if (nev.length > 20 && szamok.test(nev)) {
        document.getElementById("nevhiba").innerHTML =
            "Túl hosszú a neved, és számot is tartalmaz!"
    } else if (nev.length < 8 && szamok.test(nev)) {
        document.getElementById("nevhiba").innerHTML =
            "Túl rövid a neved, és számot is tartalmaz!"
    } else if (nev.length > 20) {
        document.getElementById("nevhiba").innerHTML =
            "Túl hosszú a neved! Maximum 20 karakter."
    } else if (nev.length < 8) {
        document.getElementById("nevhiba").innerHTML =
            "Túl rövid a neved! Minimum 8 karakter."
    } else if (szamok.test(nev)) {
        document.getElementById("nevhiba").innerHTML =
            "A neved számot is tartalmaz!"
    } else {
        document.getElementById("nevhiba").innerHTML = "Sikerült!"
        joNev = true
    }
    // email ellenorzes
    if (email == "") {
        document.getElementById("emailhiba").innerHTML =
            "Nem adtál meg semmit!"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailhiba").innerHTML =
            "Nem megfelelő email formátum!"
    } else {
        document.getElementById("emailhiba").innerHTML = "Sikerült!"
        joEmail = true
    }
}

// regisztracio
function regisztracio() {
    ellenorzes()
    if (joNev == true && joEmail == true) {
        let vanNev = false
        let vanEmail = false
        for (let i = 0; i < felhasznalok.length; i++) {

            if (felhasznalok[i].nev.toLowerCase() == nev.toLowerCase()) {
                vanNev = true
            }

            if (felhasznalok[i].email.toLowerCase() == email.toLowerCase()) {
                vanEmail = true
            }
        }

        if (vanNev == true) {
            document.getElementById("nevhiba").innerHTML = "Ez a név már foglalt!"
        } else if (vanEmail == true) {
            document.getElementById("emailhiba").innerHTML = "Ezzel az email címmel már regisztráltak!"
        } else {
            felhasznalok.push({
                nev: nev,
                email: email,
                nyeresSzam: 0
            })
            document.getElementById("jelentkezesHiba").innerHTML = "Sikeres regisztráció! Most már bejelentkezhetsz."
            document.getElementById("nev").value = ""
            document.getElementById("email").value = ""
            document.getElementById("nevhiba").innerHTML = ""
            document.getElementById("emailhiba").innerHTML = ""
        }
    }
}

// bejelentkezes
function bejelentkezes() {
    email = document.getElementById("email").value.trim()
    nev = document.getElementById("nev").value.trim()
    let talalt = false
    for (let i = 0; i < felhasznalok.length; i++) {
        if (
            felhasznalok[i].nev.toLowerCase() == nev.toLowerCase() &&
            felhasznalok[i].email.toLowerCase() == email.toLowerCase()
        ) {

            aktualisFelhasznalo = felhasznalok[i]
            talalt = true
        }
    } if (talalt == true) {
        beVanJelentkezve = true
        document.getElementById("jatekosNeve").innerHTML = nev
        document.getElementById("nyeresek").innerHTML = aktualisFelhasznalo.nyeresSzam
        document.getElementById("eredmenyH1").innerHTML = "Üdvözöllek, " + nev + "!"
        document.getElementById("container").style.display = "block"
        document.getElementById("jelentkezes").style.display = "none"
        document.getElementById("kijel").style.display = "block"
        document.getElementById("jelentkezesHiba").innerHTML = ""
        document.getElementById("nevhiba").innerHTML = ""
        document.getElementById("emailhiba").innerHTML = ""
        ujrakezdes()
    } else {
        document.getElementById("jelentkezesHiba").innerHTML =
            "Hibás név vagy email! Regisztrálj először!"
        beVanJelentkezve = false
        aktualisFelhasznalo = null
    }
}

// ujrakezdes
function ujrakezdes() {
    jatekosPont = 0
    gepPont = 0
    document.getElementById("jatekosPontja").innerHTML = 0
    document.getElementById("gepPontja").innerHTML = 0
    document.getElementById("kepek").style.pointerEvents = "auto"
    document.getElementById("vegsoEredmeny").innerHTML = ""
    document.getElementById("eredmenyH1").innerHTML =
        "Eredmény:"
    document.getElementById("gepValasztasKep").src = "img/ollo.png"
    document.getElementById("ko").style.border = "none"
    document.getElementById("papir").style.border = "none"
    document.getElementById("ollo").style.border = "none"
    jatekVege = false
}

// kijelentkezes
function kijelentkezes() {
    // jatek elrejtese
    document.getElementById("container").style.display = "none"
    // bejelentkezo oldal megjelenitese
    document.getElementById("jelentkezes").style.display = "block"
    // bejelentkezes allapotanak visszaallitasa
    beVanJelentkezve = false
    aktualisFelhasznalo = null
    // mezok torlese
    document.getElementById("nev").value = ""
    document.getElementById("email").value = ""
    // hibauzenetek visszaallitasa
    document.getElementById("nevhiba").innerHTML = ""
    document.getElementById("emailhiba").innerHTML = ""
    document.getElementById("nevhiba").style.display = "block"
    document.getElementById("emailhiba").style.display = "block"
    document.getElementById("jelentkezesHiba").innerHTML = "Sikeresen kijelentkeztél!"
    // jatek visszaallitasa
    ujrakezdes()
}
