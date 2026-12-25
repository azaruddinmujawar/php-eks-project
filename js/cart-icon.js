
function addToCart(elm) {
    // let elm = document.getElementById("wb");
    console.log(elm);
    addItemToCart(elm.id);
    addNotifyCount();
}

function getCartItemCount(){
  // let count_str = getCookie("cartItemCount");
  //     if(count_str === ""){
  //       console.log("inside if count_str:" + count_str);
  //       return 0;
  //     }
  //     console.log("count_str:" + count_str);
  //     return parseInt(count_str);

  let allcookies = getAllCookies();
      return allcookies.length;
}


function addItemToCart(id){
   let count =  getCartItemCount(); /*dbg*/console.log("count:" + count);
   
   setCookie("item" + count, id, 30);
   
   count = count+1; /*dbg*/console.log("count:+1" + count);
   setCookie("cartItemCount", count, 30);

   window.open("./cart.php","_self");

   //debug
   for(let i=0; i < count; i++)
    {
       let item = getCookie("item" + i);
        console.log(item);
    }
}

function addNotifyCount() { /*d*/ console.log("addNotifyCount()")
    let cart_notify = document.getElementById("cart-notify"); /*d*/ console.log("cart_notify:", cart_notify)
    let count = getCartItemCount();
    console.log("count:" + count);
    cart_notify.innerHTML = count;
    console.log("addNotifyCount.count:" + count)  
    if (count == 0){
      cart_notify.innerHTML = ""; 
    }
}


//notify
var myVar;
function notifyTimer() {
  myVar = setTimeout(function(){ 
    
    

    if(document.getElementById("cart-notify") == null){}
    else{
    addNotifyCount(); 
    clearTimeout(myVar);

    }
  
  }, 1000);
}


document.addEventListener("DOMContentLoaded", function() {

  notifyTimer()

  //addNotifyCount();
  //loadSection("footer");
});





