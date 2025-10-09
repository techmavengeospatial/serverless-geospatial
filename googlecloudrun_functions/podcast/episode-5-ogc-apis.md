# Podcast Episode 5: "OGC APIs: Building Interoperable Geospatial Services"

**Duration:** 26 minutes  
**Host:** Jordan Bess, Tech Maven Geospatial  
**Guest:** Tom Anderson, Standards Implementation Lead  
**Format:** Standards and Implementation Discussion

---

## INTRO [0:00-1:30]

**[API connection sounds, then music]**

**HOST:** Welcome to Cloud Native Geo! I'm Jordan Bess, and today we're demystifying OGC APIs – the standards that let different geospatial systems speak the same language. If you've ever struggled with WMS, WFS, or wondered what OGC API Features is all about, this episode is for you.

Joining me is Tom Anderson, our standards implementation lead who's built OGC-compliant services that handle millions of requests daily. Tom, welcome!

**TOM:** Thanks Jordan! I'm excited to talk about how modern OGC standards are making geospatial interoperability actually work, not just in theory.

**HOST:** Tom, you once said "OGC APIs are what REST did for web services, but for geospatial." Can you elaborate?

**TOM:** Absolutely! The old OGC standards like WMS and WFS work, but they're complex, XML-heavy, and feel antiquated. The new OGC APIs use modern web patterns – REST, JSON, OpenAPI. Any web developer can understand them immediately.

## SEGMENT 1: Evolution from WxS to OGC APIs [1:30-6:00]

**HOST:** Let's start with history. What was wrong with WMS, WFS, and WCS?

**TOM:** They're not "wrong" – they solved important problems. But they were designed in the early 2000s:

**Traditional WFS Example:**
```xml
<?xml version="1.0"?>
<GetFeature
    version="2.0.0"
    service="WFS"
    xmlns="http://www.opengis.net/wfs/2.0">
    <Query typeNames="parks">
        <Filter>
            <Within>
                <PropertyName>geometry</PropertyName>
                <Envelope>
                    <lowerCorner>-180 -90</lowerCorner>
                    <upperCorner>180 90</upperCorner>
                </Envelope>
            </Within>
        </Filter>
    </Query>
</GetFeature>
```

**HOST:** That's... verbose.

**TOM:** Right! Now here's the same query with OGC API Features:
```
GET /collections/parks/items?bbox=-180,-90,180,90
```

That's it! Simple, readable, standard HTTP.

**HOST:** What drove this change?

**TOM:** Several factors:
1. **Developer Experience:** Modern developers expect REST APIs
2. **Mobile/Web First:** JSON is native to JavaScript
3. **Cloud Native:** Stateless, cacheable, CDN-friendly
4. **API Economy:** Need to integrate with non-GIS services

The OGC realized that geospatial services shouldn't be special snowflakes. They should work like every other modern web API.

## SEGMENT 2: OGC API Features Deep Dive [6:00-11:00]

**HOST:** Let's dive into OGC API Features, which seems to be the most adopted.

**TOM:** OGC API Features is the successor to WFS. It serves vector features as GeoJSON over REST. Here's what makes it brilliant:

**Simple Structure:**
- `/` - Landing page with API description
- `/conformance` - What standards are supported
- `/collections` - List of available datasets
- `/collections/{id}` - Metadata about a dataset
- `/collections/{id}/items` - The actual features

**HOST:** How do you implement this with serverless?

**TOM:** Perfect fit! Each endpoint is a separate function:

```python
# FastAPI implementation
from fastapi import FastAPI, Query
from typing import Optional

app = FastAPI()

@app.get("/collections/{collection_id}/items")
async def get_features(
    collection_id: str,
    bbox: Optional[str] = Query(None),
    limit: int = Query(10, le=10000),
    offset: int = Query(0)
):
    # Query PostGIS
    features = await query_features(
        collection_id, 
        bbox=parse_bbox(bbox),
        limit=limit,
        offset=offset
    )
    
    return {
        "type": "FeatureCollection",
        "features": features,
        "links": generate_pagination_links()
    }
```

