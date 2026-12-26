import { formatDate } from '@/lib/utils'
import { GALLERY_PREVIEW_COUNT } from '@/lib/constants'

import Link from 'next/link'
import Tag from '@/components/common/Tag'
import PhotoGrid from './PhotoGrid'

import styles from './EventGallery.module.css'

export default function EventGallery({ slug, title, tag, date, images }) {
	return (
		<article className={styles['event']}>
			<div className={styles['meta']}>
				{tag && <Tag value={tag} />}
				<span className={styles['date']}>{formatDate(date) ?? '--'}</span>
			</div>
			<h2 className={styles['title']}>
				{slug ? <Link href={`/event/${slug}`}>{title ?? '--'}</Link> : title ?? '--'}
			</h2>
			<PhotoGrid images={images} title={title} previewCount={GALLERY_PREVIEW_COUNT} />
		</article>
	)
}
