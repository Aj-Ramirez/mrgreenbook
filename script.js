document.addEventListener("DOMContentLoaded", function () {
  const pageFlip = new St.PageFlip(document.getElementById("demoBookExample"), {
    width: 960,
    height: 1080,
    size: "stretch",
    minWidth: 315,
    maxWidth: 1000,
    minHeight: 420,
    maxHeight: 1350,
    maxShadowOpacity: 0.2,
    showCover: true,
    mobileScrollSupport: false,
  });

  // load pages
  pageFlip.loadFromHTML(document.querySelectorAll(".page"));

  //   document.querySelector(".page-total").innerText = pageFlip.getPageCount();

  // Function to flip to the previous page
  function flipToPreviousPage(e) {
    pageFlip.flipPrev();
    // console.log("Flipping to the previous page");
    e.stopPropagation(); // Prevent bubbling
  }

  // Function to flip to the next page
  function flipToNextPage(e) {
    pageFlip.flipNext();
    // console.log("Flipping to the next page");
    e.stopPropagation(); // Prevent bubbling
  }

  // Add click event listeners to buttons
  //   document.querySelector(".btn-prev").addEventListener("click", flipToPreviousPage);
  //   document.querySelector(".btn-next").addEventListener("click", flipToNextPage);

  // Ensure focus is set on document body on click
  //   document.body.addEventListener('click', () => document.body.focus());

  // Add keypress event listener for flipping pages
  document.addEventListener("keydown", (e) => {
    console.log(`Key pressed: ${e.key}`);
    if (e.key === "ArrowLeft") {
      flipToPreviousPage(e);
    } else if (e.key === "ArrowRight") {
      flipToNextPage(e);
    }
  });

  $(document).keydown(function (event) {
    {
      switch (event.which) {
        case 37: // Left arrow key
          flipToPreviousPage;
          break;
        case 39: // Right arrow key
          flipToNextPage;
          break;
      }
    }
  });

  // triggered by page turning
  //   pageFlip.on("flip", (e) => {
  //     document.querySelector(".page-current").innerText = e.data + 1;
  //   });

  // triggered when the state of the book changes
  pageFlip.on("changeState", (e) => {
    document.querySelector(".page-state").innerText = e.data;
  });

  // triggered when page orientation changes
  pageFlip.on("changeOrientation", (e) => {
    document.querySelector(".page-orientation").innerText = e.data;
  });
});

// window.onload = function () {
//   function toggleContainerMob() {
//     const containerMob = document.querySelector(".container-mob");

//     if (window.screen.width > 1000 || window.innerWidth > 1000) { // Changed to screen width
//       if (containerMob) {
//         containerMob.remove();
//         console.log(0); // Logs when container is removed
//       }
//     } else {
//       if (!sessionStorage.getItem("reloaded")) {
//         sessionStorage.setItem("reloaded", "true");
//         location.reload();
//         console.log(1); // Logs when page reloads
//       }
//     }
//   }

//   toggleContainerMob(); // Initial check on page load
// };

// // Check on window resize
// window.addEventListener("resize", toggleContainerMob);

// function containerMobPush() {
//     if (window.screen.width < 1000 || window.innerWidth < 1000) {
//         const containerMob = document.querySelector(".container-mob");
//         const mobileContent = `<!--/* MOBILE */-->
//     <section class="section-1-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-1-mob.jpg" height="908px" width="100%" alt="Section 1 Mr Green" loading="lazy">
//         <div class="mob-content page-center-content">
//             <h2 class="page-header"><span class="highlight-font betiq">Betiquette</span></h2>
//             <h3 class="sub-title"><strong>TIP</strong> <span class="highlight-font">#1</span></h3>
//             <br/>
//             <p class="para-content">"En sand gentleman skal kende sig selv, først da kan han tjene andre."</p>
//             <p>&nbsp;</p>
//             <p>&nbsp;</p>
//             <span class="content-header"><strong>MR GREEN’S MÅDE AT </strong><span class="highlight-font">SPILLE PÅ</span></span>
//                 <br/>
//                 Velkommen til Mr Greens vidunderlige verden, hvor underholdning er synonym med sikkerhed og ansvarlighed. Mr Green giver dig en god oplevelse og omfavner manerer, ansvar og eksemplarisk sportsånd.
//                 <p>&nbsp;</p>
//                 Grundlagt i 2007 etablerede Mr Green sig hurtigt som en førende spiludbyder for dem, der søger sjov og spænding ved online spillemaskiner og kvalitetsbordspil som Blackjack og Roulette. Med gode historier, rigt indhold og humoristiske anekdoter, der kan få selv det mest hærdede ansigt til at smile, er alle oplevelser hos Mr Green samlet under paraplyen af sikker, ansvarlig spil – noget vi har valgt at kalde Green!
//         </div>
//     </section>

