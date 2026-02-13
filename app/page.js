import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 32, fontFamily: "system-ui" }}>
    <h1>My Static Next Site</h1>
    <p>Działa jako static export → wrzucasz na zwykły hosting.</p>

    <ul>
      <li><Link href="/o-mnie">O mnie</Link></li>
      <li><Link href="/kontakt">Kontakt</Link></li>
    </ul>
  </main>
  );
}
