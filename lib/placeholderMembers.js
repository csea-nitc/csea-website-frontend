// TEMPORARY: shown on /people only while the backend has no members.
// Delete this file and its use in pages/people/index.js once real members are added.
const POSITIONS = [
	'President',
	'Vice President',
	'Secretary',
	'Treasurer',
	'Tech Lead',
	'Design Lead',
	'Executive Member',
	'Executive Member',
]

export const placeholderMembers = ['B24', 'B23', 'B22'].flatMap((batch) =>
	POSITIONS.map((position, index) => ({
		id: `${batch}-${index + 1}`,
		name: `Member ${index + 1}`,
		batch,
		position,
		image: null,
	}))
)
