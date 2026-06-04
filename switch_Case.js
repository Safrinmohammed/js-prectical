//stoke
let category = "food";
let stock = 7;
let expiry = 50;

switch (category) {
  case "electronics":
    if (stock <= 0) {
      console.log("Electronics: Out of Stock");
    } else if (stock < 10) {
      console.log("Electronics: Low Stock - Reorder Required");
    } else {
      console.log("Electronics: Stock Available");
    }

    break;

  case "furniture":
    if (stock <= 0) {
      console.log("Furniture: Out of Stock");
    } else if (stock < 10) {
      console.log("Furniture: Low Stock - Reorder Required");
    } else {
      console.log("Furniture: Stock Available");
    }

    break;

  case "food":
    if (stock <= 0) {
      console.log("Food: Out of Stock");
    } else if (stock <= 10 && expiry <= 0) {
      console.log("Food: Low Stock & Expired");
    } else if (stock <= 10 && expiry <= 30) {
      console.log("Food: Low Stock & Near Expiry");
    } else if (stock <= 10) {
      console.log("Food: Low Stock");
    } else if (expiry <= 0) {
      console.log("Food: in stock but Expired");
    } else if (expiry <= 30) {
      console.log("Food:in stock but  Near Expiry");
    } else {
      console.log("Food: Available & Fresh");
    }

    break;


    default:
      console.log("your need is not avilable ")
}


//role
let role = "admin";
let attendance = 75;

switch (role) {
  case "Teacher":
    console.log("teacher access");
    break;

  case "admin":
    console.log("admin accsess");
    break;

  case "student":
    if (attendance >= 80) {
      console.log("exam eligible");
    } else {
      console.log("exam not eligible");
    }

    break;

  default:
    console.log("not access");
}

//payments
let payment = "case";
let purchaseAmount = 10000;
let discount;
let total;

switch (payment) {
  case "Card":
    if (purchaseAmount >= 5000) {
      discount = purchaseAmount * 0.1;
      total = purchaseAmount - discount;
      console.log(total);
    } else {
      console.log(purchaseAmount);
    }
    break;

  case "case":
    if (purchaseAmount >= 10000) {
      discount = purchaseAmount * 0.2;
      total = purchaseAmount - discount;
      console.log(total);
    } else {
      console.log(purchaseAmount);
    }
    break;

  case "online":
    if (purchaseAmount >= 10000) {
      discount = purchaseAmount * 0.15;
      total = purchaseAmount - discount;
      console.log(total);
    } else {
      console.log(purchaseAmount);
    }
    break;

  default:
    console.log("no payment no discount");
}

// petient

let patientType = "emergency";
let age = 18;

switch (patientType) {
  case "regular":
    if (age >= 25 && age <= 50) {
      console.log("weit plz");
    } else {
      console.log("give first priority");
    }
    break;

  case "emergency":
    if (age >= 25 && age <= 50) {
      console.log("admite imeaddiedly");
    } else {
      console.log("admite imeaddiedly & give first priority");
    }
    break;

  default:
    console.log("no comments");
}

//banking
let accounType = "Current";
let Balance = 10000;
let intrest;
let afterIntrest;

switch (accounType) {
  case "Current":
    intrest = Balance * 0.1;
    afterIntrest = Balance + intrest;
    console.log("your current ballens + after intrest = " + afterIntrest);
    break;

  case "Savings":
    console.log("your saving = " + Balance);
    break;

    default:
      console.log("")
}

//super Market (you by any product 10% discount becuse shop 10th anniversery)
let products="clothing";
let amount="4000"
let discount1;
let billAmount;

switch(products){
  case "electronic":
    case "clothing":
    case "grocery":
      if (amount >= 5000) {
      discount = purchaseAmount * 0.1;
      billAmount = amount - discount;
      console.log(products +" = "+  billAmount);
    } else {
      console.log(products +" = "+ amount);
    }
    break;

    default:
      console.log("not available")

}

