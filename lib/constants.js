// How many events/galleries the "Latest" section shows
export const LATEST_COUNT = 8

export function BACKEND_URL(){
    return process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:1337'
}