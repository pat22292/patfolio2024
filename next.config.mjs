import { withPayload } from "@payloadcms/next/withPayload";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // domains: ['res.cloudinary.com'],
        remotePatterns: [
            { protocol: "https", hostname: "res.cloudinary.com" },
            { protocol: "https", hostname: "github.com" },
            // Payload media uploaded through the Vercel Blob adapter.
            { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
        ],
        // Next 16 only allows quality 75 by default; the app uses quality={100}.
        qualities: [75, 100],

    //   loader: 'custom',
    //   loaderFile: './app/image.ts',
    },
};

// withPayload must wrap the config object, and flowbite-react wraps the result
// because it resolves config through an async (phase) => config function.
export default withFlowbiteReact(withPayload(nextConfig));