This scales automatically with Google Cloud Functions!

**HOST:** What about performance?

**TOM:** We serve 10 million features/day with median response time under 200ms. Key optimizations:
- GeoParquet backend for read-heavy datasets
- Redis caching for frequently accessed collections
- CDN for static responses
- Pagination to limit response sizes

**HOST:** Any gotchas?

**TOM:** CRS handling! OGC API Features defaults to WGS84, but clients might expect other projections. We handle this with content negotiation:
```
Accept-Crs: http://www.opengis.net/def/crs/EPSG/0/3857
```

## SEGMENT 3: OGC API Tiles and Maps [11:00-16:00]

**HOST:** What about raster data and map tiles?

**TOM:** OGC API Tiles is fantastic! It standardizes how we serve map tiles while remaining flexible:

**Vector Tiles:**
```
GET /collections/buildings/tiles/WebMercator/14/2839/6234.pbf
```

**Raster Tiles:**
```
GET /collections/satellite/map/tiles/WebMercator/10/234/567.png
```

**HOST:** How does this compare to traditional tile servers?

**TOM:** Night and day! Traditional setup:
- Install MapServer or GeoServer
- Configure layers in XML
- Manage tile cache
- Scale servers for load

OGC API Tiles with serverless:
- Generate tiles on-demand or use PMTiles
- Serve from CDN
- No servers to manage
- Infinite scalability

**HOST:** You mentioned PMTiles earlier. How does that fit?

**TOM:** Beautifully! We implement OGC API Tiles as a thin wrapper around PMTiles:

```javascript
// Cloudflare Worker example
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/\/tiles\/(\d+)\/(\d+)\/(\d+)/);
    
    if (match) {
      const [_, z, x, y] = match;
      const tile = await pmtiles.getTile(z, x, y);
      
      return new Response(tile, {
        headers: {
          'Content-Type': 'application/x-protobuf',
          'Cache-Control': 'public, max-age=86400'
        }
      });
    }
  }
};
```

Zero infrastructure, global distribution, costs pennies!

## SEGMENT 4: STAC and OGC API Records [16:00-21:00]

**HOST:** Let's talk about data discovery. How do STAC and OGC API Records fit together?

**TOM:** They're complementary! STAC (SpatioTemporal Asset Catalogs) is specialized for Earth observation data. OGC API Records is more general. We use both:

**STAC for satellite imagery:**
```json
{
  "stac_version": "1.0.0",
  "type": "Feature",
  "id": "sentinel-2-image-20240315",
  "properties": {
    "datetime": "2024-03-15T10:30:00Z",
    "platform": "sentinel-2a",
    "cloud_cover": 15
  },
  "assets": {
    "visual": {
      "href": "https://storage.com/s2-visual.tif",
      "type": "image/tiff; application=geotiff; profile=cloud-optimized"
    }
  }
}
```

**OGC API Records for general datasets:**
```json
{
  "id": "parks-dataset",
  "type": "Feature",
  "properties": {
    "title": "National Parks",
    "type": "dataset",
    "themes": ["environment", "recreation"],
    "formats": ["GeoJSON", "GeoParquet"]
  },
  "links": [
    {
      "rel": "items",
      "href": "/collections/parks/items",
      "type": "application/geo+json"
    }
  ]
}
```

**HOST:** How do you implement search across these catalogs?

**TOM:** Elasticsearch backend with spatial indexing:

```python
@app.post("/search")
async def search(query: SearchQuery):
    # Build Elasticsearch query
    es_query = {
        "bool": {
            "must": [
                {"match": {"properties.title": query.text}} if query.text else None,
                {"geo_shape": {
                    "geometry": {
                        "shape": query.bbox,
                        "relation": "intersects"
                    }
                }} if query.bbox else None,
                {"range": {
                    "properties.datetime": {
                        "gte": query.start_date,
                        "lte": query.end_date
                    }
                }} if query.temporal else None
            ]
        }
    }
    
    results = await elasticsearch.search(es_query)
    return format_as_geojson(results)
```

