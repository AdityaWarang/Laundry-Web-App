let item1 = document.getElementById("item-1");
let item2 = document.getElementById("item-2");
let item3 = document.getElementById("item-3");
let item4 = document.getElementById("item-4");
let item5 = document.getElementById("item-5");
let item6 = document.getElementById("item-6");

let remove1 = document.getElementById("remove-1");
let remove2 = document.getElementById("remove-2");
let remove3 = document.getElementById("remove-3");
let remove4 = document.getElementById("remove-4");
let remove5 = document.getElementById("remove-5");
let remove6 = document.getElementById("remove-6");

let add1 = document.getElementById("add-1");
let add2 = document.getElementById("add-2");
let add3 = document.getElementById("add-3");
let add4 = document.getElementById("add-4");
let add5 = document.getElementById("add-5");
let add6 = document.getElementById("add-6");

let price1 = document.getElementById("price-1");
let price2 = document.getElementById("price-2");
let price3 = document.getElementById("price-3");
let price4 = document.getElementById("price-4");
let price5 = document.getElementById("price-5");
let price6 = document.getElementById("price-6");

let sno = document.getElementById("sno");
let sname = document.getElementById("sname");
let sprice = document.getElementById("sprice");

let total = document.getElementById("total");



let added1 = false;
let row1;
add1.addEventListener("click", () => {
    if (!added1) {
        let current = Number(total.innerHTML);
        let price = Number(price1.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row1= document.createElement("tr")
        let table1 = document.createElement("td");
        table1.innerHTML="Dry-Cleaning";
        let table2 = document.createElement("td");
        table2.innerHTML="$200";
        row1.appendChild(table1);
        row1.appendChild(table2);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row1);

        added1 = true;
    }

});

let added2 = false;
let row2;
add2.addEventListener("click", () => {
    if (!added2) {
        let current = Number(total.innerHTML);
        let price = Number(price2.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row2 = document.createElement("tr")
        let table3 = document.createElement("td");
        table3.innerHTML = "Wash & Fold";
        let table4 = document.createElement("td");
        table4.innerHTML = "$100";
        row2.appendChild(table3);
        row2.appendChild(table4);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row2)

        added2 = true;
    }

});

let added3 = false;
let row3;
add3.addEventListener("click", () => {
    if (!added3) {
        let current = Number(total.innerHTML);
        let price = Number(price3.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row3 = document.createElement("tr")
        let table5 = document.createElement("td");
        table5.innerHTML = "Ironing";
        let table6 = document.createElement("td");
        table6.innerHTML = "$30";
        row3.appendChild(table5);
        row3.appendChild(table6);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row3)

        added3 = true;
    }

});

let added4 = false;
let row4;
add4.addEventListener("click", () => {
    if (!added4) {
        let current = Number(total.innerHTML);
        let price = Number(price4.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row4 = document.createElement("tr")
        let table7 = document.createElement("td");
        table7.innerHTML = "Stain-Removal";
        let table8 = document.createElement("td");
        table8.innerHTML = "$500";
        row4.appendChild(table7);
        row4.appendChild(table8);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row4)

        added4 = true;
    }

});

let added5 = false;
let row5;
add5.addEventListener("click", () => {
    if (!added5) {
        let current = Number(total.innerHTML);
        let price = Number(price5.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row5 = document.createElement("tr")
        let table9 = document.createElement("td");
        table9.innerHTML = "Leather & Seude-Cleaning";
        let table10 = document.createElement("td");
        table10.innerHTML = "$999";
        row5.appendChild(table9);
        row5.appendChild(table10);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row5)

        added5 = true;
    }

});

let added6 = false;
let row6;
add6.addEventListener("click", () => {
    if (!added6) {
        let current = Number(total.innerHTML);
        let price = Number(price6.innerHTML);
        total.innerHTML = current + price;

        sno.remove();

        row6 = document.createElement("tr")
        let table11 = document.createElement("td");
        table11.innerHTML = "Wedding-Dress Cleaning";
        let table12 = document.createElement("td");
        table12.innerHTML = "$2800";
        row6.appendChild(table11);
        row6.appendChild(table12);
        let carttable = document.getElementById("cart-table");
        carttable.appendChild(row6)

        added6 = true;
    }

});


remove1.addEventListener("click", () => {

    if (added1) {

        let current = Number(total.innerHTML);
        let price = Number(price1.innerHTML);
        total.innerHTML = current - price;
        row1.remove();
        added1 = false;
    }

});

remove2.addEventListener("click", () => {

    if (added2) {

        let current = Number(total.innerHTML);
        let price = Number(price2.innerHTML);
        total.innerHTML = current - price;
        row2.remove();
        added2 = false;
    }

});

remove3.addEventListener("click", () => {

    if (added3) {

        let current = Number(total.innerHTML);
        let price = Number(price3.innerHTML);
        total.innerHTML = current - price;
        row3.remove();
        added3 = false;
    }

});

remove4.addEventListener("click", () => {

    if (added4) {

        let current = Number(total.innerHTML);
        let price = Number(price4.innerHTML);
        total.innerHTML = current - price;
        row4.remove();
        added4 = false;
    }

});

remove5.addEventListener("click", () => {

    if (added5) {

        let current = Number(total.innerHTML);
        let price = Number(price5.innerHTML);
        total.innerHTML = current - price;
        row5.remove();
        added5 = false;
    }

});

remove6.addEventListener("click", () => {

    if (added6) {

        let current = Number(total.innerHTML);
        let price = Number(price6.innerHTML);
        total.innerHTML = current - price;
        row6.remove();
        added6 = false;
    }

});

let show = false;
let book = document.getElementById("book");
book.addEventListener("click",()=>{
    if(!show){
    let message = document.createElement("p");
    message.innerHTML = "Thank you for Booking the Service, We will get back to you soon..."
    let bookingmessage = document.getElementById("booking-message");
    bookingmessage.appendChild(message)
    console.log(message);
    show = true;
    }
})




