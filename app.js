//JAVASCRIPT TEMELLERİ

"use strict";   // Bu kod modern JavaScript olarak çalışır

/* let isim = "Ahmet";
let yonetici = isim;
alert(yonetici); */



const dogumGunum = "18.02.2001";

alert(1 / 0); // Infinity

alert("Sayı Değil ( Not a Number) " / 2); //NaN

alert(`Hello, ${dogumGunum}!`);

let str = "123";
alert(typeof str);

let num = Number(str);
alert(typeof num);

alert(Boolean(1)); // true
alert(Boolean(0)); // false

//Dikkat: karakter olan "0" true’dur
// alert( Boolean("0") ); // true

alert(Boolean("merhaba")); // true
alert(Boolean("")); // false

/*
"" + 1 + 0     =  10   + işareti string varsa string birleştirme yapar.
"" - 1 + 0     = -1   - string birleştirme yapmaz, sayı dönüştürmeye çalışır.  "" = 0 sayar
true + false   = 1
6 / "3"        =  2
"2" * "3"      =  6
4 + 5 + "px"   =  9px   İlk önce sayılar toplanır
"$" + 4 + 5    =  $45
"4" - 2        =  2
"4px" - 2      = NaN   "4px" sayı olamaz → NaN
7 / 0          = Infinity   7 ÷ 0 tanımsız
"  -9\n" + 5 "  = "-9 5"
"  -9\n" - 5"   = -14
null + 1       = 1
undefined + 1  = undefined
*/


let elma = "2";
let portakal = "3";

alert(+elma + +portakal); // 5    // her iki değer de sayıya çevrildi


let counter = 1;
let a = ++counter; //önce arttır sonra yazdır

alert(a); // 2

//******* */

let counter2 = 1;
let a2 = counter2++; //önce yazdır sonra arttır

alert(a2); // 1

//***********
let x = 2;
let y = 1 + (x *= 2);

alert("sonuc : " + y);   // x: 4  y: 5

/*
5 > 4                        = true
"apple" > "pineapple"        = false
"2" > "12"                   = TRUE ("2" unicode olarak "1"den büyük)
undefined == null            = true
undefined === null           = false
null == "\n0\n"              = false   \n0\n = 0 olur null 0 ile eşit değil
null === +"\n0\n"            = false (baştaki + stringi sayıya çevirir ama yine eşit değil)
 */



let age = prompt('Kaç yaşındasın?', 100);//soru sorar

alert(`Sen ${age} yaşındasın!`); // Sen 100 yaşındasın!


let patron = confirm("Patron musun?");

alert(patron); // eğer OK'e basıldıysa `true` döner.

let ad = prompt('adın nedir dostum?', "adını yaz");

alert(ad + " hoşgeldin!")


//let sonuc = koşul ? deger1 : deger2

//let girisIzni = (yas > 18) ? true : false;

if ("0") {
    alert('Merhaba');
}   // çalışır. boş karakter olursa false olur




//let sonucumuz= f+g+h < 4 ? "düşük" : "yüksek";

for (let a = 2; a <= 10; a += 2) {
    alert("for cevabı : " + a);
}

let k = 0, i = 0;
while (k < 3) {
    alert(`number ${k}!`);
    k++;
}


/*Kullanıcıya her defasında 100’den büyük bir sayı girmesi için prompt ile veri girmesini isteyin. Eğer farklı bir değer girerse tekrardan değer girmesi talebinde bulunun.

Kullanıcı 100 den büyük bir sayı veya boş satıra onay verene kadar döngüye devam edilmelidir.

Burada kullanıcının sadece sayısal değerler gireceğini farzedin. Ayrıca sayısal değerleri kontrol için bir kod yazmak ile uğraşmayın.*/


let sayii;

do {
    sayii = prompt("100'den büyük bir sayı giriniz", 0);
} while (sayii <= 100 && sayii);// “Eğer sayı 100’den küçük/eşit ve aynı zamanda null/boş değilse tekrar sor.”




/*1 den büyük olup 1 veya kendisi haricinde hiçbir sayıya kalansız bölünemeyen sayılara asal sayı denir.

Örneğin 5 bir asal sayıdır. Çünkü 2,3 ve 4 e kalansız bölünemez.

2 den ne kadar olan asal sayıları bulan kodu yazınız.

Örneğin n = 10 için sonuç 2,3,5,7 olacaktır.

NOT: Kod her türlü n değeri için çalışmalıdır, sabit bir sayı değildir.*/


for (let i = 2; i < 21; i++) {
    let k = 2, sayac = 0;

    while (k < i) {
        if (i % k == 0) {
            sayac++;
        }
        k++;
    }

    if (sayac == 0) {
        alert("asal sayılar: " + i);
    }
}



//fonksiyonlar

function mesajGoster(){
    alert("merhaba millet!");
}

mesajGoster();

function mesajiGoster(gonderen, metin = "metin gönderilmedi") {
  alert(gonderen + ": " + metin );
}


// hatırlayalım : //let girisIzni = (yas > 18) ? true : false;


mesajiGoster("Mahmut"); // Mahmut: metin gönderilmedi

function yasKontrolu(yas){
    let cevap = yas>18 ?  true : alert("ebeveynlerin izin verdi mi?");
    return cevap;
}


function yasKontroluu(yas){
      return (yas > 18) || alert('Ebeveynlerin izin verdi mi?');
}

function min(a,b){
    return a>b ? b:a;
}

alert(min(2,5));
alert(min(3,-1));
alert(min(1,1));

// üs alma

x = prompt("x giriniz: "); //daha önceden tanımlamıştık x'i
let n =prompt("n giriniz: "); 

function usAl(x,n){
    return Math.pow(x,n);
}

alert(usAl(x,n));

//let func = function(arg1, arg2, ...argN) {
//  return ifade;
//}

// let func = (arg1, arg2, ...argN) => ifade


let topla = (a, b) => a + b;

/*let topla = function(a, b) {
  return a + b;
};*/

let ikiKati = n => n * 2;

let selamVer = () => alert("Merhaba!"); //değer yok

let yas = prompt("Kaç Yaşındasın?", 18);

let merhaba = (yas < 18) ?
  () => alert('Merhaba') :
  () => alert("Merhabalar!");

merhaba();