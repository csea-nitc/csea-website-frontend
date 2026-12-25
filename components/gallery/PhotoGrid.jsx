import { useEffect, useState } from 'react'

import styles from './PhotoGrid.module.css'

// With `previewCount`, only that many tiles show and the last one becomes a "+y more" tile that expands the grid.
export default function PhotoGrid({ images, title, previewCount }) {
	const [expanded, setExpanded] = useState(false)
	const [openUrl, setOpenUrl] = useState(null)

	useEffect(() => {
		if (!openUrl) return

		const onKeyDown = (e) => e.key === 'Escape' && setOpenUrl(null)
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [openUrl])

	const canExpand = previewCount != null && images.length > previewCount
	const collapsed = canExpand && !expanded
	const shownImages = collapsed ? images.slice(0, previewCount) : images
	const hiddenCount = images.length - previewCount + 1

	return (
		<>
			<div
				className={styles['grid']}
				style={previewCount ? { '--columns': `repeat(${previewCount}, minmax(0, 1fr))` } : undefined}
			>
				{shownImages.map((image, index) => {
					const isMoreTile = collapsed && index === previewCount - 1

					return (
						<button
							key={image.id}
							type='button'
							className={styles['tile']}
							aria-label={isMoreTile ? `Show ${hiddenCount} more photos of ${title}` : `Open photo ${index + 1} of ${title}`}
							onClick={() => (isMoreTile ? setExpanded(true) : setOpenUrl(image.url))}
						>
							<img src={image.thumbnail} alt='' loading='lazy' />
							{isMoreTile && <span className={styles['more']}>+{hiddenCount} more</span>}
						</button>
					)
				})}
			</div>

			{canExpand && expanded && (
				<button type='button' className={styles['show-less']} onClick={() => setExpanded(false)}>
					Show less
				</button>
			)}

			{openUrl && (
				<div className={styles['modal']} role='dialog' aria-modal='true' aria-label={title} onClick={() => setOpenUrl(null)}>
					<img src={openUrl} alt={title ?? ''} onClick={(e) => e.stopPropagation()} />
					<button type='button' className={styles['close']} aria-label='Close' autoFocus>
						X
					</button>
				</div>
			)}
		</>
	)
}
