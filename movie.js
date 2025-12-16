let searchBox = document.getElementById("searchBox")
let button = document.getElementById("button")
let title = document.getElementById("title")
let year = document.getElementById("year")
let rating = document.getElementById("rating")
let genre = document.getElementById("genre")
let director = document.getElementById("director")
let duration = document.getElementById("duration")
let trailer = document.getElementById("trailer")
let play = document.getElementById("play")
let poster = document.getElementById("poster")

async function Movie_api(movie_name) {
    try{
    let response = await fetch(`http://www.omdbapi.com/?t=${movie_name}&apikey=58304039`)
    
    if(!response.ok){
        throw new Error("Movie Not Found")
    }

    let movie_details = await response.json();
    display_movie_details(movie_details)
    console.log(movie_details)
    }

    catch(err){
        alert("Error" + err.message)

    }
}

Movie_api("Welcome: to derry")

button.addEventListener("click", ()=>{
    Movie_api(searchBox.value)
})

searchBox.addEventListener("keydown", (e)=>{
    if(e.key == "Enter"){
    Movie_api(searchBox.value)
    }
})

function display_movie_details(details){
    title.innerText = `${details.Title}`
    year.innerText = `Release Year: ${details.Released}`
    description.innerText = `Plot: ${details.Plot}`
    rating.innerText = `Imdb Rating: ${details.imdbRating}`
    duration.innerText = `Duration: ${details.Title}`
    genre.innerText = `Genre: ${details.Genre}`
    director.innerText = `Directed by: ${details.Director}`
    stars.innerText = `Starring: ${details.Actors}`
    poster.src = `${details.Poster}`

}


