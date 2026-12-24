const pageNames: Record<string, string> = {
    "/phigros": "Phigros",
}

function getPageName(pageName: string): string {
    for (let i of Object.keys(pageNames)) {
        if (i === pageName) {
            return pageNames[i];
        }
    }
    if (pageName === "/") {
        return "Home";
    }
    if (pageName === "/about") {
        return "About";
    }
    return "";
}

function getPageList(): Record<string, string> {
    return pageNames;
}

export {getPageName, getPageList};