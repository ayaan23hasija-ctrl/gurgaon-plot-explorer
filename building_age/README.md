# DLF Phase 1 building-age pilot

This is a pilot for 100 geographically distributed original plot polygons. Source: Google Research Open Buildings 2.5D Temporal v1 (CC BY 4.0; Copernicus Sentinel-2 data), annual 2016–2023. See https://sites.research.google/gr/open-buildings/temporal/.

Run `pip install numpy rasterio shapely pyproj requests s2sphere`, then `python building_age/pilot.py --plots /path/to/original_phase1.geojson`. Omit --plots to attempt the same source the website uses. If the source is inaccessible, supply original georeferenced plot geometry. The script downloads matching public GCS manifests and reads intersecting raster windows, not the entire Indian dataset.

Results: CSV and JSON in building_age/output. Building presence is a model score, not a calibrated probability. A first-detection window does not establish the age of the current structure. Small or adjacent houses, geolocation drift, and demolition/rebuilds can be missed. No current status inferred after 2023. No values are automatically published on the live website. Check historical imagery for a sample of stable, changed, vacant and uncertain cases; tune thresholds before scaling.

The workflow can be run manually from GitHub Actions and creates a downloadable artifact on successful extraction.
