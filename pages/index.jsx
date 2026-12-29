import Link from 'next/link'
import styles from '@/styles/Home.module.css'

export default function Home() {
  return (
    <main className={styles.home}>
      <div className={styles.firstScreen}>
        <header className={styles.hero}>
          <h1>Computer Science and Engineering Association</h1>
          <div className={styles.heroMeta}>
            <p>National Institute of Technology Calicut</p>
            <div className={styles.terminalArt} aria-hidden="true" />
          </div>
        </header>

        <div className={styles.intro}>
          <p>
            Computer Science and Engineering Association is an integral part of the Department of 
            Computer Science and Engineering of NIT Calicut. We organize events which help in 
            enhancing technical and scientific aptitude among students like coding competitions, 
            technical workshops and talks by eminent researchers.
          </p>
          <Link href="/about" className={styles.textLink}>
            About CSEA <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <hr className={styles.screenDivider} />
      </div>

      <div className={styles.publications}>
        <section className={styles.threads} aria-labelledby="threads-heading">
          <div className={styles.featureCopy}>
            <h2 id="threads-heading">Threads</h2>
            <p>CSEA’s annual technology magazine.</p>
            <Link href="/threads" className={styles.textLink}>
              Read Threads <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className={styles.threadsCover} aria-hidden="true" />
        </section>

        <section className={styles.yearbook} aria-labelledby="yearbook-heading">
          <div className={styles.featureCopy}>
            <h2 id="yearbook-heading">Yearbook</h2>
            <p>A look back at the graduating batches of NIT Calicut CSE.</p>
            <Link href="/yearbook" className={styles.textLink}>
              Browse yearbooks <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className={styles.yearbookArt} aria-hidden="true" />
        </section>
      </div>

      <section className={styles.activities} aria-labelledby="activities-heading">
        <div>
          <h2 id="activities-heading">Activities</h2>
          <p>Explore coding competitions, workshops, and talks organized by CSEA.</p>
        </div>
        <Link href="/activities" className={styles.textLink}>
          Explore events <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  )
}
