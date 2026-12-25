
function getSubtotal(item_ids) {
    let subtotal = 0;
    let all_cookies = getAllCookies();
    for (let i = 0; i < item_ids.length; i++) {
        let element_id = all_cookies[i];
        let qty = getCookie("qty" + element_id) ? getCookie("qty" + element_id):1;
        let item_details = getItemDetails(item_ids[i],qty);
        subtotal = subtotal + parseInt(item_details.price);
    }
    return subtotal;
}


function getTotal() {

    //get all cookies
    let all_cookies = getAllCookies();
    console.log("all_cookies: " + all_cookies);
    // get count of item_id stored in cookies
    let itemId_count = parseInt(getCookie("cartItemCount"));
    // 
    let item_ids = getItemIdsFromCookies(all_cookies);
    //calc subtotal
    let sub_total = getSubtotal(item_ids);


    //discount
    let discount = parseFloat(sub_total * 0.20).toFixed(1);

    // cal gst
    let gst = (sub_total - discount) * 0.18;
    gst = parseFloat(gst).toFixed(1);

    let total = parseFloat(sub_total) - parseFloat(discount) + parseFloat(gst);

    alert("getTotal2");
    return (parseFloat(total).toFixed(2));
}





function updateOrderSummary(item_ids) {
    //calc subtotal
    let sub_total = getSubtotal(item_ids);

    //update total-sub
    document.getElementById("total-sub").innerHTML = sub_total;

    //discount
    let discount = parseFloat(sub_total * 0.20).toFixed(1);
    document.getElementById("total-discount").innerHTML = discount;

    // cal gst
    let gst = (sub_total - discount) * 0.18;
    gst = parseFloat(gst).toFixed(1);
    document.getElementById("total-gst").innerHTML = gst;


    let total = parseFloat(sub_total) - parseFloat(discount) + parseFloat(gst);
    total = parseFloat(total).toFixed(1);
    document.getElementById("total-price").innerHTML = total;
    //
    let cout_form = document.getElementById("cout");
    cout_form.elements["total"].value = total;

    var input = document.createElement("input");
    // input.type = "text";
    input.name = "pinfo";
    input.value = item_ids.toString();
    cout_form.appendChild(input);

}



function setQtyCookie(elm) {
    let parent_l3 = getParentNode(elm, 3);
    let qty = elm.value;
    setCookie(("qty" + parent_l3.id), qty, 30);

    //get all cookies
    let all_cookies = getAllCookies();
    console.log("all_cookies: " + all_cookies);

    // reload [page]
    window.location.reload();

}

function removeItem(elm) {
    //cookie del
    let cookie_name = elm.parentNode.id;
    console.log("cookie_name:" + cookie_name);
    deleteCookie(cookie_name);
    //node del
    elm.parentNode.remove();
    // count update
    let cartItemCount = getCartItemCount();
    cartItemCount = cartItemCount - 1;
    setCookie("cartItemCount", cartItemCount, 30);
    // reload [page]
    window.location.reload();
}

function getCartItemCount() {
    let count_str = getCookie("cartItemCount");
    if (count_str === "") {
        console.log("inside if count_str:" + count_str);
        return 0;
    }
    console.log("count_str:" + count_str);
    return parseInt(count_str);
}






function cerateItemElement(element_id, item_details) {

    let { package_name, icon_file_name, package_type, price } = item_details;
    let qty = getCookie("qty" + element_id) ? getCookie("qty" + element_id):1;
    //element creation
    let item = document.createElement("div");
    item.id = element_id;
    item.classList.add("product");
    item.classList.add("card");
    item.style.position = "relative";
    item.innerHTML =
        `
        <button onclick="removeItem(this)" style="position: absolute; top:10px; right: 20px;">x</button>
        <div class="cols-cntnr">
            <div class="cols c1">
                <h4 class="title">
                    ${package_name}
                </h4>
                <div class="img-div " style="width: 100px;">
                    <img src="../img/srv-icon/${icon_file_name}.svg" alt="web">
                </div>
            </div>
            <div class="cols c2">
                <h4>
                    ${package_type}
                </h4>
            </div>
            <div class="cols c3">
                <select name="duration" id="${"qty" + element_id}" onchange="setQtyCookie(this)">
                    <option value="1">1 Year</option>
                    <option value="2">2 Year</option>
                    <option value="3">3 Year</option>
                </select>
            </div>
            <div class="cols c4">
                <h4 class="price"> 
                    ₹${price}
                </h4>
            </div>
        </div>
    `
    let qty_elm = item.querySelector("#" +"qty" + element_id);/*("#" + element_id + "option"); /*d*/ console.log("#" +"qty" + element_id);
                                                                    /*d*/console.log(qty_elm);
    /**/if (qty == 1) {
        qty_elm.innerHTML =  `<option value="1" selected >1 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="2">2 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="3">3 Year</option>`
    }
    else if (qty == 2) {
        qty_elm.innerHTML =  `<option value="1" >1 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="2" selected >2 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="3">3 Year</option>`
    }
    else if (qty == 3) {
        qty_elm.innerHTML = `<option value="1">1 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="2">2 Year</option>`
        qty_elm.innerHTML = qty_elm.innerHTML + `<option value="3" selected >3 Year</option>`
    }//*/

   //d// (null).innerHTML = 3;
    item.innerHTML = item.innerHTML + `<div class="addon-offer">Secure your website with Daily Backups for FREE!</div>`
    item.innerHTML = item.innerHTML + `<div class="addon-offer">Supercharge your site with Cloudflare Protection for FREE!</div>`
    item.innerHTML = item.innerHTML + `<div class="addon-offer">Lifetime SSL certificate included for FREE!</div>`

    return item;

}

