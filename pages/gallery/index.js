import { useEffect, useState } from 'react'
import { firstX, formatGallery } from '@/lib/utils'
import Fuse from 'fuse.js'
import axios from 'axios'

import SubNav from '@/components/common/SubNav'
import Archive from '@/components/common/Archive'
import CardGrid, { LatestSection } from '@/components/common/CardGrid'
import GalleryVertical from '@/components/gallery/GalleryVertical'
import { BACKEND_URL, LATEST_COUNT } from '@/lib/constants'
// import { log } from 'console'

export async function getServerSideProps() {
	try {
		let res = await axios.get(`${BACKEND_URL()}/api/galleries` ,{
			params: {
				'pagination[pageSize]': 100,

				// 'populate[event][populate][cover]' : '*',
				// 'populate[event][populate][event_category]' : '*',
				// 'populate[images]': '*'

				// 1. Event: Fetch basic details (title, slug, date)
				'populate[event][fields][0]': 'title',
				'populate[event][fields][1]': 'slug',
				'populate[event][fields][2]': 'date',
				//'populate[event][fields][3]': 'date_override',

				// 2. Event -> Cover Image (Media)
				'populate[event][populate][cover][fields][0]': 'url',
				'populate[event][populate][cover][fields][1]': 'formats',
				'populate[event][populate][cover][fields][2]': 'alternativeText',

				// 3. Event -> Category (Relation)
				'populate[event][populate][event_category][fields][0]': 'name',

				// 4. Event -> Gallery (Media field used in utils.js)
				//'populate[event][populate][gallery][fields][0]': 'url',

				// 5. Gallery Images (Media)
				'populate[images][fields][0]': 'url',
				'populate[images][fields][1]': 'formats',
				'populate[images][fields][2]': 'alternativeText'
			}
		})
		// console.log(res?.data?.data[0].attributes)
		const galleries = res?.data?.data?.map(formatGallery);

		galleries?.sort((a, b) => {
			return a?.date < b?.date ? 1 : -1
		})

		// console.log('galleries');
		// console.log(galleries?.event);

		res = await axios.get(`${BACKEND_URL()}/api/event-categories`, 
			{ params: { 'populate': '*' } })

		const eventCategories = await res?.data?.data?.map((item) => {
			return { id: item?.id, name: item?.name }
		})

		const latestGalleries = firstX(galleries, LATEST_COUNT);
		const archiveGallery = galleries;

		return {
			props:{
				galleries : galleries ?? [],
				eventCategories : eventCategories ?? [],
				latestGalleries : latestGalleries ?? [],
				archiveGallery: archiveGallery ?? []
			}
		}

	} catch {
		return {
			props: {
				galleries : [],
				eventCategories : [],
				latestGalleries : [],
				archiveGallery : []
			}
		}
	}
}


export default function Gallery({ galleries, eventCategories, latestGalleries, archiveGallery }) {
	const [selectedCategories, setSelectedCategories] = useState([])
	const [searchQuery, setSearchQuery] = useState('')
	const [shownArchiveGallery, setShownArchiveGallery] = useState([])


	useEffect(() => {
        // Safe check to ensure we have data
        if (!archiveGallery) return;

		const categoryFiltered = archiveGallery.filter((item) => {
			if (!selectedCategories || selectedCategories.length === 0) return true
			return selectedCategories.includes(item?.event_category?.id)
		})

		if (!searchQuery) {
			setShownArchiveGallery(categoryFiltered)
			return
		}

		const fuse = new Fuse(categoryFiltered, { includeScore: true, keys: ['title'] })
		const result = fuse.search(searchQuery).map((item) => item.item)

		setShownArchiveGallery(result)
        
        // FIX: Removed 'shownArchiveGallery', added 'archiveGallery'
	}, [archiveGallery, selectedCategories, searchQuery])

	return (
		<>
			<SubNav
				pageTitle='Gallery'
				links={[
					{ name: 'Featured', href: '/gallery#featuredGallery' },
					{ name: 'Archive', href: '/gallery#archive' },
				]}
			/>

			<LatestSection id='featuredGallery'>
				{latestGalleries?.map((item) => (
					<GalleryVertical
						key={item?.id}
						slug={item?.slug}
						imageUrl={item?.cover_img}
						tag={item?.event_category?.name || ''}
						date={item?.date}
						title={item?.title}
						count={item?.count}
					/>
				))}
			</LatestSection>

			<Archive
				categories={eventCategories}
				onSelectedCategoriesChange={setSelectedCategories}
				onSearchQueryChange={setSearchQuery}
			>
				<CardGrid>
					{shownArchiveGallery?.map((item) => (
						<GalleryVertical
							key={item?.id}
							slug={item?.slug}
							imageUrl={item?.cover_img}
							tag={item?.event_category?.name || ''}
							date={item?.date}
							title={item?.title}
							count={item?.count}
						/>
					))}
				</CardGrid>
			</Archive>
		</>
	)
}
