import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    return (
        <nav>
            <Image src="" alt="Cineverse logo" height={40} width={120}/>
            <ul>
                <li><Link href="">Home</Link></li>
                <li><Link href="">Discover</Link></li>
                <li><Link href="">TV Shows</Link></li>
                <li><Link href="">My Watchlist</Link></li>
            </ul>
            <input type="search" placeholder="🔎 Search"/>
            <Image src="" alt="user avatar" height={36} width={36}/>
            <button type="button">Log out</button>
        </nav>
    )
}