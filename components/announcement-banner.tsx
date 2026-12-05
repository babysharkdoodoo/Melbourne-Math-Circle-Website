import Link from "next/link";

export default function AnnouncementBanner() {
  return (
    <aside className="announcement-banner" aria-label="Announcement">
      <p>Want to volunteer? Get in touch with Faizan.</p>
      <Link href="/volunteers">How to help</Link>
    </aside>
  );
}
