import { ClerkProvider } from "@clerk/nextjs";
import { CloudProvider } from "@/cloud/useCloud";
import "@livekit/components-styles/components/participant";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useEffect } from "react";

export default function App({ Component, pageProps }: AppProps) {
  // Suppress Clerk's "Cancel rendering route" error during logout redirects
  useEffect(() => {
    const originalError = console.error;
    console.error = (...args) => {
      if (
        typeof args[0] === 'string' &&
        args[0].includes('Cancel rendering route')
      ) {
        // Suppress this specific error from Clerk redirects
        return;
      }
      originalError.apply(console, args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return (
    <ClerkProvider>
      <CloudProvider>
        <Component {...pageProps} />
      </CloudProvider>
    </ClerkProvider>
  );
}
