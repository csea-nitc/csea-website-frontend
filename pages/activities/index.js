import { formatEvent } from '@/lib/utils'
import axios from 'axios'

import SubNav from '@/components/common/SubNav'
import CardGrid from '@/components/common/CardGrid'
import YearFilter from '@/components/common/YearFilter'
import ActivitiesVertical from '@/components/activities/ActivitiesVertical'
import { BACKEND_URL } from '@/lib/constants'

export async function getServerSideProps() {
	try {
		const res = await axios.get(`${BACKEND_URL()}/api/events?populate=*&sort=date:desc&pagination[pageSize]=100`)

		const events = res?.data?.data?.map(formatEvent)
		events?.sort((a, b) => {
			return new Date(b?.date) - new Date(a?.date); // Sort by descending order of date
		});

		return { props: { events: events ?? [] } }
	} catch (err) {
		console.error('Failed to fetch events: ', err?.message)
		return { props: { events: [] } }
	}
}

export default function Activities({ events }) {
	return (
		<>
			<SubNav
				pageTitle='Activities'
				links={[
					{ name: 'Interview Diaries', href: 'https://sites.google.com/nitc.ac.in/interviewdiaries/home' },
				]}
			/>

			<YearFilter allLabel='All activities' items={events}>
				{(shownEvents) => (
					<CardGrid>
						{shownEvents.map((item) => (
							<ActivitiesVertical
								key={item?.id}
								slug={item?.slug}
								imageUrl={item?.cover_img}
								tag={item?.event_category?.name || ''}
								date={item?.date}
								title={item?.title}
							/>
						))}
					</CardGrid>
				)}
			</YearFilter>
		</>
	)
}
