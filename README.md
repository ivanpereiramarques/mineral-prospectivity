# Mineral Prospectivity

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077982.svg)](https://doi.org/10.5281/zenodo.25077982)

[Português (Brasil)](README.pt-BR.md)

Map relative mineral favourability using a binary Random Forest, geophysical predictors, optional terrain and Landsat variables, and occurrence or binary reference points.

## Run in the Code Editor

Open a new script in your personal Earth Engine Code Editor and select your own registered Cloud project. Paste the complete contents of [src/app.js](src/app.js) and click **Run**. English is the default. The language selector offers Brazilian Portuguese. Confirming a language change starts a fresh session. Save samples and downloads first.

1. Choose **Load the specified raster and points** to use the prefilled public Mato Grosso do Sul geophysical raster and iron occurrence table. For your own study, replace the IDs or import CSV/GeoJSON points.
2. Confirm band aliases and units, predictor ratios, study area and processing grid. Choose binary point labels or occurrences with buffered pseudo-absences. Set validation, seed and threshold.
3. Click **Prepare predictors and train**. Inspect the common coverage, sample counts, variable importance, confusion matrix and threshold curve. Export the numeric score, sample provenance and configuration.

For a numeric GeoTIFF with embedded NoData, choose **GeoTIFF with NoData → Drive** for the required file or tile, then start the task under **Tasks → Run** in the Code Editor. The task uses the same Float32 pixels and aligned grid and writes `-9999` into the TIFF metadata. The direct download uses the same missing-pixel value. For an existing direct download, `gdal_translate -a_nodata -9999 input.tif output.tif` writes a tagged copy.

## Methods and outputs

The original RF uses class 1 from MULTIPROBABILITY. Negative references can be supplied or sampled outside buffers around all occurrences on valid predictor pixels. The fit excludes validation samples. Splits may be stratified, spatial or disabled. Threshold curves describe the chosen sampling design. The score expresses relative favourability and would require independent calibration to estimate deposit probability.

The original training example reads `projects/projetos-sgb-cprm/assets/MS/CompGeof1` and `projects/projetos-sgb-cprm/assets/MS/Ferro` directly when you load it. Raster band aliases for the recognised source are b1 ASA, b2 SUSC, b3 CT, b4 K, b5 TH and b6 U. Review these assumptions against survey metadata. Both assets grant public read access in Earth Engine. You can train on them from your own registered project without an individual access request. Terms for redistributing copies of the data still require review.

## Local review

The personal edition is `0.1.0`. The original snapshot identifies itself as version 1.2. The source archive, its SHA-256 and the dataset inventory are documented in [Methods and provenance](docs/methods.md). To repeat the offline comparison, run `node --test tests/methods.cjs` from this directory. The personal-project test confirmed coordinate selection, the six-band MS raster, 492 occurrence points and one exported score tile. The locally tagged copy preserved every score.

## Author and citation

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). The research scripts originated in his doctorate at the Instituto de Geociências, Universidade de São Paulo. Cite the software and the thesis separately when appropriate. The application code is licensed under the GNU General Public License, version 3 only (SPDX `GPL-3.0-only`). External datasets retain their respective terms of use. [License](LICENSE) [Software citation](CITATION.cff) · [Doctoral thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Cite version 0.1.0 using its [Zenodo DOI](https://doi.org/10.5281/zenodo.25077983).
