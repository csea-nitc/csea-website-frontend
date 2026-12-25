// How many photos each event shows on the gallery page before "+y more"
export const GALLERY_PREVIEW_COUNT = 4

export function BACKEND_URL(){
    return process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:1337'
}