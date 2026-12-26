import SectionTitle from '@/components/common/SectionTitle'
import styles from './BatchSection.module.css'

function initials(name) {
	return (name ?? '').split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('')
}

export default function BatchSection({ batch, members }) {
	// Batches with no photos at all are shown as a compact list of names
	const hasPhotos = members.some((member) => member.image)

	return (
		<section id={batch} className={styles['section']}>
			<SectionTitle title={batch} />
			<ul className={`${styles['grid']} ${hasPhotos ? '' : styles['names-only']}`}>
				{members.map((member) => (
					<li key={member.id}>
						{hasPhotos && (
							<div className={styles['photo']}>
								{member.image
									? <img src={member.image} alt={member.name} loading='lazy' />
									: <span aria-hidden='true'>{initials(member.name)}</span>}
							</div>
						)}
						<h3 className={styles['name']}>{member.name}</h3>
						{member.position && <p className={styles['position']}>{member.position}</p>}
					</li>
				))}
			</ul>
		</section>
	)
}
