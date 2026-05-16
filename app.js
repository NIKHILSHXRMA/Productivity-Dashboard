`let input = document.querySelector('.inp')
let button = document.querySelector('.btn')
let card = document.querySelector('.card')

button.addEventListener('click',()=>{
    let moviename = input.value.trim()
    if(moviename.length>0){
        getData(moviename).then((details)=>{
            renderData(details)
        })
    }else{
        alert("Wrong Movie Name !")
    }
})

function getData(data){
    return fetch(`https://www.omdbapi.com?apikey=7fa44b3f&s=${data}`)
    .then((raw)=>raw.json())
}

function renderData(details){
    console.log(details)
    let cardRender = ""

    details.Search.forEach((movie) => {
        cardRender += `
        <!-- 🎬 Movie Detail Card -->
        <div class="bg-gray-900 rounded-xl shadow-lg overflow-hidden max-w-5xl w-full mx-auto flex flex-col md:flex-row mt-6">

  <!-- Poster -->
  <div class="md:w-1/3">
    <img 
      src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" 
      class="w-full h-full object-cover"
    >
  </div>

  <!-- Details -->
  <div class="p-6 md:w-2/3 space-y-3">

    <h2 class="text-3xl font-bold">
      ${movie.Title}
    </h2>

    <p class="text-gray-400">
      ${movie.Year} • ${movie.Rated} • ${movie.Runtime}
    </p>

    <p class="text-yellow-400 font-semibold text-lg">
      ⭐ IMDB: ${movie.imdbRating}
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mt-4">

      <p><span class="font-semibold">Released:</span> ${movie.Released}</p>
      <p><span class="font-semibold">Genre:</span> ${movie.Genre}</p>
      <p><span class="font-semibold">Director:</span> ${movie.Director}</p>
      <p><span class="font-semibold">Actors:</span> ${movie.Actors}</p>
      <p><span class="font-semibold">Language:</span> ${movie.Language}</p>
      <p><span class="font-semibold">Country:</span> ${movie.Country}</p>
      <p><span class="font-semibold">Awards:</span> ${movie.Awards}</p>
      <p><span class="font-semibold">Box Office:</span> ${movie.BoxOffice}</p>

    </div>

    <div class="mt-4">
      <h3 class="font-semibold mb-1">Plot</h3>
      <p class="text-gray-300 text-sm">
        ${movie.Plot}
      </p>
    </div>

    <a href="https://www.imdb.com/title/${movie.imdbID}" target="_blank">
      <button class="mt-5 bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition">
        View on IMDB
      </button>
    </a>

  </div>
</div>`
    })

    card.innerHTML = cardRender
}wchfwifhw