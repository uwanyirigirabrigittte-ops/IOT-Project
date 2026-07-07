import Link from 'next/link';
import styles from './Navbar.module.css';
import Image from 'next/image';
export default function Navbar() {
  const navLinks = [
    { name: "Home", href: "/home" },
    { name: "About us", href: "/about" },
    { name: "Product", href: "/companies" },
    { name: "Team", href: "/team" },
    { name: "Contacts", href: "/contacts" },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        
<Link href="/home" className={styles.logoLink}>
  <Image 
            src="/logo.png"           
            alt="HERckers Logo" 
            width={220}              
            height={80}              
            priority                 
            className={styles.logoImg}
          />
</Link>

        <nav>
          <ul className={styles.menu}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={styles.navItemLink}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

