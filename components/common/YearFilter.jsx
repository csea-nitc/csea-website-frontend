import { useState } from 'react'
import { getYear } from '@/lib/utils'

import styles from './YearFilter.module.css'

// Year list on the left, matching items on the right.
// `items` need a `date`; `children` is a function that renders the filtered items.
export default function YearFilter({ allLabel, items, children }) {
	const [selectedYear, setSelectedYear] = useState(null)

	const years = [...new Set(items?.map((item) => getYear(item?.date)).filter(Boolean))].sort((a, b) => b - a)
	const shownItems = selectedYear ? items.filter((item) => getYear(item?.date) === selectedYear) : items ?? []

	return (
		<section className={styles['wrapper']}>
			<nav className={styles['years']} aria-label='Filter by year'>
				{[null, ...years].map((year) => (
					<button
						key={year ?? 'all'}
						type='button'
						aria-pressed={selectedYear === year}
						className={`${styles['year']} ${selectedYear === year ? styles['selected'] : ''}`}
						onClick={() => setSelectedYear(year)}
					>
						{year ?? allLabel}
					</button>
				))}
			</nav>
			<div className={styles['content']}>{children(shownItems)}</div>
		</section>
	)
}
