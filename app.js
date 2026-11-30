

let jatekosPont = 0
let gepPont = 0
let email = ""
let nev = ""
let joNev = false
let joEmail = false 
function jatek(elem){
    if (joNev == false || joEmail == false) {
        document.getElementById("eredmenyH1").innerHTML = "Nem kezdheted el a játékot, amég nem jó az email/név."
    } else if (joNev == true && joEmail == true) {
    document.getElementById('ko').style.border = "0px solid white"
    document.getElementById('papir').style.border = "0px solid white"
    document.getElementById('ollo').style.border = "0px solid white"
 
    document.getElementById(elem).style.border = "3px solid red"
 
    let rnd = Math.floor(Math.random()*3)
    let valasztasok = ["ko","papir","ollo"]
    let gepValasztas = valasztasok[rnd]
   
    const gepValasztasKep = document.getElementById("gepValasztasKep")
    gepValasztasKep.src = `/img/${gepValasztas}.png`
 
    let eredmeny
    if(elem == "ko"){
        if(gepValasztas == "ko"){
            eredmeny = "Döntetlen"
        }
        else if(gepValasztas == "papir"){
            eredmeny = "A gép nyert"
        }
        else{
            eredmeny = `${nev} nyert`
        }
    }
    else if(elem == "papir"){
        if(gepValasztas == "papir"){
            eredmeny = "Döntetlen"
        }
        else if(gepValasztas == "ollo"){
            eredmeny = "A gép nyert"
        }
        else{
            eredmeny = `${nev} nyert`
        }
    }
    else if(elem == "ollo"){
        if(gepValasztas == "ollo"){
            eredmeny = "Döntetlen"
        }
        else if(gepValasztas == "ko"){
            eredmeny = "A gép nyert"
        }
        else{
            eredmeny = `${nev} nyert`
        }
    }
    if (eredmeny == `${nev} nyert`){
        jatekosPont++
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
    }
    else if(eredmeny == "A gép nyert"){
        gepPont++
        document.getElementById("gepPontja").innerHTML = gepPont
    }
 
    document.getElementById("eredmenyH1").innerHTML = `Eredmény: ${eredmeny}`
 
    //console.log(`A jatákos választása: ${elem}, a gép választása: ${gepValasztas}`)
    //console.log(`\nAz eredmény: ${eredmeny}, játékos pontja: ${jatekosPont}, gép pontja: ${gepPont}\n`)

    if (gepPont == 10) {
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
        document.getElementById("vegsoEredmeny").innerHTML = "Végső eredmény: gép nyert"
        document.getElementById("kepek").style.pointerEvents = "none"
    } else if (jatekosPont == 10) {
        document.getElementById("jatekosPontja").innerHTML = jatekosPont
        document.getElementById("gepPontja").innerHTML = gepPont
        document.getElementById("vegsoEredmeny").innerHTML = `Végső eredmény: ${nev} nyert`
        document.getElementById("kepek").style.pointerEvents = "none"
    }
    }
}


function Ellenorzes(){
    email = document.getElementById("email").value 
    nev =  document.getElementById("nev").value

    var szamok = /[0-9]/
    var hasNumber = RegExp.prototype.test.bind(szamok)
    let kukac = '@'
    let pont = '.'
    var hasKukac = RegExp.prototype.test.bind(kukac)
    var hasPont = RegExp.prototype.test.bind(pont)

    console.log(typeof(nev))
    if (nev == "") {
        document.getElementById("nevhiba").innerHTML = "Nem adtál meg semmit"
    }
    else if (nev.length > 20 && hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "Túl hosszú a neved, és számot is adtál meg! 20+ karakter."
    } else if (nev.length < 8 && hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "Túl rövid a neved, és számot is adtál meg! Min 8 karakter."
    } else if (nev.length > 20) {
        document.getElementById("nevhiba").innerHTML = "Túl hosszú a neved! 20+ karakter"
    } else if (nev.length < 8) {
        document.getElementById("nevhiba").innerHTML = "Túl rövid a neved! Min 8 karakter"
    } else if (hasNumber(nev) == true) {
        document.getElementById("nevhiba").innerHTML = "A neved számot is tartalmaz"
    }  else {
        document.getElementById("jatekosNeve").innerHTML = nev
        document.getElementById("nevhiba").innerHTML = "Sikerült!"
        joNev = true
        //console.log("jonev = true")
    }

    if (email == "") {
            document.getElementById("emailhiba").innerHTML = "Nem adtál meg semmit."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]/.test(email)){
         document.getElementById("emailhiba").innerHTML = "Nem jó a formátum"
    } else {
        document.getElementById("emailhiba").innerHTML = "Sikerült!"
        joEmail = true
        //console.log("joemail = true")
        //console.log("sikerult")
    }
    
    
}

function Ujrakezdes(){
    jatekosPont = 0
    gepPont = 0
    document.getElementById("jatekosPontja").innerHTML = jatekosPont
    document.getElementById("gepPontja").innerHTML = gepPont
    document.getElementById("kepek").style.pointerEvents = "auto"
    document.getElementById("vegsoEredmeny").innerHTML = ""
}
