import Link from 'next/link';
import Image from 'next/image';
import styles from './team.module.css';

export default function TeamPage() {
  
  const teamMembers = [
    { 
      name: "Grace Mwai", 
      title: "Product Manager", 
      imageSrc: "/grace.jpg" 
    },
    { 
      name: "Gikundiro Samantha Linda", 
      title: "Frontend Engineer", 
      imageSrc: "/samantha.png" 
    },
    { 
      name: "Sandra Twala", 
      title: "Backend Engineer", 
      imageSrc: "/sandra.jpg" 
    },
    { 
      name: "Uwanyirigira Brigitte", 
      title: "IOT Engineer", 
      imageSrc: "/brigitte.png" 
    },
  ];

  return (
    <section className={styles.teamSection}>
      <div className={styles.container}>
        
       
        <div className={styles.headerBlock}>
          <span className={styles.topSubTitle}>Our Management</span>
          <h2 className={styles.sectionTitle}>Guiding Growth, Inspiring Excellence</h2>
          <p className={styles.sectionDescription}>
            At HERckers, our management team leads with vision, innovation, and integrity—driving sustainable growth while delivering technical value to our partners and local community ecosystems.
          </p>
        </div>

       
        <div className={styles.grid}>
          {teamMembers.map((member, index) => (
            <div key={index} className={styles.card}>
              
            
              <div className={styles.imageBox}>
                <Image 
                  src={member.imageSrc} 
                  alt={member.name}
                  fill 
                  className={styles.profileImg}
                  priority={index < 2} 
                />
              </div>

              <h3 className={styles.memberName}>{member.name}</h3>
              <p className={styles.memberRole}>{member.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