//     <section class="section-2-mob sec-2">
//         <img class="bg-img-mob" src="./imgs/mob/section-2-mob.jpg" alt="Section 2 Mr Green" loading="lazy">
//         <div class="mob-content page-center-content">
//             <span class="header">MR GREEN - MANDEN, MYTEN,</span> <span class="highlight-font">Gentlemanden</span>
//                 <p>&nbsp;</p>
//                 Mr Green er en klassisk gentleman af hjertet. Han er altid høflig og hilser altid andre med et varmt smil og en respektfuld opførsel, der straks får folk til at føle sig godt tilpas. Hans respekt strækker sig til alle, han møder, og han behandler alle med samme hensyn og værdighed uanset deres baggrund eller status. Let genkendelig i sit skræddersyede tredelte jakkesæt, pålidelige paraply i hånden og ikoniske grønne bowlerhat, der ubesværet tilføjer et strejf af mystik og anonymitet til hans eventyr, nyder Mr Green at forblive beskeden og tilbagetrukket.
//         </div>
//     </section>

//      <section class="section-2-mob sec-2-1">
//         <img class="bg-img-mob" src="./imgs/mob/section-2-1-mob.jpg" alt="Section 2 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-2 page-center-content">
//                 Men en gentleman har også sans for humor, og Mr Green tilføjer charme og lethed til hver interaktion. Hans humor er intelligent og hensynsfuld, aldrig på andres bekostning, og altid leveret med et glimt i øjet. Mr Green er urokkelig i sin forpligtelse til ærlighed og retfærdighed.
//         </div>
//     </section>

//      <section class="section-3-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-3-mob.jpg" alt="Section 3 Mr Green" loading="lazy">
//         <div class="mob-content page-center-content">
//             <span class="header">MR GREEN – MANDEN, MYTEN,</span> <span class="highlight-font">Gentlemanden</span>
//                 <br/>
//                 <strong>GUIDE TIL BETIQUETTE</strong>
//                 <p>&nbsp;</p>
//                 Mr Green er en klassisk gentleman af hjertet. Han er altid høflig og hilser altid andre med et varmt smil og en respektfuld opførsel, der straks får folk til at føle sig godt tilpas. Hans respekt strækker sig til alle, han møder, og han behandler alle med samme hensyn og værdighed uanset deres baggrund eller status. Let genkendelig i sit skræddersyede tredelte jakkesæt, pålidelige paraply i hånden og ikoniske grønne bowlerhat, der ubesværet tilføjer et strejf af mystik og anonymitet til hans eventyr, nyder Mr Green at forblive beskeden og tilbagetrukket.
//         </div>
//     </section>

//      <section class="section-4-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-4-mob.jpg" alt="Section 4 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-4 page-center-content">
//             <span class="header">ESSENSEN AF <span class="highlight-font">Spil</span></span>
//                 <br/>
//                 I huset for God Betiquette betyder værdier alt. Her er, hvad du kan forvente af din Mr Green Betiquette-oplevelse.
//                 <p>&nbsp;</p>
//                 <strong>1. MASSER AF SPÆNDING OG STILFULDE FORNØJELSER</strong>
//                 <br/>
//                 Fantastiske spillemaskiner og Live Casino-spil, skræddersyede øjeblikke, givende oplevelser og uforbeholden underholdning. Alt, hvad der sker i Mr Greens hus, er garanteret at bringe et smil frem på dit ansigt. Mr Green er værten og han skuffer ikke sine spillere, når det kommer til sjov og glæde.
//         </div>
//     </section>

//      <section class="section-4-1-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-4-1-mob.jpg" alt="Section 4 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-4-1 page-center-content">
//             <strong>2. INKLUSIVITET</strong><br/>
//             Alle over 18 år er velkomne. Inklusivitet er hjertet i Mr Green-fællesskabet og gentlemanden siger gladeligt velkommen til alle. Mr Green hylder mangfoldighed og gør sit bedste for at sørge for at alle spillere føler sig værdsat og respekteret. Mr Green er et levende, engagerende miljø, designet til at byde alle velkommen.
//             <br/><strong>3. SOFISTIKATION</strong><br/>
//             Man kan sige, at 'Klasse' er Mr Greens mellemnavn. Sofistikation er, hvad han bringer til festen. Uanset hvor han går. Mr Green mener, at spil bør være en underholdende oplevelse. Og når du træder ind i hans hus, kan du forvente kvalitet, elegance og bedst i klassen.
//             <br/><strong>4. RESPEKT</strong><br/>
//             Spil med respekt. Spil fair. Spil ærligt. Det er hvad Mr Green står for. Mr Green sætter en dyd i at spillere forstår og respekterer deres egne begrænsninger. Derfor har Mr Green en dedikeret side med information om dette, som vi kalder Green Gaming.
//         </div>
//     </section>

