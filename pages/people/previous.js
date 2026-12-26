import PeopleTab from '@/components/people/PeopleTab'
import { getMembers } from '@/lib/members'
import { groupByBatch, hasGraduated } from '@/lib/utils'

export async function getServerSideProps() {
	try {
		const members = (await getMembers()).filter(({ batch }) => hasGraduated(batch))

		return { props: { batches: groupByBatch(members) } }
	} catch (err) {
		console.error('Failed to fetch previous members: ', err?.message)
		return { props: { batches: [] } }
	}
}

export default function PreviousMembers({ batches }) {
	return <PeopleTab batches={batches} emptyText='No previous members available yet.' />
}