function getItemDetails(item_id, qty) {
    console.log("getItemDetails qty:" + qty )
    var item_details = {};
    switch (item_id) {
        case "wb":
            var item_details = {
                package_name: 'Web Devlopment',
                icon_file_name: 'web-icon',
                package_type: 'Basic Website Devlopment Package',
                price: (9710 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "ws":
            var item_details = {
                package_name: 'Web Devlopment',
                icon_file_name: 'web-icon',
                package_type: 'Standard Website Devlopment Package',
                price: (17590 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "wp":
            var item_details = {
                package_name: 'Web Devlopment',
                icon_file_name: 'web-icon',
                package_type: 'Premium Website Devlopment Package',
                price: (45590 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "ab":
            var item_details = {
                package_name: 'App Devlopment',
                icon_file_name: 'app-icon',
                package_type: 'Basic App Devlopment Package',
                price: (14999 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "as":
            var item_details = {
                package_name: 'App Devlopment',
                icon_file_name: 'app-icon',
                package_type: 'Standard App Devlopment Package',
                price: (24999 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "ap":
            var item_details = {
                package_name: 'App Devlopment',
                icon_file_name: 'app-icon',
                package_type: 'Premium App Devlopment Package',
                price: (49999 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;


        case "sb":
            var item_details = {
                package_name: 'Social Media Management ',
                icon_file_name: 'social-icon',
                package_type: 'Basic Social Media Management Package',
                price: (10599 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "ss":
            var item_details = {
                package_name: 'Social Media Management ',
                icon_file_name: 'social-icon',
                package_type: 'Standard Social Media Management Package',
                price: (17599 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        case "sp":
            var item_details = {
                package_name: 'Social Media Management',
                icon_file_name: 'social-icon',
                package_type: 'Premium Social Media Management Package',
                price: (30599 * qty)
            };
            console.log("tem_details.price:" + item_details.price);
            break;

        default:
            console.log("Error: getItemDetails(item_id) switch case Default");
            console.log('item_id:' + item_id);

            break;
    }

    return item_details;
}

function cerateItemElementFromIds(item_ids, all_cookies) {
    console.log(item_ids);
    // //
    // for (let i = 0; i < item_ids.length; i++) {
    //     item_ids.push(getCookie("item" + i));
    //     console.log(item_ids[i]);
    // }
    //
    let items = [];
    for (let i = 0; i < item_ids.length; i++) {
        //details required to create element
        let element_id = all_cookies[i];
        let qty = getCookie("qty" + element_id) ? getCookie("qty" + element_id):1; console.log(`getCookie("qty" + ${element_id});` + getCookie("qty" + element_id));
        let item_details = getItemDetails(item_ids[i], qty)
        items.push(cerateItemElement(element_id, item_details));
    }
    return items;
}

function addItemsToCardPage(items) {
    let product_container = document.getElementById("product-container");
    for (let i = 0; i < items.length; i++) {
        console.log(items[i]);
        product_container.appendChild(items[i]);
    }
}

function getItemIdsFromCookies(all_cookies) {
    let item_ids = [];
    for (let i = 0; i < all_cookies.length; i++) {
        item_ids.push(getCookie(all_cookies[i]));
    }
    return item_ids;
}

function cart() {
    //get all cookies
    let all_cookies = getAllCookies();
    console.log("all_cookies: " + all_cookies);
    // get count of item_id stored in cookies
    let itemId_count = parseInt(getCookie("cartItemCount"));
    // 
    let item_ids = getItemIdsFromCookies(all_cookies);
    console.log("cart");
    console.log(item_ids);

    let items = cerateItemElementFromIds(item_ids, all_cookies);
    //
    updateOrderSummary(item_ids);
    addItemsToCardPage(items);

    addNotifyCount();
}




//window.onload=function(){alert("cart");}

document.addEventListener("DOMContentLoaded", function () {
    cart();
});






//////////////of/stack


function getParentNode(element, level = 1) { // 1 - default value (if no 'level' parameter is passed to the function)
    while (level-- > 0) {
        element = element.parentNode;
        if (!element) {
            return null; // to avoid a possible "TypeError: Cannot read property 'parentNode' of null" if the requested level is higher than document
        }
    }
    return element;
}




//d//
// function fillVallue() {
//     let of = document.getElementById("of");
//     of.elements["surl"].value = "http://localhost/payuphpr/success.php";
//     of.elements["furl"].value = "http://localhost/payuphpr/failure.php";
//     // of.elements["amount"].value = 1.05;//getTotal();
//     of.elements["firstname"].value = "azar"; // getName();
//     of.elements["email"].value = "mujawazaruddin@gmail.com"; // getEmail();
//     of.elements["phone"].value = 8329005690;// getPhone();
//     of.elements["productinfo"].value = getAllCookies().toString();
//     // 
//     let payuForm = document.forms.payuForm;
//     payuForm.submit();
// }