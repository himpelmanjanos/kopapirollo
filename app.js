
let jatekosPont = 0
let gepPont = 0
let email = ""
let nev = ""
let joNev = false
let joEmail = false
let beVanJelentkezve = false
let aktualisFelhasznalo = null
let jatekVege = false

let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
]


function jatek(elem) {

    if (beVanJelentkezve == false) {
        document.getElementById("eredmenyH1").innerHTML = "Először jelentkezz be!"
    }

    else if (jatekVege == false) {

        document.getElementById('ko').style.border = "0px solid white"
        document.getElementById('papir').style.border = "0px solid white"
        document.getElementById('ollo').style.border = "0px solid white"

        document.getElementById(elem).style.border = "3px solid red"

        let rnd = Math.floor(Math.random() * 3)
        let valasztasok = ["ko", "papir", "ollo"]
        let gepValasztas = valasztasok[rnd]

        const gepValasztasKep = document.getElementById("gepValasztasKep")
        gepValasztasKep.src = `img/${gepValasztas}.png`

        let eredmeny

        if (elem == "ko") {
            if (gepValasztas == "ko") {
                eredmeny = "Döntetlen"
            }
            else if (gepValasztas == "papir") {
                eredmeny = "A gép nyert"
            }
            else {
                eredmeny = `${nev} nyert`
            }
        }

        else if (elem == "papir") {
            if (gepValasztas == "papir") {
                eredmeny = "Döntetlen"
            }
            else if (gepValasztas == "ollo") {
                eredmeny = "A gép nyert"
            }
            else {
                eredmeny = `${nev} nyert`
            }
        }

        else if (elem == "ollo") {
            if (gepValasztas == "ollo") {
                eredmeny = "Döntetlen"
            }
            else if (gepValasztas == "ko") {
                eredmeny = "A gép nyert"
            }
            else {
                eredmeny = `${nev} nyert`
            }
        }

        if (eredmeny == `${nev} nyert`) {
            jatekosPont++
            document.getElementById("jatekosPontja").innerHTML = jatekosPont
        }

        else if (eredmeny == "A gép nyert") {
            gepPont++
            document.getElementById("gepPontja").innerHTML = gepPont
        }

        document.getElementById("eredmenyH1").innerHTML = `Eredmény: ${eredmeny}`

        if (gepPont == 10) {

            document.getElementById("vegsoEredmeny").innerHTML = "Végső eredmény: gép nyert"

            document.getElementById("kepek").style.pointerEvents = "none"

            jatekVege = true
        }

        else if (jatekosPont == 10) {

            document.getElementById("vegsoEredmeny").innerHTML = `Végső eredmény: ${nev} nyert`

            aktualisFelhasznalo.nyeresSzam++

            document.getElementById("nyeresek").innerHTML = aktualisFelhasznalo.nyeresSzam

            document.getElementById("kepek").style.pointerEvents = "none"

            jatekVege = true
        }
    }
}


// Ellenőrzés
function Ellenorzes() {

    email = document.getElementById("email").value
    nev = document.getElementById("nev").value

    joNev = false
    joEmail = false

    var szamok = /[0-9]/
    var hasNumber = RegExp.prototype.test.bind(szamok)

    if (nev == "") {
        document.getElementById("nevhiba").innerHTML = "Nem adtál meg semmit"
    }

    else if (nev.length > 20 && hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "Túl hosszú a neved, és számot is adtál meg! 20+ karakter."
    }

    else if (nev.length < 8 && hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "Túl rövid a neved, és számot is adtál meg! Min 8 karakter."
    }

    else if (nev.length > 20) {
        document.getElementById("nevhiba").innerHTML = "Túl hosszú a neved! 20+ karakter"
    }

    else if (nev.length < 8) {
        document.getElementById("nevhiba").innerHTML = "Túl rövid a neved! Min 8 karakter"
    }

    else if (hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "A neved számot is tartalmaz"
    }

    else {
        document.getElementById("jatekosNeve").innerHTML = nev
        document.getElementById("nevhiba").innerHTML = "Sikerült!"
        joNev = true
    }


    if (email == "") {
        document.getElementById("emailhiba").innerHTML = "Nem adtál meg semmit."
    }

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailhiba").innerHTML = "Nem jó a formátum"
    }

    else {
        document.getElementById("emailhiba").innerHTML = "Sikerült!"
        joEmail = true
    }
}


// Regisztráció
function Regisztracio() {

    Ellenorzes()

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
        }

        else if (vanEmail == true) {
            document.getElementById("emailhiba").innerHTML = "Ezzel az email címmel már regisztráltak!"
        }

        else {

            felhasznalok.push({
                nev: nev,
                email: email,
                nyeresSzam: 0
            })

            document.getElementById("eredmenyH1").innerHTML = "Sikeres regisztráció!"
        }
    }
}


// Bejelentkezés
function Bejelentkezes() {

    email = document.getElementById("email").value
    nev = document.getElementById("nev").value

    let talalt = false

    for (let i = 0; i < felhasznalok.length; i++) {

        if (
            felhasznalok[i].nev.toLowerCase() == nev.toLowerCase() &&
            felhasznalok[i].email.toLowerCase() == email.toLowerCase()
        ) {

            aktualisFelhasznalo = felhasznalok[i]
            talalt = true
        }
    }

    if (talalt == true) {

        beVanJelentkezve = true
        joNev = true
        joEmail = true

        document.getElementById("jatekosNeve").innerHTML = nev
        document.getElementById("nevhiba").innerHTML = "Sikeres bejelentkezés!"
        document.getElementById("emailhiba").innerHTML = "Sikeres bejelentkezés!"

        document.getElementById("nyeresek").innerHTML = aktualisFelhasznalo.nyeresSzam

        document.getElementById("eredmenyH1").innerHTML = `Üdvözöllek, ${nev}!`
    }

    else {

        document.getElementById("eredmenyH1").innerHTML = "Hibás név vagy email! Regisztrálj először!"

        beVanJelentkezve = false
        aktualisFelhasznalo = null
    }
}


// Újrakezdés
function Ujrakezdes() {

    jatekosPont = 0
    gepPont = 0

    document.getElementById("jatekosPontja").innerHTML = jatekosPont
    document.getElementById("gepPontja").innerHTML = gepPont

    document.getElementById("kepek").style.pointerEvents = "auto"

    document.getElementById("vegsoEredmeny").innerHTML = ""

    jatekVege = false
}
