import PeopleTab from '@/components/people/PeopleTab'
import { getMembers } from '@/lib/members'
import { groupByBatch, hasGraduated } from '@/lib/utils'

export async function getServerSideProps() {
	try {
		const members = (await getMembers()).filter(({ batch }) => !hasGraduated(batch))

		// Oldest batch first, so the office bearers are at the top
		return { props: { batches: groupByBatch(members, { oldestFirst: true }) } }
	} catch (err) {
		console.error('Failed to fetch members: ', err?.message)
		return { props: { batches: [] } }
	}
}

export default function Members({ batches }) {
	return <PeopleTab batches={batches} emptyText='No members available yet.' />
}
