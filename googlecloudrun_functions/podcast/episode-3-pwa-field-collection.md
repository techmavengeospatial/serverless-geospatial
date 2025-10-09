# Podcast Episode 3: "Building Offline-First PWAs for Field Data Collection"

**Duration:** 28 minutes  
**Host:** Jordan Bess, Tech Maven Geospatial  
**Guest:** Maria Rodriguez, Mobile GIS Specialist  
**Format:** Case Study Deep Dive

---

## INTRO [0:00-1:30]

**[Field recording sounds, then music]**

**HOST:** Welcome to Cloud Native Geo! I'm Jordan Bess, and today we're getting our hands dirty – literally. We're talking about field data collection, the backbone of GIS, and how Progressive Web Apps are revolutionizing the way we gather spatial data in the field.

With me is Maria Rodriguez, who led our Maui field data collection project. Maria transformed how field teams work with a PWA that handles everything from high-precision GNSS to offline sync. Maria, welcome!

**MARIA:** Thanks Jordan! I'm excited to share our journey from clipboards to cloud-native field collection.

**HOST:** Maria, you've been in field GIS for 15 years. What made you believe PWAs could replace traditional field apps?

**MARIA:** Simple – I was tired of telling field crews they needed specific devices, dealing with app store updates, and losing data to sync failures. PWAs promised to solve all of these problems, and spoiler alert: they delivered!

## SEGMENT 1: The Field Collection Challenge [1:30-6:00]

**HOST:** Let's set the stage. What was the situation in Maui?

**MARIA:** We had teams collecting environmental data across the island – vegetation surveys, soil samples, infrastructure assessments. The challenges were massive:

- **Connectivity:** Much of Maui's interior has no cell coverage
- **Weather:** Rain, humidity, and salt air destroy electronics
- **Accuracy:** We needed sub-meter GPS accuracy for legal boundaries
- **Scale:** 12 field crews collecting 500+ points daily
- **Integration:** Data needed to sync with three different agency systems

**HOST:** What were they using before?

**MARIA:** A mix of everything! Some teams had Trimble units running ArcPad – $5,000 per device. Others used consumer tablets with various apps. Some still used paper forms! Data integration was a nightmare. It took 2-3 days just to process and QC a single day's collection.

**HOST:** That sounds painful. How did you approach the solution?

**MARIA:** We started with a simple question: What if field crews could use ANY device they wanted? Phone, tablet, laptop – even a borrowed device in a pinch. That led us to Progressive Web Apps.

## SEGMENT 2: PWA Architecture [6:00-12:00]

**HOST:** For listeners unfamiliar with PWAs, can you explain what makes them special?

**MARIA:** PWAs are web applications that act like native apps. They can:
- Work completely offline
- Access device hardware like GPS and cameras
- Send push notifications
- Be installed on home screens
- Update automatically

But here's the killer feature: they run in a browser. No app stores, no installation barriers, no platform restrictions.

**HOST:** Walk us through your technical architecture.

**MARIA:** Sure! Here's our stack:

**Frontend PWA:**
- Next.js 14 for the application framework
- ArcGIS Maps SDK for the mapping interface
- Service Workers for offline capability
- IndexedDB for local data storage
- WebAssembly for coordinate transformations

**Offline Strategy:**
We use a "local-first" architecture:
1. All data saves to IndexedDB immediately
2. Background sync uploads when connection is available
3. Conflict resolution happens automatically
4. Field crews never wait for network operations

**HOST:** How do you handle the offline maps?

**MARIA:** We pre-cache map tiles using PMTiles format. A typical work area (10 square miles at zoom 14-18) is about 200MB. The service worker intelligently caches based on assigned work areas. Field crews download their maps over WiFi before heading out.

**HOST:** What about GPS accuracy? Phone GPS isn't exactly survey-grade.

**MARIA:** Great question! We implemented a multi-tier approach:
1. **Basic:** Phone GPS (3-10 meter accuracy)
2. **Enhanced:** External Bluetooth GPS (1-3 meters)
3. **Precision:** RTK corrections via NTRIP (centimeter accuracy)

The app automatically uses the best available source. Most environmental work needs 1-3 meter accuracy, which modern phones can achieve with SBAS corrections.

## SEGMENT 3: Field Implementation [12:00-18:00]

**HOST:** How did the rollout go with field crews?

**MARIA:** The first day was magical. We had a crew leader, Tom, who's been doing this for 20 years. Very skeptical of new technology. I handed him a URL, told him to open it on his phone. 30 seconds later, he's collecting points. His exact words: "Wait, that's it? It just works?"

**HOST:** No training needed?

**MARIA:** We did 2 hours of training versus the usual 2 days for traditional GIS apps. The interface is intuitive – tap the map to collect a point, fill out the form, save. The app handles everything else.

**HOST:** Can you share some specific field scenarios?

**MARIA:** Absolutely! Here are three real examples:

**Scenario 1: Rainstorm Data Recovery**
A crew got caught in a sudden downpour. Their tablet died. They borrowed a volunteer's phone, logged into the PWA, and all their morning's work was there, synced from the cloud. They continued collecting on the phone.

