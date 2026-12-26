import SubNav from '@/components/common/SubNav'
import BatchSection from './BatchSection'

const TABS = [
	{ name: 'Members', href: '/people' },
	{ name: 'Previous members', href: '/people/previous' },
]

export default function PeopleTab({ batches, emptyText }) {
	return (
		<>
			<SubNav pageTitle='People' links={TABS} />

			{batches.length === 0 && (
				<p className='w-full px-6 py-16 text-center text-sm font-ibmplexmono text-[var(--primary-light)]'>
					{emptyText}
				</p>
			)}

			{batches.map(({ batch, members }) => (
				<BatchSection key={batch} batch={batch} members={members} />
			))}
		</>
	)
}
