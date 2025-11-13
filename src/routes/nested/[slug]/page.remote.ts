import { getRequestEvent, query } from "$app/server";

export const x = query(async () => {
    const { params } = getRequestEvent();
    console.log("Remote function", params.slug);
    return params.slug;
})