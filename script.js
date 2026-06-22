
let currentSong = new Audio();
let songs;
let currfolder;

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}


async function getSongs(folder) {
    currfolder = folder;
    let a = await fetch(`/${folder}/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }

    }
    
   
// It shows all the songs in the playlist
let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
songUL.innerHTML = ""
for (const song of songs) {
     songUL.innerHTML = songUL.innerHTML + `<li>
 
                         <img src="music.svg" alt="Music">
                         <div class="info">  
                            <div> ${song
             .replaceAll("%20", " ")
             .replaceAll("%EF", " ")
             .replaceAll("%BD", " ")
             .replaceAll("%2C", " ")
             .replaceAll("%9C", " ")
              
            
            
            
            }</div> 
                            <div>Sid</div>
                         </div>
                         <div class="playnow">
                             <span>Play Now</span>
                         <img class = invert src="playnow.svg" alt="Play">
                     </div> 
                     <button class="download-btn" data-url="/${currfolder}/${song}">⬇</button>

                     </li>`;

 }

// Enable download button functionality

document.querySelectorAll(".download-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      const url = this.getAttribute("data-url");
      const a = document.createElement("a");
      a.href = url;
      a.download = url.split("/").pop();
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  });



 // Attach an event listener to each song
 Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e=>{
     e.addEventListener("click", element=>{
     
     playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
     })
 })
    return songs
}

const playMusic = (track, pause=false)=>{
    
    currentSong.src = `/${currfolder}/` + track
    if(!pause){
    currentSong.play()
    play.src = "pause.svg"
    }
    
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"
}

async function displayAlbums() {
    let a = await fetch(`/songs/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")
    Array.from(anchors).forEach(async e=>{
        if(e.href.includes("/songs")){
           let folder = e.href.split("/").slice(-2)[0]
           
    
        }
    })
}

//Load the playlist whenever card is clicked
Array.from(document.getElementsByClassName("card")).forEach(e=>{
    e.addEventListener("click", async item=>{
        songs = await getSongs(`songs/${item.currentTarget.dataset.folder}`)
        playMusic(songs[0])
    })

})

async function main() { 
    

    //Get the list of all the songs
    await getSongs("songs/Bollywood")
    
    playMusic (songs[0],true)

    //Display all the albums on the page
    displayAlbums()



    //Attach an event listner to play, next and previous.
    play.addEventListener("click", ()=>{
        if(currentSong.paused){
            currentSong.play()
            play.src = "pause.svg"
        }
        else{
            currentSong.pause()
            play.src = "play.svg"
        }
    })

    // listen For Time Update Event
    currentSong.addEventListener("timeupdate", ()=>{
        console.log(currentSong.currentTime, currentSong.duration)
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.
        currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.
        duration)* 100 + "%"  
    })

    // Add an event listner to seekbar
    document.querySelector(".seekbar").addEventListener("click", e=>{
        let percent = (e.offsetX/e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration)*percent)/100        
    })

    // Add an event listner for hamburger
    document.querySelector(".hamburger").addEventListener("click", ()=>{
        document.querySelector(".left").style.left = "0"
    })

     // Add an event listner for close button
     document.querySelector(".close").addEventListener("click", ()=>{
        document.querySelector(".left").style.left = "-110%"
    })

    // Add an event listner for previous and next button
    previous.addEventListener("click", ()=>{
        console.log("Previous Clicked")
        console.log(currentSong)
        let index = songs.indexOf(currentSong.src.split("/").slice(-1) [0])
        if((index - 1) >= 0 ){
            playMusic(songs[index - 1])
        }
    })

    next.addEventListener("click", ()=>{
        console.log("Next Clicked")
        
        let index = songs.indexOf(currentSong.src.split("/").slice(-1) [0])
        if((index + 1) < songs.length ){
            playMusic(songs[index + 1])
        }
    })
    //Add an event to volume
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",
    (e)=>{
        console.log("Setting volume to", e.target.value, "/ 100")
        currentSong.volume = parseInt(e.target.value)/100
        if (currentSong.volume > 0){
            document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg" , "volume.svg")  
        }
       
    })

    //Add an event listner to mute the track
    document.querySelector(".volume>img").addEventListener("click",e=>{
        
        if(e.target.src.includes("volume.svg")){
            e.target.src = e.target.src.replace("volume.svg", "mute.svg") 
            currentSong.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value=0;
        }
        else{
            e.target.src = e.target.src.replace("mute.svg", "volume.svg")
            currentSong.volume = .10;
            document.querySelector(".range").getElementsByTagName("input")[0].value=10;
        }
    })
// Event listener for Sign Up button
document.querySelector(".signupbtn").addEventListener("click", () => {
    window.location.href = "signup.html";
});

// Event listener for Log In button
document.querySelector(".loginbtn").addEventListener("click", () => {
    window.location.href = "login.html";
});

localStorage.setItem("username", document.querySelector("input").value);

// Live search in current song list
document.getElementById("searchInput").addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const listItems = document.querySelectorAll(".songList ul li");

    listItems.forEach(item => {
        const songName = item.querySelector(".info div").innerText.toLowerCase();
        item.style.display = songName.includes(searchTerm) ? "flex" : "none";
    });
});


}


main()



