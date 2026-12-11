# Mineral Prospectivity · methods and provenance

## Source record

| Item | Value |
| --- | --- |
| Original | [Code Editor snapshot](https://code.earthengine.google.com/325019e91739b30d470b5f907eb0cf26) |
| Author and upstream version | Ivan Pereira Marques, 1.2 |
| Source file | [Original exported text](../originals/325019e91739b30d470b5f907eb0cf26.txt) |
| SHA-256 of exported bytes | `eb22e21dfdec8971006d9552898a0ccea59c6ec660a6d299b6682d669fb9f755` |
| Personal entry point | [src/app.js](../src/app.js) |

The snapshot was exported using **Get Link → Manage Links → Download**. Its original file retains the generated map position, comments and line endings. The working copy uses the application's own map centre. Each project carries its own dictionaries and source. Personal interface changes cover titles, colours, language selection, editable parameters, messages, legends and app-authored chart labels. Processing identifiers, band IDs and interchange field names remain stable so existing inputs can be reused.

## Method and data products

The original RF uses class 1 from MULTIPROBABILITY. Negative references can be supplied or sampled outside buffers around all occurrences on valid predictor pixels. The fit excludes validation samples. Splits may be stratified, spatial or disabled. Threshold curves describe the chosen sampling design. The score expresses relative favourability and would require independent calibration to estimate deposit probability.

## Collections and assets

- `LANDSAT/LC08/C02/T1_L2` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC08_C02_T1_L2)
- `LANDSAT/LC09/C02/T1_L2` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/LANDSAT_LC09_C02_T1_L2)
- `USGS/SRTMGL1_003` · [Catalog record](https://developers.google.com/earth-engine/datasets/catalog/USGS_SRTMGL1_003)

The two institutional asset IDs below are the original training example. The interface fills both fields at startup. Reading begins on a load action. Raster band aliases for the recognised source are b1 ASA, b2 SUSC, b3 CT, b4 K, b5 TH and b6 U. Review these assumptions against survey metadata. The Code Editor uses the visitor's selected project for computation. Terms for redistributing copies of the data still require review.

| Institutional input | Asset ID |
| --- | --- |
| Multiband geophysical raster | `projects/projetos-sgb-cprm/assets/MS/CompGeof1` |
| Iron occurrences, MS | `projects/projetos-sgb-cprm/assets/MS/Ferro` |

On 11 December 2026, `ee.data.getAssetAcl` returned `all_users_can_read = true` for each asset in the table. Visitors can load both by their exact IDs without an individual grant. The personal-project test loaded six raster bands and 492 iron occurrences. The original six-band alias preset is selected for the named raster. For a copy at another asset path, assign the corresponding band aliases before using the preset ratios.

## Execution and verification

The scripts use the Earth Engine Code Editor UI and generate on-demand download links. The active request project comes from the execution environment. No service-account key or fixed request project is part of the entry point.

Offline comparisons exercised the following cases against the archived snapshot. Binary threshold metrics at 0, 0.5 and 1, geophysical ratio parsing and CSV point input. The interface was also initialised in both languages with local widget doubles. The separate Code Editor test on a personal project trained the model and exported a score tile using the MS example.

The original research context is described by Marques (2023). [USP thesis](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)
