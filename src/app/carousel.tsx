import Image from "next/image";

async function getMovies() {
    const res = await fetch("https://api.example.com/movies/trending", {
        next: { revalidate: 3600}
    })
    if (!res.ok) {
        throw new Error("Failed to fetch movies")
    }

    const data = await res.json()
    return data.Data
}

type MovieCardProps = {
    title: string
    releaseDate: string
    posterSrc: string
}

function MovieCard({ title, releaseDate, posterSrc }: MovieCardProps) {
    return (
        <div>
            <Image src={posterSrc} alt={title} width={150} height={225}/>
            <h4>{title}</h4>
            <p>{releaseDate}</p>
        </div>
    )
}

export default async function Carousel({ carouselTitle }: {carouselTitle: string}) {
    const movies = await getMovies()
    return (
        <div>
            <h2>{carouselTitle}</h2>
            <div>
                {movies.map(movie => (
                    <MovieCard 
                    key={movie.id}
                    title={movie.title}
                    releaseDate={movie.release_date}
                    posterSrc={movie.poster_path}/>
                ))}
            </div>
        </div>
    )
}