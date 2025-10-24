import Image from "next/image";
import Link from "next/link";

type HeroProp = {
    title: string
    description: string
    imageUrl: string
    trailerUrl: string
}

export default function Hero({ title, description, imageUrl, trailerUrl }: HeroProp) {
    return (
        <section>
            <Image 
                src={imageUrl}
                alt={`Poster for ${title}`}
                layout="fill"
                objectFit="cover"
                priority={true}
                quality={85}
                height={100}
                width={80}/>
                <div className="heroOverlay"/>
                <div className="heroContent">
                    <h1>{title}</h1>
                    <p>{description}</p>
                    <Link href={trailerUrl}>Watch trailer</Link>
                </div>
        </section>
    )
}