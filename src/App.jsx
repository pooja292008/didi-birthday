import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Camera,
  ChevronLeft,
  ChevronRight,
  Gift,
  Mail,
  Maximize2,
  MessageCircle,
  Music,
  Pause,
  Play,
  UserRound,
  Users,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { familyStories } from './data/family';
import { galleryItems } from './data/gallery';
import { letter } from './data/letter';
import { messages } from './data/messages';
import { profile } from './data/profile';
import { videos } from './data/videos';

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const openingLinks = [
  { id: 'who-she-is', label: 'About Didi', icon: UserRound },
  { id: 'memories', label: 'Memories', icon: Camera },
  { id: 'family', label: 'Family', icon: Users },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'final', label: 'Final Wish', icon: Gift },
];

function App() {
  return (
    <>
      <main>
        <OpeningSection />
        <WhoSheIs />
        <MemoryGallery />
        <FamilySection />
        <MessagesSection />
        <VideoMemories />
        <LetterSection />
        <FinalPage />
      </main>
      <MusicControl />
    </>
  );
}

function OpeningSection() {
  const scrollToSection = (sectionId) => {
    window.dispatchEvent(new Event('memorybook:start-music'));
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="opening section-full">
      <div className="opening-copy">
        <motion.h1
          className="opening-poem"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {profile.openingPoem.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </motion.h1>
        <motion.div
          className="opening-message"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
        >
          {profile.openingMessage.map((paragraph) => (
            <p key={paragraph}>{renderInlineEmphasis(paragraph)}</p>
          ))}
        </motion.div>
        <motion.button
          className="primary-button"
          onClick={() => scrollToSection('who-she-is')}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7 }}
        >
          <ArrowDown size={18} />
          Start Scrolling
        </motion.button>
        <motion.nav
          className="opening-nav"
          aria-label="Jump to birthday sections"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.15, duration: 0.7 }}
        >
          {openingLinks.map(({ id, label, icon: Icon }) => (
            <button className="section-jump" key={id} onClick={() => scrollToSection(id)}>
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </motion.nav>
      </div>
      <motion.div
        className="opening-portrait"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, duration: 1.2 }}
      >
        <MediaFrame src={profile.heroPortrait} label={profile.sisterName} />
      </motion.div>
    </section>
  );
}

