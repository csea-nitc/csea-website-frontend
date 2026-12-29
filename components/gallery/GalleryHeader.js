import { formatDate } from '@/lib/utils'

import Tag from '@/components/common/Tag'

import styles from './GalleryHeader.module.css'

export default function GalleryHeader({ id, slug, imageUrl, tag, date, title, description, gallery_category }) {
	return (
		<div className={styles['gallery-post-header']}>
			<div className={styles['top']}>
				
				<div className={styles['header-container'] }>
					<div className={styles['card']}>
						<div className={styles['image-wrapper']}>
							<div className={styles['image']} style={{ backgroundImage: `url(${imageUrl})` }}></div>
						</div>
						<div className={styles['tag-date-wrapper']}>
							<Tag value={tag} />
							<span className={styles['date']}>{formatDate(date) ?? '--'}</span>
						</div>
						<h4 className={styles['title']}>{title ?? '--'}</h4>
						<p className={`font-ibmplexmono ${styles['number']}`}>{description ?? '--'} Images</p>
					</div>
				</div>
			</div>
			
		</div>
	)
}
