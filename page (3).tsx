import type { Metadata } from "next";
import PhotoGrid from "@/components/PhotoGrid";
import { gallery } from "@/data/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Lake light, mountain skies and quiet mornings at Giants Cup Wilderness Reserve in the Southern Drakensberg.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1>Gallery</h1>
          <p>The lake, the mountains and the light that moves between them. Tap a photo to see it larger.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <PhotoGrid photos={gallery} />
        </div>
      </section>
    </>
  );
}
