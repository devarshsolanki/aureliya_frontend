import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import "@fontsource-variable/karla";
import "@fontsource-variable/playfair-display";
import "material-symbols/outlined.css";
import "../style.css";

export default function App({ Component, pageProps }) {
  const router = useRouter(),
    [navigating, setNavigating] = useState(false);
  useEffect(() => {
    const start = () => setNavigating(true),
      finish = () => setNavigating(false),
      prefetched = new Set<string>();
    function internalLink(target: EventTarget | null) {
      if (!(target instanceof Element)) return null;
      const link = target.closest("a");
      if (
        !link ||
        link.target ||
        link.hasAttribute("download") ||
        link.relList.contains("external")
      )
        return null;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname.startsWith("/api/")
      )
        return null;
      return { link, url, destination: url.pathname + url.search + url.hash };
    }
    function navigate(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const target = internalLink(event.target);
      if (!target) return;
      event.preventDefault();
      if (target.url.href === window.location.href) {
        if (target.url.hash)
          document.getElementById(target.url.hash.slice(1))?.scrollIntoView();
        else window.scrollTo(0, 0);
        return;
      }
      void router.push(target.destination).catch((error) => {
        console.error("Client-side navigation failed", error);
        window.location.assign(target.url.href);
      });
    }
    function prefetch(event: PointerEvent) {
      const target = internalLink(event.target);
      if (!target || prefetched.has(target.destination)) return;
      prefetched.add(target.destination);
      void router.prefetch(target.destination).catch((error) => {
        console.error("Route prefetch failed", error);
      });
      if (
        target.url.pathname === "/shop" ||
        target.url.pathname.startsWith("/products/")
      )
        void (
          target.url.pathname === "/shop"
            ? import("../screens/customer/ShopPage")
            : import("../screens/customer/ProductPage")
        ).catch((error) => console.error("Catalog prefetch failed", error));
      else if (["/cart", "/checkout"].includes(target.url.pathname))
        void import("../screens/customer/CheckoutPage").catch((error) =>
          console.error("Checkout prefetch failed", error),
        );
      else if (
        /^\/(account|login|orders|order-success)(\/|$)/.test(
          target.url.pathname,
        )
      )
        void import("../screens/customer/AccountPage").catch((error) =>
          console.error("Account prefetch failed", error),
        );
      else if (
        target.url.pathname === "/admin" ||
        target.url.pathname.startsWith("/admin/")
      )
        void import("../layouts/AdminLayout").catch((error) =>
          console.error("Admin prefetch failed", error),
        );
    }
    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", finish);
    router.events.on("routeChangeError", finish);
    document.addEventListener("click", navigate, true);
    document.addEventListener("pointerover", prefetch, { passive: true });
    return () => {
      router.events.off("routeChangeStart", start);
      router.events.off("routeChangeComplete", finish);
      router.events.off("routeChangeError", finish);
      document.removeEventListener("click", navigate, true);
      document.removeEventListener("pointerover", prefetch);
    };
  }, [router]);
  return (
    <>
      <Head>
        <title>AURELIYA Botanics • Ayurvedic Care</title>
        <meta name="referrer" content="no-referrer" />
      </Head>
      {navigating && (
        <div className="navigation-indicator" role="status" aria-live="polite">
          <LoadingSpinner />
          <span className="sr-only">Loading page</span>
        </div>
      )}
      <Component {...pageProps} />
    </>
  );
}
