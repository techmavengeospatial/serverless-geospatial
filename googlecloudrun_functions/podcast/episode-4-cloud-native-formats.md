# Podcast Episode 4: "Cloud-Native Geospatial Formats: GeoParquet, PMTiles, and the Future of Spatial Data"

**Duration:** 27 minutes  
**Host:** Jordan Bess, Tech Maven Geospatial  
**Guest:** Dr. Sarah Kim, Data Format Specialist  
**Format:** Technical Discussion

---

## INTRO [0:00-1:30]

**[Data processing sounds, then music]**

**HOST:** Welcome back to Cloud Native Geo! I'm Jordan Bess, and today we're talking about something that might sound boring but is actually revolutionary: file formats. Specifically, cloud-native geospatial formats that are changing how we store, serve, and process spatial data.

Joining me is Dr. Sarah Kim, our data format specialist who's been instrumental in implementing GeoParquet, PMTiles, and Cloud Optimized GeoTIFFs in production. Sarah, welcome!

**DR. KIM:** Thanks Jordan! I promise to make file formats exciting – they're the unsung heroes of the geospatial revolution.

**HOST:** Sarah, you've written that "the right data format can make the difference between a query taking 30 seconds or 30 milliseconds." That's a bold claim!

**DR. KIM:** And I stand by it! Traditional formats like Shapefiles and regular GeoTIFFs were designed for desktop GIS. Cloud-native formats are designed for the internet age – parallel processing, partial reads, and infinite scalability.

## SEGMENT 1: The Problem with Traditional Formats [1:30-6:00]

**HOST:** Let's start with why traditional formats are problematic in the cloud.

**DR. KIM:** Take the humble Shapefile – it's been around since the 1990s. Great format for its time, but it has serious limitations:

- **Multiple files:** .shp, .dbf, .shx, .prj – lose one, lose everything
- **2GB size limit:** Laughably small for modern datasets
- **No spatial indexing:** Every query scans the entire file
- **Column name limits:** 10 characters? Really?
- **Sequential reads:** Can't efficiently read just part of the file

**HOST:** And GeoTIFFs?

**DR. KIM:** Regular GeoTIFFs are even worse for cloud storage. To read a small area, you might need to download gigabytes. Imagine serving aerial imagery for just one city block – with traditional GeoTIFF, you'd download the entire city!

**HOST:** So what makes a format "cloud-native"?

**DR. KIM:** Four key principles:

1. **HTTP Range Requests:** Read specific byte ranges without downloading the entire file
2. **Internal Organization:** Data structured for efficient partial reads
3. **Metadata Separation:** Know what's in the file without reading it all
4. **Parallel Processing:** Multiple processes can read different parts simultaneously

Think of it like the difference between a filing cabinet and a library. Traditional formats are filing cabinets – you open the drawer and rifle through everything. Cloud-native formats are like libraries with card catalogs – you know exactly where to find what you need.

## SEGMENT 2: GeoParquet Deep Dive [6:00-11:00]

**HOST:** Let's dive into GeoParquet. What makes it special?

**DR. KIM:** GeoParquet is Apache Parquet with geospatial extensions. Parquet is columnar storage – data is organized by column, not row. This is transformative for analytics.

**Example:** You have a dataset with 1 million features and 50 attributes. Traditional row storage reads all 50 attributes even if you only need 2. GeoParquet reads just those 2 columns – that's 25x less data!

**HOST:** How does this work in practice?

**DR. KIM:** Here's a real example from our logistics client:

```python
# Traditional PostGIS query - 8 seconds
SELECT COUNT(*) FROM deliveries 
WHERE ST_Within(geometry, region) 
AND delivery_date > '2024-01-01'

# Same query on GeoParquet - 0.3 seconds
import geopandas as gpd
gdf = gpd.read_parquet('deliveries.parquet',
                       columns=['geometry', 'delivery_date'])
result = gdf[gdf.within(region) & (gdf.delivery_date > '2024-01-01')]
```

**HOST:** That's impressive! What about file sizes?

**DR. KIM:** GeoParquet uses dictionary encoding, run-length encoding, and compression. We typically see 70-90% size reduction compared to Shapefiles. A 1GB Shapefile becomes a 100MB GeoParquet file, and queries run faster!

**HOST:** Any limitations?

**DR. KIM:** GeoParquet isn't great for editing – it's optimized for read-heavy analytics. For transactional workloads, stick with PostGIS. But for data warehousing, analysis, and distribution? GeoParquet is unbeatable.

## SEGMENT 3: PMTiles for Web Mapping [11:00-16:00]

**HOST:** Now let's talk about PMTiles. This format seems to be everywhere suddenly.

**DR. KIM:** PMTiles solves a specific problem beautifully: serving map tiles without a tile server. It's a single-file archive of millions of map tiles that can be served from any static file host.

**HOST:** No more tile servers? How does that work?

**DR. KIM:** The magic is in the file structure:
1. **Header:** Contains metadata and root directory
2. **Directory:** Hierarchical index of all tiles
3. **Tile Data:** The actual tile content
4. **Metadata:** Attribution, layer information, etc.

When your map requests zoom 14, tile x:1234, y:5678, the client:
1. Reads the header (one request)
2. Looks up the tile location in the directory
3. Makes a range request for just that tile

Three HTTP requests for any tile, regardless of the archive size!

**HOST:** We use PMTiles in our Maui field app. What was the impact?

**DR. KIM:** Dramatic cost reduction! Before PMTiles:
- **Tile server:** $500/month for EC2 instances
- **Database:** $300/month for tile storage
- **CDN:** $200/month for cache
- **Total:** $1,000/month

