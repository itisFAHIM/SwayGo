"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Bell, Bookmark, BookmarkCheck, Check, ChevronDown, Coffee, Compass,
  ExternalLink, Filter, Flame, Heart, Map, MapPin, Menu, MoreHorizontal, Navigation,
  Search, SlidersHorizontal, Sparkles, Star, Users, Volume2, Wifi, X,
} from "lucide-react";

type Venue = {
  id: number;
  name: string;
  category: string;
  area: string;
  distance: string;
  rating: string;
  image: string;
  crowd: "Quiet" | "Moderate" | "Busy";
  seats: "Plenty" | "Limited" | "Full";
  noise: "Quiet" | "Moderate" | "Loud";
  updated: string;
  tags: string[];
  open: boolean;
};

const venues: Venue[] = [
  { id: 1, name: "North End Coffee Roasters", category: "Coffee & study", area: "Dhanmondi 27", distance: "0.8 km", rating: "4.8", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85", crowd: "Moderate", seats: "Plenty", noise: "Quiet", updated: "8 min ago", tags: ["Wi-Fi", "AC", "Power outlets"], open: true },
  { id: 2, name: "The Green Lounge", category: "Rooftop dining", area: "Dhanmondi 8/A", distance: "1.2 km", rating: "4.6", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85", crowd: "Quiet", seats: "Plenty", noise: "Quiet", updated: "14 min ago", tags: ["Rooftop", "AC", "Group friendly"], open: true },
  { id: 3, name: "Bistro Élan", category: "Modern restaurant", area: "Dhanmondi 27", distance: "1.6 km", rating: "4.7", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85", crowd: "Busy", seats: "Limited", noise: "Moderate", updated: "4 min ago", tags: ["Dinner", "Group friendly", "AC"], open: true },
  { id: 4, name: "SALT Dessert Bar", category: "Dessert & tea", area: "Dhanmondi 2", distance: "2.1 km", rating: "4.5", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85", crowd: "Moderate", seats: "Limited", noise: "Moderate", updated: "22 min ago", tags: ["Desserts", "Photography", "Wi-Fi"], open: true },
];

const quickFilters = ["Open now", "Quiet", "Plenty of seats", "Wi-Fi", "Rooftop"];

function StatusPill({ label, kind }: { label: string; kind: "crowd" | "seat" | "noise" }) {
  const icon = kind === "crowd" ? <Users size={13} /> : kind === "seat" ? <Check size={13} /> : <Volume2 size={13} />;
  return <span className={`status-pill ${kind}`}>{icon}{label}</span>;
}

function VenueCard({ venue, saved, onSave }: { venue: Venue; saved: boolean; onSave: () => void }) {
  return <article className="venue-card">
    <div className="venue-image-wrap"><img src={venue.image} alt={venue.name} className="venue-image" /><span className="image-category">{venue.category}</span><button className={`save-button ${saved ? "saved" : ""}`} onClick={onSave} aria-label="Save venue">{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button></div>
    <div className="venue-card-body"><div className="venue-heading"><div><h3>{venue.name}</h3><p className="venue-location"><MapPin size={13} /> {venue.area} <span>·</span> {venue.distance}</p></div><span className="rating"><Star size={13} fill="currentColor" /> {venue.rating}</span></div><div className="status-row"><StatusPill label={venue.crowd} kind="crowd" /><StatusPill label={`${venue.seats} seats`} kind="seat" /><StatusPill label={venue.noise} kind="noise" /></div><div className="card-footer"><span className="updated"><span className="live-dot" /> Updated {venue.updated}</span><span className="verified-label"><Check size={12} /> Verified source</span></div></div>
  </article>;
}

function MapPreview({ venues: mapVenues, selected, onSelect }: { venues: Venue[]; selected: Venue | null; onSelect: (venue: Venue) => void }) {
  return <div className="map-preview"><div className="map-grid" /><div className="map-water" /><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><span className="map-label label-dhanmondi">Dhanmondi</span><span className="map-label label-lake">Dhanmondi Lake</span><span className="map-label label-road">Mirpur Road</span>{mapVenues.map((venue, index) => <button key={venue.id} className={`map-pin pin-${index + 1} ${selected?.id === venue.id ? "active" : ""}`} onClick={() => onSelect(venue)} aria-label={`Show ${venue.name}`}><span>{index + 1}</span></button>)}<div className="map-you"><span /><small>You are here</small></div><div className="map-controls"><button>+</button><button>−</button></div>{selected && <div className="map-callout"><strong>{selected.name}</strong><span>{selected.crowd} · {selected.seats} seats</span></div>}<div className="map-compass"><Navigation size={14} fill="currentColor" /></div></div>;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("Explore");
  const [activeFilter, setActiveFilter] = useState("Open now");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([2]);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [language, setLanguage] = useState("EN");
  const visibleVenues = useMemo(() => venues.filter((venue) => { const query = search.toLowerCase(); const matchesSearch = !query || `${venue.name} ${venue.category} ${venue.area}`.toLowerCase().includes(query); const matchesFilter = activeFilter === "Open now" ? venue.open : activeFilter === "Quiet" ? venue.noise === "Quiet" : activeFilter === "Plenty of seats" ? venue.seats === "Plenty" : activeFilter === "Wi-Fi" ? venue.tags.includes("Wi-Fi") : venue.tags.includes("Rooftop"); return matchesSearch && matchesFilter; }), [activeFilter, search]);
  const toggleSaved = (id: number) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  const navItems = [{ label: "Explore", icon: <Compass size={19} /> }, { label: "Map", icon: <Map size={19} /> }, { label: "Saved", icon: <Bookmark size={19} /> }];

  return <main className="app-shell">
    <aside className="sidebar"><div className="brand"><img className="brand-logo" src="/swaygo-logo.svg" alt="" /><span>SWAYGO</span></div><p className="brand-tagline">Discover. Connect. Go.</p><nav className="side-nav">{navItems.map((item) => <button key={item.label} className={activeTab === item.label ? "active" : ""} onClick={() => setActiveTab(item.label)}>{item.icon}<span>{item.label}</span>{item.label === "Saved" && <em>{saved.length}</em>}</button>)}</nav><div className="sidebar-bottom"><div className="sidebar-note"><Sparkles size={17} /><div><strong>Fresh places,<br />better plans.</strong><span>See what’s happening nearby.</span></div></div><button className="profile-row"><span className="avatar">F</span><span><strong>Fahim</strong><small>Dhaka, Bangladesh</small></span><MoreHorizontal size={17} /></button></div></aside>
    <section className="main-content"><header className="topbar"><button className="mobile-menu" aria-label="Open menu"><Menu size={21} /></button><div className="mobile-brand"><img className="brand-logo" src="/swaygo-logo.svg" alt="" />SWAYGO</div><div className="area-selector"><MapPin size={16} /><span><small>Exploring around</small><strong>Dhanmondi, Dhaka</strong></span><ChevronDown size={15} /></div><div className="top-actions"><button className="language" onClick={() => setLanguage(language === "EN" ? "বাং" : "EN")}>{language}</button><button className="icon-button"><Bell size={19} /><i /></button><span className="top-avatar">F</span></div></header>
      <div className="content-inner"><section className="hero-row"><div><p className="eyebrow"><span className="eyebrow-line" /> Thursday, 1 January 2027</p><h1>Find your next<br /><em>good place.</em></h1><p className="hero-copy">Fresh spots, honest updates, and places that fit your mood — all around Dhaka.</p></div><div className="hero-orbit"><span className="orbit-ring ring-one" /><span className="orbit-ring ring-two" /><span className="orbit-sun"><Sparkles size={25} /></span><span className="orbit-label label-one">coffee</span><span className="orbit-label label-two">quiet</span><span className="orbit-label label-three">rooftop</span></div></section>
        <div className="search-row"><div className="search-box"><Search size={19} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search places, areas, or vibes..." /><kbd>⌘ K</kbd></div><button className={`filter-button ${showFilters ? "selected" : ""}`} onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={17} /> Filters <span>3</span></button></div>{showFilters && <div className="filter-panel"><strong>Refine your search</strong><div><button>Venue type <ChevronDown size={14} /></button><button>Price range <ChevronDown size={14} /></button><button>Facilities <ChevronDown size={14} /></button><button onClick={() => setShowFilters(false)}><X size={14} /> Close</button></div></div>}
        <div className="quick-filter-row"><span className="filter-label"><Filter size={14} /> Quick filters</span>{quickFilters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? "active" : ""}>{filter === "Open now" && <span className="green-dot" />}{filter === "Quiet" && <Volume2 size={13} />}{filter === "Plenty of seats" && <Users size={13} />}{filter === "Wi-Fi" && <Wifi size={13} />}{filter === "Rooftop" && <Sparkles size={13} />}{filter}</button>)}</div>
        <section className="section-heading"><div><p className="section-kicker"><Flame size={14} fill="currentColor" /> CURATED FOR YOU</p><h2>Places worth the trip <span>{visibleVenues.length}</span></h2><p className="section-subtitle">Picked for you · Updated in real time</p></div><button className="view-all">View all <ArrowRight size={16} /></button></section>
        <div className="featured-layout"><div className="venue-grid">{visibleVenues.map((venue) => <VenueCard key={venue.id} venue={venue} saved={saved.includes(venue.id)} onSave={() => toggleSaved(venue.id)} />)}{visibleVenues.length === 0 && <div className="empty-state"><Search size={24} /><strong>No places found</strong><span>Try another search or remove a filter.</span><button onClick={() => { setSearch(""); setActiveFilter("Open now"); }}>Clear filters</button></div>}</div><div className="map-column"><div className="map-heading"><div><span className="section-kicker"><MapPin size={14} /> AROUND YOU</span><h3>Explore the neighbourhood</h3></div><button>Open map <ExternalLink size={14} /></button></div><MapPreview venues={visibleVenues} selected={selectedVenue} onSelect={setSelectedVenue} /><div className="map-caption"><span className="map-legend"><i className="legend-live" /> Fresh updates</span><span>Based on your location <Navigation size={12} /></span></div></div></div>
        <section className="bottom-banner"><div className="banner-icon"><Coffee size={22} /></div><div><p>Know a place worth sharing?</p><strong>Help Dhaka discover its next favourite.</strong></div><button>Suggest a venue <ArrowRight size={15} /></button></section><footer><span>© 2027 SWAYGO</span><span>Made for Dhaka, with curiosity <Heart size={12} fill="currentColor" /></span><span>Privacy · About · Help</span></footer>
      </div></section><nav className="mobile-nav">{navItems.map((item) => <button key={item.label} className={activeTab === item.label ? "active" : ""} onClick={() => setActiveTab(item.label)}>{item.icon}<span>{item.label}</span></button>)}</nav>
  </main>;
}
