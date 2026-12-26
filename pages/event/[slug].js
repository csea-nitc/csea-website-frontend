import { formatEvent, formatImages } from '@/lib/utils'
import axios from 'axios'

import RichText from '@/components/common/RichText'

import styles from './event.module.css'
import EventHeader from '@/components/event/EventHeader'
import PhotoGrid from '@/components/gallery/PhotoGrid'
import SectionTitle from '@/components/common/SectionTitle'
import { BACKEND_URL } from '@/lib/constants'

export default function Event({ event, images }) {
	return (
		<div className={styles['event-post']}>
			<div className='absolute top-2 left-2'>
				<SectionTitle title={'Event'} />
			</div>
			

			<EventHeader
				id={event?.id}
				slug={event?.slug}
				imageUrl={event?.cover_img}
				description={event?.description}
				event_category={event?.event_category}
				tag={event?.event_category?.name}
				date={event?.date}
				title={event?.title}
				body={event?.body}
			/>
			
			<div className={styles['rich-text-wrapper']}>
				<RichText content={event?.body} />
				{images?.length > 0 && <PhotoGrid images={images} title={event?.title} />}
			</div>
		</div>
	)
}

export async function getServerSideProps(context) {
	try {
		const slug = context.params?.slug
		const res = await axios.get(
			`${BACKEND_URL()}/api/events/?filters[slug][$eq]=${slug}&populate[cover]=true&populate[event_category]=true&populate[gallery][populate][images]=true`
		)

		const events = res?.data?.data?.map(formatEvent)
		const event = events.length === 0 ? null : events[0]
		const images = event?.gallery?.images?.map(formatImages)

		return { 
			props: { 
				event: event ?? null ,
				images: images ?? []
			}, 
			notFound: !event 
		}
	} catch (err) {
		console.error(err)
		return { 
			props: {
				event: null ,
				images: []
			} 
		}
	}
}