This handles millions of items with millisecond response times!

## SEGMENT 5: Implementation Best Practices [21:00-25:00]

**HOST:** What are your best practices for implementing OGC APIs?

**TOM:** Five key principles:

**1. Use OpenAPI Specifications:**
Every OGC API should have an OpenAPI document. It's self-documenting and enables code generation:
```yaml
openapi: 3.0.0
paths:
  /collections/{collectionId}/items:
    get:
      parameters:
        - name: bbox
          in: query
          schema:
            type: array
```

**2. Implement Pagination Properly:**
Don't dump millions of features. Use cursor-based pagination:
```python
response["links"] = [
    {"rel": "next", "href": f"/items?cursor={next_cursor}"},
    {"rel": "prev", "href": f"/items?cursor={prev_cursor}"}
]
```

**3. Support Content Negotiation:**
Let clients choose their format:
```python
if "application/geo+json" in request.headers.get("Accept"):
    return geojson_response
elif "application/x-parquet" in request.headers.get("Accept"):
    return parquet_response
```

**4. Cache Aggressively:**
- Static metadata: Cache forever
- Feature collections: Cache with ETags
- Tiles: Cache at CDN edge

**5. Monitor Everything:**
Track response times, error rates, and usage patterns. We use:
- Prometheus for metrics
- Grafana for dashboards
- Sentry for error tracking

**HOST:** How do you handle authentication?

**TOM:** OAuth 2.0 with JWT tokens. The beauty is it's standard HTTP:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

For public data, no auth needed. For private data, the token contains permissions.

**HOST:** What about versioning?

**TOM:** URL versioning for major changes:
- `/v1/collections/parks/items` - Current version
- `/v2/collections/parks/items` - Next version

But the goal is to never break backward compatibility.

## OUTRO [25:00-26:00]

**HOST:** Tom, this has been incredibly practical. Final thoughts?

**TOM:** OGC APIs aren't just standards – they're a philosophy. Make geospatial data as easy to use as any other web API. When a JavaScript developer can query your spatial data in 5 minutes without reading documentation, you've succeeded.

**HOST:** Excellent perspective! Thank you, Tom.

**TOM:** My pleasure! Happy to help anyone implementing these standards.

**HOST:** Listeners, our show notes include OpenAPI templates and example implementations. Our final episode next week covers the future of geospatial technology – AI, digital twins, and quantum computing.

Until then, remember: the best API is the one developers actually want to use!

**[Music fades out]**

---

## Show Notes:

- OGC API Sandbox: [api.geohub-platform.com/ogc]
- OpenAPI Templates: [github.com/techmaven/ogc-api-templates]
- FastAPI Implementation: [github.com/techmaven/ogc-api-features-fastapi]
- OGC API Specifications: [ogcapi.ogc.org]
- Contact Tom: tom@techmaven-geo.com

## Key Endpoints Mentioned:
```
GET /                                    # Landing page
GET /conformance                        # Capabilities
GET /collections                        # List datasets
GET /collections/{id}                   # Dataset metadata
GET /collections/{id}/items            # Get features
GET /collections/{id}/items/{fid}      # Single feature
GET /collections/{id}/tiles/{z}/{x}/{y} # Map tiles
POST /search                            # Search catalog
```

## Implementation Checklist:
- [ ] OpenAPI specification
- [ ] Pagination support
- [ ] Content negotiation
- [ ] CRS handling
- [ ] Authentication/Authorization
- [ ] Caching strategy
- [ ] Monitoring/Logging
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] API documentation

## Performance Benchmarks:
- Features endpoint: < 200ms median response
- Tiles endpoint: < 50ms from CDN
- Search endpoint: < 100ms for 1M items
- 10M requests/day on single Cloud Function

## Next Episode:
"The Future of Geospatial: AI, Digital Twins, and Quantum Computing"