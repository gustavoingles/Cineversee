import Link from "next/link";
import Image from "next/image";

const logoSrc = "/logo,png"
const avatarSrc = "/default-avatar.png"

const navLinks = [
    {href: "/", label: "Home"},
    {href: "/discover", label: "Discover"},
    {href: "/tv-shows", label: "TV Shows"},
    {href: "/watchlist", label: "My Watchlist"},
]

export default function Navbar() {
    return (
        <nav>
            <Image src={logoSrc} alt="Cineverse logo" height={40} width={120}/>
            <ul>
                {navLinks.map(link =>
                <li key={link.label}><Link href={link.href}>{link.label}</Link></li>)}
            </ul>
            <input type="search" placeholder="🔎 Search"/>
            <Image src={avatarSrc} alt="user avatar" height={36} width={36}/>
            <button type="button">Log out</button>
        </nav>
    )
}