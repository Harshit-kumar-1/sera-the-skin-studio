import type { Metadata } from "next";
import { ProfileAccess } from "@/components/profile-access";

export const metadata: Metadata = {
  title: "Profile",
  description: "Preview the profile experience in the Séra website concept.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProfilePage() {
  return (
    <main className="profile-page">
      <div className="profile-page-shell">
        <header className="profile-page-heading">
          <p className="eyebrow">YOUR SÉRA ACCOUNT</p>
          <h1>
            A little more <em>personal.</em>
          </h1>
          <p>
            Sign in or create an account to keep your details close for future
            visits.
          </p>
        </header>

        <div className="profile-page-layout">
          <section
            aria-labelledby="profile-details-title"
            className="profile-summary"
          >
            <p className="eyebrow">YOUR PROFILE</p>
            <h2 id="profile-details-title">Your details, all in one place.</h2>
            <p className="profile-summary-copy">
              Once account services are connected, your profile will make it
              easier to prepare for a visit.
            </p>
            <dl className="profile-details-list">
              {["Username", "Email", "Phone", "Gender"].map((label) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>Available after signup</dd>
                </div>
              ))}
            </dl>
          </section>

          <ProfileAccess />
        </div>
      </div>
    </main>
  );
}
