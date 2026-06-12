import { MENUITEMS } from "@/shared/layouts-components/sidebar/nav";

const UNIVERSAL_AUTH_ROUTES = ["/profile"];

const normalizePath = (path = "/") => {
    if (!path) return "/";
    const trimmed = path.replace(/\/+$/, "");
    return trimmed || "/";
};

const isPathAllowedByMenuItem = (currentPath, menuPath) => {
    const normalizedCurrentPath = normalizePath(currentPath);
    const normalizedMenuPath = normalizePath(menuPath);

    if (normalizedMenuPath === "/") {
        return normalizedCurrentPath === "/";
    }

    return (
        normalizedCurrentPath === normalizedMenuPath ||
        normalizedCurrentPath.startsWith(`${normalizedMenuPath}/`)
    );
};

export const canAccessRoute = (role, currentPath) => {
    if (!role) return false;

    const normalizedCurrentPath = normalizePath(currentPath);

    const isUniversalAuthRoute = UNIVERSAL_AUTH_ROUTES.some((route) =>
        isPathAllowedByMenuItem(normalizedCurrentPath, route)
    );

    if (isUniversalAuthRoute) return true;

    return MENUITEMS.some((item) => {
        if (!item?.path) return false;

        const hasRoleAccess =
            !item.allowedRoles || item.allowedRoles.includes(role);

        if (!hasRoleAccess) return false;

        return isPathAllowedByMenuItem(normalizedCurrentPath, item.path);
    });
};
