const pageNames: Record<string, string>[] = [
    {pageUrl: "/phigros", pageName: "Phigros", description: "Ranking score"},
]

function getPageName(pageUrl: string): string {
    for (let i = 0; i < pageNames.length; i++){
        if (pageNames[i].pageUrl === pageUrl){
            return pageNames[i].pageName
        }
    }
    if (pageUrl === "/") {
        return "Home";
    }
    if (pageUrl === "/about") {
        return "About";
    }
    return "";
}

function getPageList(): Record<string, string>[] {
    return pageNames;
}

export {getPageName, getPageList};