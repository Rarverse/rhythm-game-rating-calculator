const pageNames: Record<string, string> = {
    "/": "Home",

}

function getPageName(pageName: string): string {
    for (let i of Object.keys(pageNames)) {
        if (i === pageName) {
            return pageNames[i];
        }
    }
    return "";
}

export default getPageName