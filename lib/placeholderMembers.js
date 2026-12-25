// TEMPORARY: shown on /people only while the backend has no members.
// Delete this file, public/images/placeholder-members and the use in
// pages/people/index.js once real members are added.
// Photos are free-licence stock portraits from Unsplash and Pexels, not CSEA members.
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

export const placeholderMembers = ['B24', 'B23', 'B22'].flatMap((batch, batchIndex) =>
	POSITIONS.map((position, index) => ({
		id: `${batch}-${index + 1}`,
		name: `Member ${index + 1}`,
		batch,
		position,
		image: `/images/placeholder-members/${batchIndex * POSITIONS.length + index + 1}.jpg`,
	}))
)