**Scenario 2: Remote Valley Survey**
A team spent three days in Haleakalā's remote valleys with no cell signal. They collected 1,500 points with photos. When they reached civilization, the PWA automatically synced everything in the background while they grabbed lunch.

**Scenario 3: Multi-Agency Coordination**
During a coral reef assessment, three agencies needed real-time data sharing. Field crews from different organizations used the same PWA, seeing each other's points appear in real-time when connected. No data silos, no format conversions.

**HOST:** What about data validation?

**MARIA:** The PWA validates everything client-side using WebAssembly:
- Topology checks (no overlapping polygons)
- Attribute validation (required fields, value ranges)
- Spatial constraints (points must be within project boundary)

Invalid data gets flagged immediately, not days later in the office.

## SEGMENT 4: Performance and Results [18:00-23:00]

**HOST:** Let's talk numbers. What kind of improvements did you see?

**MARIA:** The results exceeded our expectations:

**Productivity:**
- Points collected per day: 150 → 500+ (233% increase)
- Time to process data: 2-3 days → Real-time
- Device costs: $5,000 → $0 (BYOD - Bring Your Own Device)

**Data Quality:**
- GPS accuracy: 5-10m → 1-3m average
- Data completeness: 78% → 99.5%
- Attribution errors: 15% → less than 1%

**HOST:** How does the app perform on different devices?

**MARIA:** We tested extensively:
- **iPhone 12:** Loads in 2 seconds, smooth 60fps map interaction
- **Android (mid-range):** Loads in 3 seconds, 45fps maps
- **iPad Pro:** Desktop-class performance
- **Windows laptop:** Full functionality with mouse/keyboard

The PWA automatically adjusts quality settings based on device capabilities.

**HOST:** What about battery life? That's always a concern in the field.

**MARIA:** Critical issue! We optimized aggressively:
- GPS sampling adjusts based on movement speed
- Map rendering pauses when screen is off
- Background sync uses batching to minimize radio usage

A typical phone lasts 8-10 hours of continuous collection. We also support external battery packs, of course.

**HOST:** How much data can the app handle offline?

**MARIA:** IndexedDB gives us 50% of available device storage. On a typical phone with 128GB, that's up to 60GB for offline data. We've tested with 100,000 features offline without performance degradation.

## SEGMENT 5: Integration and Sync [23:00-27:00]

**HOST:** How does the PWA integrate with existing GIS infrastructure?

**MARIA:** We built adapters for common systems:
- **ArcGIS Enterprise:** Direct feature service integration
- **PostGIS:** Real-time replication via WebSockets
- **Google Earth Engine:** Export collections for analysis
- **Excel/CSV:** One-click export for non-GIS users

The serverless backend handles format transformations transparently.

**HOST:** Tell me about the sync mechanism.

**MARIA:** It's built on a conflict-free replicated data type (CRDT) approach:
1. Each edit gets a unique timestamp and device ID
2. Changes merge automatically without conflicts
3. Full edit history is preserved
4. Admins can review and rollback if needed

**HOST:** What if multiple people edit the same feature?

**MARIA:** The app shows real-time presence – you see who's editing what. For true conflicts, we use a "branch and merge" approach similar to Git. Field crews can see both versions and choose how to resolve.

**HOST:** Security concerns?

**MARIA:** Everything is encrypted:
- TLS for all network traffic
- AES-256 for local storage
- OAuth 2.0 for authentication
- Row-level security in the database

We're GDPR and CCPA compliant. Data can be purged remotely if a device is lost.

## OUTRO [27:00-28:00]

**HOST:** Maria, this is revolutionary. What's your advice for organizations considering PWAs for field collection?

**MARIA:** Start simple! Build an MVP that solves one specific problem. Get it in the field quickly. PWAs are so easy to update that you can iterate based on real feedback. And remember – your field crews know what they need better than any developer.

**HOST:** Fantastic insights! Thank you for joining us, Maria.

**MARIA:** My pleasure! Happy to help anyone looking to modernize their field operations.

**HOST:** Listeners, check our show notes for a link to our open-source PWA template. Next episode, we're diving into cloud-native geospatial formats – why GeoParquet and PMTiles are changing the game.

Until then, remember: the best field app is the one your crew will actually use!

**[Music fades out]**

---

## Show Notes:

- PWA Demo: [fieldcollect.geohub-platform.com]
- Open Source Template: [github.com/techmaven/pwa-field-template]
- PWA Best Practices: [docs.geohub-platform.com/pwa-guide]
- Maui Case Study: [geohub-platform.com/case-studies/maui]
- Contact Maria: maria@techmaven-geo.com

## Technical Resources:
- Service Worker Cookbook: [serviceworke.rs]
- IndexedDB Guide: [developer.mozilla.org/IndexedDB]
- ArcGIS Maps SDK: [developers.arcgis.com]
- PMTiles Specification: [github.com/protomaps/PMTiles]

## Key Metrics from Maui Project:
- 500+ daily points collected
- 99.5% data completeness
- 233% productivity increase
- $500,000 annual cost savings
- 12 field crews deployed
- Zero data loss incidents

## Next Episode:
"Cloud-Native Geospatial Formats: GeoParquet, PMTiles, and the Future of Spatial Data"