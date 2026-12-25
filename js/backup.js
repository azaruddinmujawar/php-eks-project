function addToCart(abc) {
    let elm = getElementById("wb");
    addItemToCart(elm.id);
    addNotifyCount();
}



function addItemToCart(id){
    let count = parseInt(getCookie("cartItemCount"));
    setCookie("item" + count, id, 30);

    for(i=0;i<count;i++)
    {
        getCookie("item" + i);
        console.log();
    }
}



function addToCart(element) {
      
    addNotifyCount();
}

function addNotifyCount() {
    let cart_notify = document.getElementById("cart-notify");
    let count = parseInt(getCookie("cartItemCount"));
    console.log(count);
    count = count + 1;
    cart_notify.innerHTML = count;
    setCookie("cartItemCount", count, 30); 
}