//      <section class="section-5-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-5-mob.jpg" alt="Section 5 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-5 page-center-content">
//             <span class="header">MR GREENS <span class="highlight-font">Mission</span></span>
//             <!--/* <p>&nbsp;</p> */-->
//             <br/><br/>
//             <span class="header"><span class="highlight-font">Spil</span> med stil hos Mr Green</span><br/>
//             Som den gentlemand han er, bringer Mr Green god stil til underholdningen ved online spil.
//             <br/>
//             Denne mission udtrykkes gennem God Betiquette.
//         </div>
//     </section>

//      <section class="section-6-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-6-mob.jpg" alt="Section 6 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-6 page-center-content">
//            <span class="header">PRISBELØNNET SIDEN <span class="highlight-font">2009</span></span>
//             <p>&nbsp;</p>
//             Det handler om at vide, at man gør det rigtige. Hos Mr Green fokuserer vi på at skabe et sikkert, inkluderende og ansvarligt spillemiljø. Vi prioriterer vores spilleres velbefindende over alt andet og sikrer, at enhver oplevelse er fornøjelig, retfærdig og mindeværdig. Vores forpligtelse til integritet og ekspertise driver os til konsekvent at levere det bedste inden for online underholdning som også er reflekteret i mange forskellige priser.
//         </div>
//     </section>

//      <section class="section-6-1-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-6-1-mob.jpg" alt="Section 6 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-6 page-center-content">
//                 <p><strong>EGR Nordics 2022</strong> - Safer Gaming Operator</p>
//                 <p><strong>EGR Nordics Awards 2021</strong> - Safer gaming - Operator of the Year</p>
//                 <p><strong>EGR Marketing and Innovation Award 2020</strong> - Brand of the Year</p>
//                 <p><strong>EGR Nordics Awards 2020</strong> - Operator of the Year</p>
//                 <p><strong>EGR Marketing and Innovation Award 2019</strong> - Innovation in Compliance and Responsible Gaming</p>
//                 <p><strong>EGR Nordic 2019</strong> - Affiliate - Operator of the Year</p>
//                 <p><strong>EGR Nordic 2019</strong> - Socially responsible - Operator of the Year</p>
//         </div>
//     </section>

//      <section class="section-7-mob">
//         <img class="bg-img-mob" src="./imgs/mob/section-7-mob.jpg" alt="Section 7 Mr Green" loading="lazy">
//         <div class="mob-content mob-content-sec-6 page-center-content">
//             <p><strong>IGA 2019</strong> - LIVE Casino of the Year</p>
//             <p><strong>EGR Marketing and Innovation Award 2019</strong> - Innovation in Compliance and Responsible Gaming</p>
//             <p><strong>EGR Marketing and Innovation Award 2019</strong> - Mobile Marketing Campaign</p>
//             <p><strong>EGR Nordic 2019</strong> - Social responsibility - Operator of the Year</p>
//             <p><strong>CEEG 2018</strong> - Best Overall - Casino Operator of the Year</p>
//             <p><strong>EGR 2018 (Marketing and Innovation)</strong> - This year's marketing campaign</p>
//             <p><strong>Global Gaming 2018</strong> - Corporate Responsibility Supplier of the Year</p>
//             <p><strong>IGA 2018</strong> - Social responsibility - Operator of the Year</p>
//             <p><strong>IGA 2017</strong> - Online Gaming Provider of the Year</p>
//             <p><strong>EGR 2017</strong> - Nordic Operator of the Year</p>
//             <p><strong>EGR 2017</strong> - This year's personal marketing campaign</p>
//             <p><strong>SBC 2017</strong> - Socially responsible bookmaker of the Year</p>
//             <p><strong>EGR 2016</strong> - Slot Operator of the Year</p>
//             <p><strong>EGR 2016</strong> - This year's affiliate program</p>
//             <p><strong>IGA 2016</strong> - Mobile Operator of the Year</p>
//             <p><strong>IGA 2016</strong> - Innovative App of the Year</p>
//             <p><strong>IGA 2016</strong> - Casino App of the Year</p>
//             <p><strong>IGA 2015</strong> - Online Casino Operator of the Year</p>
//             <p><strong>EGR 2014</strong> - Highest Rated Slot Operator</p>
//             <p><strong>IGA 2014</strong> - Online Casino Operator of the Year</p>
//             <p><strong>EGR 2014</strong> - Casino Brand of the Year</p>
//             <p><strong>IGA 2013</strong> - Online Casino Operator of the Year</p>
//             <p><strong>EGR 2012</strong> - Socially responsible operator of the year</p>
//             <p><strong>INTERNETWORLD TOP 100 Award</strong> - 2014, 2013, 2012, 2011, 2010, 2009 EGR “Power 50” - Most Influential Gaming Company</p>
//         </div>
//     </section>`
//         containerMob.innerHTML = `${mobileContent}`;
//     }
//   }


// document.addEventListener("resize", containerMobPush);
// containerMobPush();

