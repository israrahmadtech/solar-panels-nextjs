import type { NextConfig } from "next";

/**
 * Descriptive image URLs.
 *
 * The client photos in public/ keep numeric filenames (one.jpeg, 23.jpeg,
 * …) because binary file renames cannot be pushed through the GitHub
 * connector used for this repo. The site references descriptive paths
 * (/images/ground-mounted-solar-hero.jpeg, …) and these rewrites serve
 * the matching numeric file. If the physical files are ever renamed to
 * the descriptive names, delete this block and update lib/constants.ts.
 */
const imageRewrites = [
        { source: "/images/hillside-solar-team.jpeg", destination: "/one.jpeg" },
        { source: "/images/inverter-battery-install.jpeg", destination: "/two.jpeg" },
        { source: "/images/rooftop-installation-work.jpeg", destination: "/three.jpeg" },
        { source: "/images/knox-inverter-service.jpeg", destination: "/four.jpeg" },
        { source: "/images/shop-owner-desk.jpeg", destination: "/five.jpeg" },
        { source: "/images/rooftop-solar-array.jpeg", destination: "/six.jpeg" },
        { source: "/images/rooftop-panels-workers.jpeg", destination: "/seven.jpeg" },
        { source: "/images/solar-panel-warehouse.jpeg", destination: "/eight.jpeg" },
        { source: "/images/commercial-inverters-owner.jpeg", destination: "/nine.jpeg" },
        { source: "/images/rooftop-array-blue-sky.jpeg", destination: "/ten.jpeg" },
        { source: "/images/phone-screenshot-dusk.jpeg", destination: "/eleven.jpeg" },
        { source: "/images/solar-panels-closeup.jpeg", destination: "/twelve.jpeg" },
        { source: "/images/ground-mounted-solar-hero.jpeg", destination: "/thirteen.jpeg" },
        { source: "/images/distant-field-array.jpeg", destination: "/fourteen.jpeg" },
        { source: "/images/inverter-installation-smile.jpeg", destination: "/fifteen.jpeg" },
        { source: "/images/rooftop-panel-wiring.jpeg", destination: "/sixteen.jpeg" },
        { source: "/images/shop-office.jpeg", destination: "/seventeen.jpeg" },
        { source: "/images/ground-mount-structure.jpeg", destination: "/eighteen.jpeg" },
        { source: "/images/inverter-setup.jpeg", destination: "/nineteen.jpeg" },
        { source: "/images/ground-mount-installation.jpeg", destination: "/20.jpeg" },
        { source: "/images/field-installation-duplicate.jpeg", destination: "/21.jpeg" },
        { source: "/images/hillside-solar-home.jpeg", destination: "/22.jpeg" },
        { source: "/images/commercial-field-installation.jpeg", destination: "/23.jpeg" },
        { source: "/images/hillside-solar-installation.jpeg", destination: "/24.jpeg" },
        { source: "/images/rocky-hillside-panels.jpeg", destination: "/25.jpeg" },
        { source: "/images/hillside-array-underside.jpeg", destination: "/26.jpeg" },
        { source: "/images/finished-rooftop-array.jpeg", destination: "/27.jpeg" },
        { source: "/images/steel-mounting-frame.jpeg", destination: "/28.jpeg" },
        { source: "/images/knox-inverter-battery-pair.jpeg", destination: "/29.jpeg" },
        { source: "/images/shop-desk-closeup.jpeg", destination: "/30.jpeg" },
        { source: "/images/rooftop-array-brick-wall.jpeg", destination: "/31.jpeg" },
        { source: "/images/inverter-showroom-wall.jpeg", destination: "/32.jpeg" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return {
      beforeFiles: imageRewrites,
    };
  },
};

export default nextConfig;
