import SubNav from '@/components/common/SubNav'
import BatchSection from '@/components/people/BatchSection'
import axios from 'axios'
import { BACKEND_URL } from '@/lib/constants'
import { groupByBatch } from '@/lib/utils'
import { placeholderMembers } from '@/lib/placeholderMembers'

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

export async function getServerSideProps() {
	try {
		const members = (await fetchAllMembers()).map((item) => {
			const imagePath = item?.image?.formats?.small?.url ?? item?.image?.url

			return {
				id: item?.id,
				name: item?.name,
				batch: item?.batch,
				position: item?.position,
				image: imagePath ? BACKEND_URL() + imagePath : null,
			}
		})

		return { props: { batches: groupByBatch(members.length ? members : placeholderMembers) } }
	} catch (err) {
		// 404: the backend doesn't have the member collection yet
		if (err?.response?.status === 404) {
			return { props: { batches: groupByBatch(placeholderMembers) } }
		}

		console.error('Failed to fetch members: ', err?.message)
		return { props: { batches: [] } }
	}
}

export default function People({ batches }) {
	return (
		<>
			<SubNav
				pageTitle='People'
				links={batches.map(({ batch }) => ({ name: batch, href: `/people#${batch}` }))}
			/>

			{batches.length === 0 && (
				<p className='w-full px-6 py-16 text-center text-sm font-ibmplexmono text-[var(--primary-light)]'>
					No members available yet.
				</p>
			)}

			{batches.map(({ batch, members }) => (
				<BatchSection key={batch} batch={batch} members={members} />
			))}
		</>
	)
}
