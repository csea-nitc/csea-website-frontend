import SectionTitle from './SectionTitle'
import styles from './CardGrid.module.css'

export default function CardGrid({ children }) {
	return <div className={styles['grid']}>{children}</div>
}

export function LatestSection({ id, children }) {
	return (
		<section id={id} className={`${styles['section']} flex flex-col gap-6 border-b border-[var(--border-color)]`}>
			<SectionTitle title={'Latest'} />
			<CardGrid>{children}</CardGrid>
		</section>
	)
}
