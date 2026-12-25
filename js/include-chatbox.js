
function loadSection(page_name) {

    let xhr = new XMLHttpRequest();
    let url = page_name + ".html";
    let section_id = page_name;
    //------------------------------------------------
    // set properties for navbar
    xhr.open("GET", url, true);
    xhr.onload = function () {
        let extfile = xhr.responseText;
        let section = document.getElementById(section_id);
        section.innerHTML = extfile;
    }
    //send request
    xhr.send();
}



   loadSection("chatbox");
