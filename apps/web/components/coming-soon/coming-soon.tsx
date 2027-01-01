import Image from "next/image";
import Link from "next/link";
import { EnvelopeShell } from "../EnvelopeShell";
import { Navbar } from "../Navbar";
import styles from "./coming-soon.module.css";

export interface ComingSoonAction {
  label: string;
  href: string;
}

export interface ComingSoonProps {
  /** Optional name of the page or section being held (e.g., "Merch", "Sponsors", "Schedule"). */
  title?: string;
  /** Optional Devanagari eyebrow label. */
  hindiLabel?: string;
  /** Small uppercase kicker alongside the Hindi label. */
  eyebrow?: string;
  /** Main display heading. */
  headline?: string;
  /** Supporting message shown beneath the heading. */
  description?: string;
  /** Status pill label near the top of the card. */
  badge?: string;
  /** Optional release window or note (e.g., "Launching January 2027"). */
  releaseNote?: string;
  /** Primary button (set to null to hide). */
  primaryAction?: ComingSoonAction | null;
  /** Secondary button (set to null to hide). */
  secondaryAction?: ComingSoonAction | null;
  /** Wrap with the site Navbar and EnvelopeShell (defaults to true so it drops straight into any page.tsx). */
  withShell?: boolean;
}

const DEFAULT_PRIMARY: ComingSoonAction = { label: "Back to Home", href: "/" };
const DEFAULT_SECONDARY: ComingSoonAction = { label: "Explore Events", href: "/events" };

export function ComingSoon({
  title,
  hindiLabel = "जल्द आ रहा है",
  eyebrow = "NITRUTSAV ’27",
  headline = "Coming Soon",
  description,
  badge = "Revealing Soon",
  releaseNote,
  primaryAction = DEFAULT_PRIMARY,
  secondaryAction = DEFAULT_SECONDARY,
  withShell = true,
}: ComingSoonProps) {
  const bodyCopy =
    description ??
    (title
      ? `We’re putting the finishing touches on ${title} for NITRUTSAV 2027. Check back soon for the full reveal.`
      : "Something grand is taking shape for NITRUTSAV 2027. Check back soon for the full reveal.");

  const headingId = "coming-soon-heading";

  const content = (
    <main className={styles.page} aria-labelledby={headingId}>
      <div className={styles.decor} aria-hidden="true">
        <Image
          src="/assets/footer/mandala-watermark.png"
          alt=""
          width={2000}
          height={940}
          sizes="(max-width: 900px) 94vw, 56rem"
          draggable={false}
          className={styles.mandala}
        />
        <Image
          src="/assets/footer/corner-left.png"
          alt=""
          width={1430}
          height={984}
          sizes="(max-width: 639px) 36vw, 22vw"
          draggable={false}
          className={styles.cornerLeft}
        />
        <Image
          src="/assets/footer/corner-right.png"
          alt=""
          width={1107}
          height={918}
          sizes="(max-width: 639px) 26vw, 16vw"
          draggable={false}
          className={styles.cornerRight}
        />
      </div>

      <section className={styles.cardWrap}>
        <div className={styles.card}>
          <div className={styles.innerFrame} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondTL}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondTR}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondBL}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondBR}`} aria-hidden="true" />

          <Image
            src="/assets/footer/nu-branding-v2.svg"
            alt="NITRUTSAV 2027"
            width={2006}
            height={642}
            priority
            sizes="(max-width: 639px) 45vw, 14rem"
            className={styles.logo}
          />

          {badge && (
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {badge}
            </span>
          )}

          <p className={styles.eyebrow}>
            {hindiLabel && (
              <>
                <span lang="hi" className={styles.hindi}>
                  {hindiLabel}
                </span>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span>{eyebrow}</span>
          </p>

          <h1 id={headingId} className={styles.heading}>
            {headline}
          </h1>

          {title && <p className={styles.sectionTag}>{title}</p>}

          <p className={styles.description}>{bodyCopy}</p>

          {releaseNote && <p className={styles.releaseNote}>{releaseNote}</p>}

          {(primaryAction || secondaryAction) && (
            <div className={styles.actions}>
              {primaryAction && (
                <Link href={primaryAction.href} className={styles.primaryBtn}>
                  {primaryAction.label}
                </Link>
              )}
              {secondaryAction && (
                <Link href={secondaryAction.href} className={styles.secondaryBtn}>
                  {secondaryAction.label}
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>
          )}

          <Image
            src="/assets/footer/lotus-divider.png"
            alt=""
            width={1999}
            height={617}
            sizes="(max-width: 639px) 45vw, 13.5rem"
            draggable={false}
            className={styles.lotus}
          />
        </div>
      </section>
    </main>
  );

  if (!withShell) return content;

  return (
    <>
      <Navbar />
      <EnvelopeShell>{content}</EnvelopeShell>
    </>
  );
}
