// WRITE YOUR JS CODE HERE
var key="xQYlWXURHNipV0DJ2aqcAAFZMigMeO54X4EsIDfy";
var imageonload=document.getElementById("apod-image");
var loadingspinner=document.getElementById("apod-loading");
var apoddate=document.getElementById("apod-date");
var apoddateinput=document.getElementById("apod-date-input");
var apodtitle=document.getElementById("apod-title");
var apodexplanation=document.getElementById("apod-explanation");
var apoddetail=document.getElementById("apod-date-detail");
var copyrightinfo=document.getElementById("apod-copyright");
var apoddateinfo=document.getElementById("apod-date-info");
var apodmedia=document.getElementById("apod-media-type");




//date 
const today=new Date().toLocaleString('en-us', { month: '2-digit', day: '2-digit', year: 'numeric' });
console.log(today);
const editdate=today.split("/");
const mm=editdate[0].padStart(2,'0');
const dd=editdate[1].padStart(2,'0');
const yyyy=editdate[2];
const formattedtoday=`${yyyy}-${mm}-${dd}`;
console.log(formattedtoday);


async function getspacedata(selecteddate){
    try{
    imageonload.classList.add("hidden");
    loadingspinner.classList.remove("hidden");
    var url=`https://api.nasa.gov/planetary/apod?api_key=${key}`;
    if(selecteddate){
        url+=`&date=${selecteddate}`;
    }
    var spaceData = await fetch(url);
    var spaceDataJson = await spaceData.json();
    displayData(spaceDataJson);
    }
    catch(error){
        console.log(error);
    }finally{
         imageonload.classList.remove("hidden");
    loadingspinner.classList.add("hidden");
    }
}
getspacedata();
function displayData(data){
    let todaydate=new Date(data.date).toLocaleString('en-us', { month: 'long', day: '2-digit', year: 'numeric' });
    let shortdate=new Date(data.date).toLocaleString('en-us', { month: 'short', day: '2-digit', year: 'numeric' });
    let digitdate=new Date(data.date).toLocaleString('en-us', { month: '2-digit', day: '2-digit', year: 'numeric' });
    apoddate.innerHTML=`Astronomy Picture of the Day - ${todaydate}`;
    apoddateinput.value=formattedtoday;
    apoddateinput.setAttribute("max",formattedtoday);
    apoddateinput.nextElementSibling=shortdate;
    if(data.media_type=="image"){
        imageonload.setAttribute("src",data.hdurl);
    }
    apodtitle.innerHTML=data.title;
    apodexplanation.innerHTML=data.explanation;
    apoddetail.innerHTML=`<i class="far fa-calender mr-2"></i>${todaydate}`;
    copyrightinfo.innerHTML=`&copy; ${data.copyright}`;
    apoddateinfo.innerHTML=digitdate;
    apodmedia.innerHTML=data.media_type.toUpperCase();
}


apoddateinput.addEventListener("change",function(){
    const selecteddate=this.value;
    if(!selecteddate){
        return;
    }
    getspacedata(selecteddate);
});
const navlinks=document.querySelectorAll(".nav-link");
const appsection=document.querySelectorAll(".app-section");



navlinks.forEach(function(link){
    
link.addEventListener("click",function(){
    const targetsection=this.getAttribute("data-section");
    appsection.forEach(section=>{
     section.classList.add("hidden");
    });
    navlinks.forEach(nav=>{
        nav.classList.remove("active");
    });
    document.querySelector(`.app-section[data-section="${targetsection}"]`).classList.remove("hidden");
    this.classList.add("active");
})
});



/// launch screen
async function getlaunchdata(){
    try{
    var url=`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`;
    const launchData=await fetch(url);
    const {results}=await launchData.json();
    console.log(results);
    displayfirstcard(results[0]);
    displayothercards(results.slice(1,10));  
    }
    catch(error){
        console.log(error);
    }
}
getlaunchdata();

