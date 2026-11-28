
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";

import { isAuthenticated } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";
import { favouritesAtom } from "@/store";

const PUBLIC_PATHS = ["/login", "/register", "/about"];

export default function RouteGuard({ children }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);
    const [, setFavouritesList] = useAtom(favouritesAtom);

    useEffect(() => {
        let isMounted = true;

        async function checkAccess() {
            setAuthorized(false);

            if (PUBLIC_PATHS.includes(router.pathname)) {
                setAuthorized(true);
                return;
            }

            if (!isAuthenticated()) {
                router.replace("/login");
                return;
            }

            try {
                const favourites = await getFavourites();

                if (isMounted) {
                    setFavouritesList(favourites);
                    setAuthorized(true);
                }
            } catch (err) {
                if (isMounted) {
                    setFavouritesList([]);
                    setAuthorized(true);
                }
            }
        }

        checkAccess();

        return () => {
            isMounted = false;
        };
    }, [router.pathname, setFavouritesList]);

    return authorized ? children : null;
}
