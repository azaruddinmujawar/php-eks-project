



     
     function whenScrollServices() {
        console.count('scrollx:' + window.scrollY);
        let title = document.getElementById('t');
        let ttext = document.getElementById('t-text');
        let crd1 = document.getElementById('crd1');
        let crd2 = document.getElementById('crd2');
        let crd3 = document.getElementById('crd3');

        let above_scrBottom200px = window.scrollY + window.innerHeight - 200;
        let is200px_inScr = above_scrBottom200px > title.offsetTop;


        if (is200px_inScr) {

             title.classList.add('a-fib');
             ttext.classList.add('tada');
             crd1.classList.add('a-fib', 'a-d600ms');
             crd2.classList.add('a-fib', 'a-d1200ms');
             crd3.classList.add('a-fib', 'a-d1800ms');

         
  
             
        } 


   }

   window.addEventListener('scroll', whenScrollServices);


///////////////////////////////////////////////////////////////////
     function whenScrollContact() {
          console.count('scrollx:' + window.scrollY);
          let title2 = document.getElementById('t2');
          let ttext2 = document.getElementById('t-text2');
          let con1 = document.getElementById('con1');
          let con2 = document.getElementById('con2');

          let above_scrBottom200px = window.scrollY + window.innerHeight - 200;
          let is200px_inScr = above_scrBottom200px > title2.offsetTop;


          if (is200px_inScr) {

               title2.classList.add('a-fib');
               ttext2.classList.add('tada');
               con1.classList.add('a-fib', 'a-d600ms');
               con2.classList.add('a-fib', 'a-d1200ms');
               
          }


     }

     window.addEventListener('scroll', whenScrollContact);


     /////////////////////////////////////////////////////////////////////////
     function whenScrollFooter() {
        //   console.count('scrollx:' + window.scrollY);
          let foo = document.getElementById('foo');
       

          let ttext3 = document.getElementById('t-text3');
          let ttext4 = document.getElementById('t-text4');
          let ttext5 = document.getElementById('t-text5');

          let fc1 = document.getElementById('fc1');
          let fc2 = document.getElementById('fc2');
          let fc3 = document.getElementById('fc3');
          let fc4 = document.getElementById('fc4');

          let above_scrBottom200px = window.scrollY + window.innerHeight - 200;
          let is200px_inScr = above_scrBottom200px > foo.offsetTop;



          if (is200px_inScr) {

               foo.classList.add('a-fib');
               ttext3.classList.add('tada');
               ttext4.style.animationDelay = "2s";
               ttext4.classList.add('tada');
               ttext5.style.animationDelay = "2s";
               ttext5.classList.add('tada');
            
              

               fc1.classList.add('a-fib', 'a-d600ms');
               fc2.classList.add('a-fib', 'a-d1200ms');
               fc3.classList.add('a-fib', 'a-d1800ms');
               fc4.classList.add('a-fib', 'a-d2400ms');
               
               
          }

     }

     window.addEventListener('scroll', whenScrollFooter);