function displayfirstcard(cardobject){
var launchcard=document.getElementById("featured-launch");
launchcard.innerHTML=` <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${cardobject.status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${cardobject.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${cardobject.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${cardobject.rocket.configuration.name}</span>
                      </div>
                    </div>
                   ${getdaysuntillunch(cardobject.net) !== 0 ? ` <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${getdaysuntillunch(cardobject.net)}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>`:''}
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${new Date(cardobject.net).toLocaleString('en-US', {weekday: 'long', month: 'long', day: '2-digit', year: 'numeric' })}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${new Date(cardobject.net).toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit', hour12: true,timeZone: 'UTC' })+" UTC"}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${cardobject.pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${cardobject.pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                     ${cardobject.mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                    <img src="${cardobject.image?.image_url}" onerror=this.src="assets/images/launch-placeholder.png" alt="Launch Image" class="object-cover w-full h-full"/>
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`;
}function displayothercards(cardarrays){
    let cartona=``;
    for(let i=0;i<cardarrays.length;i++){
        cartona+=`<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
             <div class="relative h-48 bg-slate-900/50 overflow-hidden">
  <img
    src="${cardarrays[i].image?.image_url}"
    onerror="this.src='assets/images/launch-placeholder.png'"
    
  />

  <div class="absolute top-3 right-3">
    <span class="px-3 py-1 bg-green-500/90 text-white rounded-full text-xs font-semibold">
      ${cardarrays[i].slug}
    </span>
  </div>
</div>

              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${cardarrays[i].launch_service_provider.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    SpaceX
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(cardarrays[i].net).toLocaleString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${new Date(cardarrays[i].net).toLocaleTimeString('en-US', {hour: '2-digit', minute: '2-digit', hour12: true,timeZone: 'UTC' })+" UTC"}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${cardarrays[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">KSC, LC-39A</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`
    }
document.getElementById("launches-grid").innerHTML=cartona;
}function getdaysuntillunch(netdate){
    const launchDate=new Date(netdate);
    const currentDate=new Date();
    const timeDiff=launchDate-currentDate;//ms
    const diffdays=Math.ceil(timeDiff/(1000*60*60*24));
    return diffdays;
    
}



async function getplantesata(){
    try{
    var url=`https://solar-system-opendata-proxy.vercel.app/api/planets`;
    const planetData=await fetch(url);
    const planetDataJson=await planetData.json();
    console.log(planetDataJson);
    return planetDataJson.bodies;
    }catch(error){
        console.log(error);
    }

}
getplantesata();
const planetcards=document.querySelector(".planet-cards");
planetcards.addEventListener("click", async function(){
    const plant_id=card.dataset.planetId;
    const planetdata= await getplantesata();
    const selectedplanet=planetdata.find(function(planet){
        planet.englishName.toLowerCase()===plant_id.toLowerCase();
    })
    document.getElementById("planet-detail").innerHTML=`   <div
              class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8"
            >
              <div
                class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0"
              >
                <div
                  class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                >
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="${selectedplanet.image}"
                    alt="earth planet detailed realistic render with clouds and continents"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3
                      id="planet-detail-name"
                      class="text-2xl md:text-3xl font-space font-bold"
                    >
                      ${selectedplanet.englishName}
                    </h3>
                    <button
                      class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p
                    id="planet-detail-description"
                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                  >
                    ${selectedplanet.description}
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    id="planet-distance"
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${(selectedplanet.semimajorAxis/1e6).toFixed(1)} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${selectedplanet.meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${selectedplanet.mass.massValue} × 10^${selectedplanet.mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    ${selectedplanet.density} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${(selectedplanet.sideralOrbit).toFixed(2)} days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${selectedplanet.sideralRotation} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${selectedplanet.moons.length!==0?selectedplanet.moons.length:"None"}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    ${selectedplanet.gravity} m/s2
                  </p>
                </div>
              </div>
            </div>
            <div class="space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                  Discovery Info
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovered By</span>
                    <span
                      id="planet-discoverer"
                      class="font-semibold text-right"
                      >${selectedplanet.discoveredBy}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold"
                      >${selectedplanet.discoveryDate}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold"
                      >${selectedplanet.bodyType}</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold">${selectedplanet.volvalue} × 10^${selectedplanet.volExponent} km</span>
                  </div>
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                  Quick Facts
                </h4>
                <ul id="planet-facts" class="space-y-3 text-sm">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Only known planet with liquid water</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Atmosphere contains 78% nitrogen</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Magnetic field protects from solar wind</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Formed 4.54 billion years ago</span
                    >
                  </li>
                </ul>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-satellite text-blue-400 mr-2"></i>
                  Orbital Characteristics
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Perihelion</span>
                    <span id="planet-perihelion" class="font-semibold"
                      >147.1M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Aphelion</span>
                    <span id="planet-aphelion" class="font-semibold"
                      >152.1M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Eccentricity</span>
                    <span id="planet-eccentricity" class="font-semibold"
                      >0.0167</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Inclination</span>
                    <span id="planet-inclination" class="font-semibold"
                      >0.00°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Axial Tilt</span>
                    <span id="planet-axial-tilt" class="font-semibold"
                      >23.44°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Avg Temperature</span>
                    <span id="planet-temp" class="font-semibold">15°C</span>
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Escape Velocity</span>
                    <span id="planet-escape" class="font-semibold"
                      >11.2 km/s</span
                    >
                  </div>
                </div>
              </div>
              <button
                class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                <i class="fas fa-book mr-2"></i>Learn More
              </button>
            </div>`;

})