function renderInlineEmphasis(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={part}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

function WhoSheIs() {
  return (
    <section className="section two-column" id="who-she-is">
      <motion.div className="portrait-panel" {...fadeUp}>
        <MediaFrame src={profile.whoPortrait} label={profile.sisterName} />
      </motion.div>
      <motion.div className="story-copy" {...fadeUp}>
        <h2>{profile.sisterLetterTitle}</h2>
        <div className="sister-letter">
          {profile.sisterLetter.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function MemoryGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const active = activeIndex === null ? null : galleryItems[activeIndex];

  const showNext = () => {
    setActiveIndex((index) => (index === null ? 0 : (index + 1) % galleryItems.length));
  };

  const showPrevious = () => {
    setActiveIndex((index) =>
      index === null ? 0 : (index - 1 + galleryItems.length) % galleryItems.length,
    );
  };

  return (
    <section className="section gallery-section" id="memories">
      <motion.div className="section-heading" {...fadeUp}>
        <h2>Some moments pass, but the memories stay with us forever.</h2>
      </motion.div>
      <div className="masonry">
        {galleryItems.map((item, index) => (
          <motion.button
            className={`gallery-card ${item.size}`}
            key={item.id}
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: Math.min(index * 0.025, 0.3) }}
          >
            <MediaFrame src={item.src} label={item.title} />
            <span className="gallery-overlay">
              <Maximize2 size={18} />
              <strong>{item.title}</strong>
              <small>{item.caption}</small>
            </span>
          </motion.button>
        ))}
      </div>
      <ImageLightbox
        item={active}
        onClose={() => setActiveIndex(null)}
        onNext={showNext}
        onPrevious={showPrevious}
      />
    </section>
  );
}

function FamilySection() {
  return (
    <section className="section family-section" id="family">
      <motion.div className="section-heading" {...fadeUp}>
        <h2>Our Family</h2>
        <p className="lead">
          The people who have loved you, supported your dreams, and been part of
          every step of your journey.
        </p>
      </motion.div>
      <div className="family-grid">
        {familyStories.map((story, index) => (
          <motion.article
            className="family-card"
            key={story.name}
            {...fadeUp}
            whileHover={{ y: -8, rotate: 0 }}
            style={{ '--card-rotation': `${[-1.1, 0.9, -0.7][index]}deg` }}
          >
            <div className="family-photo">
              <MediaFrame src={story.src} label={story.name} />
            </div>
            <div className="family-card-copy">
              <p className="family-relationship">{story.relationship}</p>
              <h3>{story.name}</h3>
              <p className="family-message">{story.message}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function MessagesSection() {
  return (
    <section className="section messages-section" id="messages">
      <motion.div className="section-heading" {...fadeUp}>
        <p className="eyebrow">Messages</p>
        <h2>From people who love her</h2>
      </motion.div>
      <div className="message-grid">
        {messages.map((message) => (
          <motion.article className="message-card" key={message.name} {...fadeUp}>
            <div className="message-person">
              <MediaFrame src={message.photo} label={message.name} />
              <div>
                <h3>{message.name}</h3>
                <p>{message.relationship}</p>
              </div>
            </div>
            <blockquote>{message.message}</blockquote>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function VideoMemories() {
  const [active, setActive] = useState(null);

  return (
    <section className="section video-section" id="videos">
      <motion.div className="section-heading" {...fadeUp}>
        <p className="eyebrow">Video memories</p>
        <h2>Moments that still move</h2>
      </motion.div>
      <div className="video-grid">
        {videos.map((video) => (
          <motion.button
            className="video-card"
            key={video.title}
            onClick={() => setActive(video)}
            {...fadeUp}
          >
            <VideoThumbnail video={video} />
            <span className="play-chip">
              <Play size={18} />
            </span>
            <strong>{video.title}</strong>
            <small>{video.caption}</small>
          </motion.button>
        ))}
      </div>
      <VideoModal video={active} onClose={() => setActive(null)} />
    </section>
  );
}

function LetterSection() {
  return (
    <section className="section letter-section" id="letter">
      <motion.article className="letter-paper" {...fadeUp}>
        <p className="eyebrow">The emotional center</p>
        <h2>{letter.heading}</h2>
        {letter.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </motion.article>
    </section>
  );
}

function FinalPage() {
  return (
    <section className="final-section section-full" id="final">
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <motion.div className="final-photo" {...fadeUp}>
        <MediaFrame src={profile.finalPhoto} label={profile.sisterName} />
      </motion.div>
      <motion.div className="final-copy" {...fadeUp}>
        <p>Thank you for being my sister.</p>
        <h2>Some gifts are bought.</h2>
        <h2>This one was built from memories.</h2>
        <strong>Happy Birthday.</strong>
      </motion.div>
    </section>
  );
}

function VideoThumbnail({ video }) {
  const [showPreview, setShowPreview] = useState(!video.thumbnail);

  useEffect(() => {
    setShowPreview(!video.thumbnail);
  }, [video.thumbnail]);

  if (showPreview) {
    return (
      <div className="media-frame video-thumb">
        <video src={video.src} muted loop autoPlay playsInline preload="metadata" />
      </div>
    );
  }

  return (
    <MediaFrame
      src={video.thumbnail}
      label={video.title}
      onMissing={() => setShowPreview(true)}
    />
  );
}

function MediaFrame({ src, label, onMissing }) {
  const sources = getImageSources(src);
  const [sourceIndex, setSourceIndex] = useState(0);
  const activeSource = sources[sourceIndex];
  const failed = sourceIndex >= sources.length;

  useEffect(() => {
    setSourceIndex(0);
  }, [src]);

  useEffect(() => {
    if (failed) onMissing?.();
  }, [failed, onMissing]);

  return (
    <div className="media-frame">
      {activeSource && !failed ? (
        <img
          src={activeSource}
          alt={label}
          loading="lazy"
          onError={() => setSourceIndex((index) => index + 1)}
        />
      ) : (
        <div className="media-fallback">
          <span>{label}</span>
        </div>
      )}
    </div>
  );
}

function getImageSources(src) {
  if (!src) return [];

  const extensionMatch = src.match(/\.(jpg|jpeg|png|webp)$/i);
  if (!extensionMatch) return [src];

  const base = src.slice(0, -extensionMatch[0].length);
  const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const originalExtension = extensionMatch[0].toLowerCase();

  return [
    src,
    ...extensions
      .filter((extension) => extension !== originalExtension)
      .map((extension) => `${base}${extension}`),
  ];
}

function ImageLightbox({ item, onClose, onNext, onPrevious }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrevious();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose, onNext, onPrevious]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="icon-button modal-close" onClick={onClose} title="Close">
            <X size={22} />
          </button>
          <button className="icon-button modal-arrow left" onClick={onPrevious} title="Previous">
            <ChevronLeft size={28} />
          </button>
          <motion.figure
            className="lightbox"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <MediaFrame src={item.src} label={item.title} />
            <figcaption>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </figcaption>
          </motion.figure>
          <button className="icon-button modal-arrow right" onClick={onNext} title="Next">
            <ChevronRight size={28} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="icon-button modal-close" onClick={onClose} title="Close">
            <X size={22} />
          </button>
          <motion.div
            className="video-modal"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
          >
            <button className="icon-button video-modal-close" onClick={onClose} title="Close video">
              <X size={22} />
            </button>
            <video src={video.src} controls autoPlay playsInline poster={video.thumbnail} />
            <div>
              <h3>{video.title}</h3>
              <p>{video.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MusicControl() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const start = async () => {
    if (!audioRef.current) return;
    try {
      audioRef.current.volume = 0.38;
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggle = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    await start();
  };

  useEffect(() => {
    window.addEventListener('memorybook:start-music', start);
    return () => window.removeEventListener('memorybook:start-music', start);
  }, []);

  return (
    <div className="music-control">
      <audio ref={audioRef} src={profile.music} loop preload="auto" />
      <button className="icon-button music-button" onClick={toggle} title="Music">
        {isPlaying ? <Pause size={22} /> : <Music size={22} />}
      </button>
      <span>
        <Volume2 size={15} />
      </span>
    </div>
  );
}

export default App;
