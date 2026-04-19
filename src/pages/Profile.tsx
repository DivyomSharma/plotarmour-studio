import { motion } from 'framer-motion';
import { ArrowLeft, BriefcaseBusiness, Download, ExternalLink, Linkedin, Share2, Sparkles, UserCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

interface StudioIP {
  name: string;
  tagline: string;
  image: string;
}

interface MemberProfile {
  slug: string;
  name: string;
  title: string;
  entity: string;
  bio: string;
  linkedin: string;
  roleType: 'leader' | 'intern';
  joined: string;
  location: string;
  avatarInitial: string;
  ips: StudioIP[];
}

const PROFILES: Record<string, MemberProfile> = {
  'divyom-sharma': {
    slug: 'divyom-sharma',
    name: 'Divyom Sharma',
    title: 'Founder & Managing Director',
    entity: 'PlotArmour Studio',
    bio: 'Building AI, gaming, and digital brand ecosystems with a strong focus on authentic storytelling, execution depth, and long-term product impact.',
    linkedin: 'https://www.linkedin.com/in/divyomsharma/',
    roleType: 'leader',
    joined: 'January 2021',
    location: 'India',
    avatarInitial: 'DS',
    ips: [
      {
        name: 'CandorAI',
        tagline: 'An AI-driven social media platform designed to foster authentic expression and meaningful digital interactions.',
        image: '/candorai-themed-card.svg',
      },
      {
        name: 'CourtwiseAI',
        tagline: 'An intelligent legal study assistant that simplifies case analysis and enhances comprehension through AI-powered insights.',
        image: '/courtwiseai-themed-card.svg',
      },
      {
        name: 'ShadowChase',
        tagline: 'A pursuit-and-evasion strategy game inspired by classic detective gameplay, emphasizing coordination, deduction, and tactical movement.',
        image: '/shadowchase-themed-card.svg',
      },
    ],
  },
};

function buildCardSvg(profile: MemberProfile, variant: 'id' | 'business') {
  const isBusiness = variant === 'business';
  const label = isBusiness ? 'Leadership Business Card' : 'Studio ID Card';
  const subtitle = isBusiness ? `${profile.title} · ${profile.entity}` : `${profile.entity} · Verified Team Member`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
        <stop stop-color="#050508"/>
        <stop offset="1" stop-color="#121218"/>
      </linearGradient>
      <linearGradient id="line" x1="170" y1="0" x2="1030" y2="630" gradientUnits="userSpaceOnUse">
        <stop stop-color="#A3A3A3" stop-opacity="0.4"/>
        <stop offset="1" stop-color="#737373" stop-opacity="0.1"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect x="38" y="38" width="1124" height="554" rx="24" fill="#0C0C11" stroke="url(#line)"/>
    <circle cx="180" cy="170" r="76" fill="#171721" stroke="#3F3F46"/>
    <text x="180" y="186" fill="#E4E4E7" font-size="48" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="700">${profile.avatarInitial}</text>
    <text x="286" y="156" fill="#F4F4F5" font-size="56" font-family="Inter, Arial, sans-serif" font-weight="700">${profile.name}</text>
    <text x="286" y="202" fill="#A1A1AA" font-size="28" font-family="Inter, Arial, sans-serif">${subtitle}</text>
    <rect x="286" y="230" width="530" height="54" rx="10" fill="#18181B" stroke="#2A2A32"/>
    <text x="310" y="265" fill="#D4D4D8" font-size="24" font-family="Inter, Arial, sans-serif">LinkedIn: linkedin.com/in/divyomsharma</text>
    <text x="84" y="404" fill="#E4E4E7" font-size="30" font-family="Inter, Arial, sans-serif" font-weight="600">${label}</text>
    <text x="84" y="456" fill="#A1A1AA" font-size="24" font-family="Inter, Arial, sans-serif">Joined ${profile.joined} · ${profile.location}</text>
    <text x="84" y="528" fill="#71717A" font-size="22" font-family="Inter, Arial, sans-serif">This credential verifies representation of Divyom Sharma's PlotArmour Studio.</text>
    <text x="1116" y="564" fill="#A1A1AA" font-size="30" text-anchor="end" font-family="Inter, Arial, sans-serif" font-weight="700">PlotArmour Studio</text>
  </svg>`;
}

function downloadCard(profile: MemberProfile, variant: 'id' | 'business') {
  const svg = buildCardSvg(profile, variant);
  const encoded = encodeURIComponent(svg);
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encoded}`;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${profile.slug}-${variant}-card.svg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const Profile = () => {
  const { slug = '' } = useParams();
  const profile = PROFILES[slug];

  const handleShare = async () => {
    if (!profile) return;

    const shareText = `${profile.name} · ${profile.title} at ${profile.entity}`;
    const shareUrl = `${window.location.origin}/team/${profile.slug}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.name} — ${profile.entity}`,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // fall through to download
      }
    }

    downloadCard(profile, profile.roleType === 'leader' ? 'business' : 'id');
  };

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#050508] text-white font-chakra flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-white/60 mb-8">This team profile is not available yet.</p>
          <Link to="/team" className="inline-flex items-center gap-2 px-5 py-3 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Team
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-[#050508] text-white font-chakra pb-20">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.07),transparent_45%)]" />

      <div className="container-studio relative z-10 pt-24">
        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-xs text-white/70 tracking-[0.2em] uppercase hover:text-white transition-colors duration-300 group px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
          Team
        </Link>

        <section className="grid lg:grid-cols-[1.2fr,1fr] gap-6 mt-10">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-9"
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs text-white/50 tracking-[0.24em] uppercase">Team Identity</p>
                <h1 className="text-4xl md:text-5xl font-bold mt-2">{profile.name}</h1>
                <p className="text-xl text-white/70 mt-2">{profile.title}</p>
                <p className="text-sm text-white/50 mt-1">{profile.entity}</p>
              </div>
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-white/15 to-white/5 border border-white/20 flex items-center justify-center text-xl font-bold tracking-widest text-white/90">
                {profile.avatarInitial}
              </div>
            </div>

            <p className="text-white/70 leading-relaxed mt-8 max-w-2xl">{profile.bio}</p>

            <div className="grid sm:grid-cols-3 gap-3 mt-8">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs text-white/45 uppercase tracking-[0.18em]">Joined</p>
                <p className="text-base font-semibold mt-1">{profile.joined}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs text-white/45 uppercase tracking-[0.18em]">Location</p>
                <p className="text-base font-semibold mt-1">{profile.location}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-xs text-white/45 uppercase tracking-[0.18em]">Profile Type</p>
                <p className="text-base font-semibold mt-1 capitalize">{profile.roleType}</p>
              </div>
            </div>
          </motion.article>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
          >
            <h2 className="text-lg font-semibold">Credentials & Share</h2>
            <p className="text-sm text-white/60 mt-2">Use this as proof of affiliation with Divyom Sharma&apos;s PlotArmour Studio.</p>

            <div className="mt-6 space-y-3">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:bg-white/[0.05] transition-colors">
                <span className="inline-flex items-center gap-2 text-white/85"><Linkedin className="w-4 h-4" /> LinkedIn</span>
                <ExternalLink className="w-4 h-4 text-white/40" />
              </a>

              <button onClick={handleShare} className="w-full flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-4 py-3 hover:bg-white/20 transition-colors">
                <span className="inline-flex items-center gap-2"><Share2 className="w-4 h-4" /> Share profile / auto-download card</span>
                <Download className="w-4 h-4" />
              </button>

              <button
                onClick={() => downloadCard(profile, 'id')}
                className="w-full flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:bg-white/[0.05] transition-colors"
              >
                <span className="inline-flex items-center gap-2"><UserCheck className="w-4 h-4" /> Download social ID card</span>
                <Download className="w-4 h-4" />
              </button>

              {profile.roleType === 'leader' && (
                <button
                  onClick={() => downloadCard(profile, 'business')}
                  className="w-full flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:bg-white/[0.05] transition-colors"
                >
                  <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="w-4 h-4" /> Download leadership business card</span>
                  <Download className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.aside>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-9">
          <div className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-white/55">
            <Sparkles className="w-4 h-4" /> Intellectual Properties
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mt-3">IPs Led Under PlotArmour Studio</h2>
          <p className="text-white/60 mt-2">Aligned with the studio&apos;s dark, cinematic visual language and product storytelling style.</p>

          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {profile.ips.map((ip) => (
              <article key={ip.name} className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
                <img src={ip.image} alt={`${ip.name} themed visual`} className="w-full h-44 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{ip.name}</h3>
                  <p className="text-sm text-white/60 mt-2 leading-relaxed">{ip.tagline}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Profile;
