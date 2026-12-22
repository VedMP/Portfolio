import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  /**
   * Include MDX files alongside TypeScript/JavaScript pages and modules
   */
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  /**
   * React Compiler for automatic optimizations
   */
  reactCompiler: true,

  /**
   * Static Export Configuration for Cloudflare Pages
   */
  output: "export",

  /**
   * Trailing Slash - Required for Cloudflare Pages
   * Ensures proper routing for static sites and exported MDX routes
   */
  trailingSlash: true,

  /**
   * Compress responses with gzip/brotli
   */
  compress: true,

  /**
   * Remove X-Powered-By header for security + minor response size reduction
   */
  poweredByHeader: false,

  /**
   * Image Optimization
   * Must be disabled for static export unless using a loader
   */
  images: {
    unoptimized: true,
  },

  /**
   * Allowed Dev Origins - Required for future Next.js versions
   * Allows cross-origin requests from local network during development
   */
  allowedDevOrigins: ["192.168.118.1"],
};

/**
 * Use string plugin identifiers so Next.js 16 Turbopack can serialize
 * remark plugins across the Rust loader boundary cleanly.
 */
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
