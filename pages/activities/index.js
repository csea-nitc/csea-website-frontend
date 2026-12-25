import { useEffect, useState } from 'react'
import { firstX, formatEvent } from '@/lib/utils'
import Fuse from 'fuse.js'
import axios from 'axios'

import SubNav from '@/components/common/SubNav'
import CardGrid, { LatestSection } from '@/components/common/CardGrid'
import Archive from '@/components/common/Archive'
import ActivitiesVertical from '@/components/activities/ActivitiesVertical'
import { BACKEND_URL, LATEST_COUNT } from '@/lib/constants'

export async function getServerSideProps() {
	try {
		let res = await axios.get(`${BACKEND_URL()}/api/event-categories?populate=*`)

		const eventCategories = await res?.data?.data?.map((item) => {
			return { id: item?.id, name: item?.name }
		})

		res = await axios.get(`${BACKEND_URL()}/api/events?populate=*&sort=date:desc&pagination[pageSize]=100`)

		const events = res?.data?.data?.map(formatEvent)
		events?.sort((a, b) => {
			return new Date(b?.date) - new Date(a?.date); // Sort by descending order of date
		});

		const latestEvents = firstX(events, LATEST_COUNT);
		console.debug("Event Categories: ", eventCategories);
		console.debug("Latest Events: ", latestEvents);
		console.debug("All Events: ", events);


		return {
			props: {
				eventCategories: eventCategories ?? [],
				latestEvents: latestEvents ?? [],
				events: events ?? [],
			}
		}

	} catch (err) {
		console.log("Error: ", err)
		return {
			props: {
				latestEvents: [],
				eventCategories: [],
				events: [],
			},
		}
	}
}


export default function Activities({ latestEvents, eventCategories, events }) {
	const [selectedCategories, setSelectedCategories] = useState([])
	const [searchQuery, setSearchQuery] = useState('')
	const [shownArchiveEvents, setShownArchiveEvents] = useState([])


	useEffect(() => {
		const categoryFiltered = events?.filter((item) => {
			if (selectedCategories?.length == 0) return true
			return selectedCategories?.includes(item?.event_category?.id ?? null)
		})

		if (!searchQuery) {
			// console.log("categoryFiltered: ", categoryFiltered)
			setShownArchiveEvents(categoryFiltered)
			return
		}

		const fuse = new Fuse(categoryFiltered, { includeScore: true, keys: ['title'] })
		const result = fuse.search(searchQuery).map((item) => item.item)

		setShownArchiveEvents(result)
	}, [selectedCategories, searchQuery])

	useEffect(() => {
		const initialEvents = events || []
		setShownArchiveEvents(initialEvents)
	}, [events])


	return (
		<>
			<SubNav
				pageTitle='Activities'
				links={[
					// { name: 'Events', href: '/activities#events' },
					{ name: 'Interview Diaries', href: 'https://sites.google.com/nitc.ac.in/interviewdiaries/home' },
				]}
			/>

			<LatestSection id='events'>
				{latestEvents?.map((item) => (
					<ActivitiesVertical
						key={item?.id}
						slug={item?.slug}
						imageUrl={item?.cover_img}
						tag={item?.event_category?.name || ''}
						date={item?.date}
						title={item?.title}
					/>
				))}
			</LatestSection>

			<Archive
				categories={eventCategories}
				onSelectedCategoriesChange={setSelectedCategories}
				onSearchQueryChange={setSearchQuery}
			>
				<CardGrid>
					{shownArchiveEvents?.map((item) => (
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
			</Archive>
		</>
	)
}
