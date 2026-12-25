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


document.addEventListener("DOMContentLoaded", function() {
    loadSection("navbar");
    //loadSection("footer");z
  });


