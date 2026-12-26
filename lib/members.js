import axios from 'axios'
import { BACKEND_URL } from '@/lib/constants'

async function fetchAllMembers() {
	const members = []
	let page = 1
	let pageCount = 1

	do {
		const res = await axios.get(`${BACKEND_URL()}/api/members`, {
			params: {
				'populate': 'image',
				'sort[0]': 'order:asc',
				'sort[1]': 'name:asc',
				'pagination[page]': page,
				'pagination[pageSize]': 100,
			}
		})
		members.push(...(res?.data?.data ?? []))
		pageCount = res?.data?.meta?.pagination?.pageCount ?? 1
		page++
	} while (page <= pageCount)

	return members
}

export async function getMembers() {
	return (await fetchAllMembers()).map((item) => {
		const imagePath = item?.image?.formats?.small?.url ?? item?.image?.url

		return {
			id: item?.id,
			name: item?.name,
			batch: item?.batch,
			position: item?.position ?? null,
			image: imagePath ? BACKEND_URL() + imagePath : null,
		}
	})
}
