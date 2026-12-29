import YearBookCard from './YearBookCard'
import styles from './YearBookGrid.module.css'

const YearBookGrid = ({ yearbooks }) => {
  if (!yearbooks?.length) {
    return <p className={styles.empty}>No yearbooks available yet.</p>
  }

  return (
    <div className={styles.grid}>
      {yearbooks.map((yearbook) => (
        <YearBookCard
          key={yearbook.id}
          title={yearbook.title}
          cover={yearbook.cover}
          link={yearbook.link}
        />
      ))}
    </div>
  )
}

export default YearBookGrid
