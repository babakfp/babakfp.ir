import { getPosts } from "#/utilities/getPosts.js"

export const load = async () => ({
    posts: await getPosts(),
})
