import { formatGallery, formatImages } from '@/lib/utils'
import axios from 'axios'

import SubNav from '@/components/common/SubNav'
import YearFilter from '@/components/common/YearFilter'
import EventGallery from '@/components/gallery/EventGallery'
import { BACKEND_URL } from '@/lib/constants'

export async function getServerSideProps() {
	try {
		const res = await axios.get(`${BACKEND_URL()}/api/galleries`, {
			params: {
				'pagination[pageSize]': 100,

				// 1. Event: Fetch basic details (title, slug, date)
				'populate[event][fields][0]': 'title',
				'populate[event][fields][1]': 'slug',
				'populate[event][fields][2]': 'date',

				// 2. Event -> Category (Relation)
				'populate[event][populate][event_category][fields][0]': 'name',

				// 3. Gallery Images (Media)
				'populate[images][fields][0]': 'url',
				'populate[images][fields][1]': 'formats',
			}
		})

		const galleries = (res?.data?.data ?? [])
			.map(formatGallery)
			.filter((item) => item.count > 0)
			.map((item) => ({
				id: item.id,
				slug: item.slug ?? null,
				title: item.title ?? null,
				tag: item.event_category?.name ?? null,
				date: item.date ?? null,
				images: item.images.map(formatImages),
			}))
			.sort((a, b) => new Date(b.date) - new Date(a.date))

		return { props: { galleries } }
	} catch (err) {
		console.error('Failed to fetch galleries: ', err?.message)
		return { props: { galleries: [] } }
	}
}

export default function Gallery({ galleries }) {
	return (
		<>
			<SubNav pageTitle='Gallery' />

			<YearFilter allLabel='All events' items={galleries}>
				{(shownGalleries) =>
					shownGalleries.map((item) => (
						<EventGallery
							key={item.id}
							slug={item.slug}
							title={item.title}
							tag={item.tag}
							date={item.date}
							images={item.images}
						/>
					))
				}
			</YearFilter>
		</>
	)
}
