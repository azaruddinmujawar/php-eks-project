

function loadSection(section_name) {
    
    if (document.getElementById(section_name) === null) {
        console.log(document.getElementById(section_name));
        console.log("section not available:" + section_name);
        return;
    }
	
    let xhr = new XMLHttpRequest();
    let url = "../s/" + section_name + ".html";
    let section_id = section_name;
    //------------------------------------------------
    // set request properties before sending request
    xhr.open("GET", url, true);
    xhr.onload = function () {
        let extfile = xhr.responseText;
        let section = document.getElementById(section_id);
        section.innerHTML = extfile;
    }
    //send request
    xhr.send();
}


function loadAll(){
    loadSection("navbar");
    loadSection("welcome");
    loadSection("services");
    loadSection("about");
    loadSection("contact");
    loadSection("footer");
}


window.onload=loadAll;