After PMTiles:
- **S3 Storage:** $50/month for static files
- **CloudFront CDN:** $30/month
- **Total:** $80/month

That's 92% cost reduction, plus the maps load faster because there's no server processing!

**HOST:** How big can PMTiles archives get?

**DR. KIM:** We've tested up to 100GB archives with billions of tiles. The format supports up to 2^59 tiles – more than you'll ever need. Our entire Maui basemap, zoom 0-18, is just 8GB.

## SEGMENT 4: Cloud Optimized GeoTIFF [16:00-21:00]

**HOST:** Let's talk about Cloud Optimized GeoTIFF (COG). How does it improve on regular GeoTIFF?

**DR. KIM:** COG adds two crucial features:
1. **Internal tiling:** The image is divided into chunks
2. **Overview levels:** Pre-computed lower resolutions

This enables efficient partial reads. Want to display a thumbnail? Read the overview. Need full resolution for a specific area? Read just those tiles.

**HOST:** Can you give us a real-world example?

**DR. KIM:** Sure! We process drone imagery for agriculture. A typical orthophoto is 20GB. With regular GeoTIFF:

```python
# This downloads the entire 20GB file!
from rasterio import open
with open('/vsicurl/https://storage.com/huge-image.tif') as src:
    # Extract 256x256 area
    window = Window(1000, 1000, 256, 256)
    data = src.read(window=window)  # 20GB download for 256 pixels!
```

With COG:
```python
# This downloads only the needed tiles - about 100KB!
with open('/vsicurl/https://storage.com/huge-image-cog.tif') as src:
    window = Window(1000, 1000, 256, 256)
    data = src.read(window=window)  # 100KB download!
```

**HOST:** That's a 200,000x difference!

**DR. KIM:** Exactly! COG enables web-based imagery analysis that was impossible before. Our agricultural clients can inspect individual plants across thousand-acre farms without downloading terabytes.

**HOST:** How do you create COGs?

**DR. KIM:** GDAL makes it easy:
```bash
gdal_translate input.tif output_cog.tif \
  -co TILED=YES \
  -co COMPRESS=DEFLATE \
  -co OVERVIEWS=IGNORE_EXISTING \
  -co BLOCKXSIZE=512 \
  -co BLOCKYSIZE=512
```

The key is choosing the right tile size and compression for your use case.

## SEGMENT 5: Emerging Formats and Future [21:00-26:00]

**HOST:** What other formats should we watch?

**DR. KIM:** Several exciting developments:

**FlatGeobuf:** Streaming-capable vector format with spatial indexing. Perfect for real-time data feeds.

**Zarr:** Multi-dimensional arrays for scientific data. Imagine COG but for climate models, time-series satellite data.

**COPC (Cloud Optimized Point Clouds):** Like COG but for LIDAR data. Stream billions of points efficiently.

**GeoArrow:** Apache Arrow with geospatial types. Enables zero-copy data sharing between processes.

**HOST:** How do you choose the right format?

**DR. KIM:** It depends on your use case:

- **Analytics:** GeoParquet
- **Web maps:** PMTiles
- **Imagery:** Cloud Optimized GeoTIFF
- **Point clouds:** COPC
- **Streaming:** FlatGeobuf
- **Scientific data:** Zarr
- **Data exchange:** GeoJSON (still!)

**HOST:** What about STAC (SpatioTemporal Asset Catalogs)?

**DR. KIM:** STAC isn't a data format – it's a cataloging standard. It describes where to find data and what's in it. We use STAC to index all our cloud-native formats. Think of it as Google for geospatial data.

**HOST:** Where is this all heading?

**DR. KIM:** Three trends:

1. **Format Convergence:** Fewer, better formats instead of hundreds of proprietary ones
2. **Compute-Storage Separation:** Formats optimized for object storage and serverless processing
3. **AI-Ready Formats:** Structures optimized for machine learning workflows

The future is about data that moves at the speed of thought, processes at cloud scale, and costs almost nothing to store.

## OUTRO [26:00-27:00]

**HOST:** Sarah, this has been incredibly enlightening. Any final advice?

**DR. KIM:** Don't be afraid to migrate! Yes, converting terabytes of Shapefiles to GeoParquet takes time, but the ROI is immediate. Start with your most-queried datasets and work from there.

**HOST:** Excellent advice! Thank you for joining us, Sarah.

**DR. KIM:** My pleasure! Happy to help anyone optimize their spatial data stack.

**HOST:** Listeners, check our show notes for format conversion scripts and benchmarks. Next episode, we're exploring OGC API Standards and how they're making geospatial services truly interoperable.

Remember: friends don't let friends use Shapefiles in production!

**[Music fades out]**

---

## Show Notes:

- Format Comparison Tool: [geohub-platform.com/format-analyzer]
- Conversion Scripts: [github.com/techmaven/cloud-native-geo-formats]
- GeoParquet Specification: [geoparquet.org]
- PMTiles Viewer: [protomaps.com/pmtiles]
- COG Validator: [cogeo.org/validator]
- Contact Sarah: sarah@techmaven-geo.com

## Benchmarks Mentioned:
- Shapefile → GeoParquet: 70-90% size reduction, 10-30x query speedup
- Regular TIFF → COG: 1000-200,000x reduction in data transfer
- Tile Server → PMTiles: 92% cost reduction
- Row storage → Columnar: 25x reduction in data scanned

## Format Conversion Commands:
```bash
# Shapefile to GeoParquet
ogr2ogr output.parquet input.shp -f Parquet

# Create COG
gdal_translate input.tif output_cog.tif -of COG

# Generate PMTiles
tippecanoe -o output.pmtiles input.geojson --force
```

## Next Episode:
"OGC APIs: Building Interoperable Geospatial Services"