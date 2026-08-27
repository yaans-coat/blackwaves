const INTERNAL_PATHS = new Set([
    "/",
    "/m",
    "/games",
    "/settings"
]);

export function normalizePath(value) {
    if (!value) {
        return "/";
    }

    let result = String(value)
        .split("?")[0]
        .split("#")[0];

    if (!result) {
        return "/";
    }

    if (!result.startsWith("/")) {
        result = `/${result}`;
    }

    if (
        result.length > 1 &&
        result.endsWith("/")
    ) {
        result = result.slice(0, -1);
    }

    return result;
}

export function isInternalPath(value) {
    const path = normalizePath(value);

    return (
        INTERNAL_PATHS.has(path) ||
        path.startsWith("/games/")
    );
}
