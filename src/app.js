// Mineral Prospectivity | Ivan Pereira Marques | Google Earth Engine Code Editor
// Paste this complete file into a new personal script. No external modules are required.
var ENGLISH = {
  "GeoTIFF com NoData → Drive": "GeoTIFF with NoData → Drive",
  "Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.": "Open Tasks and click Run to save the GeoTIFF to your Drive.",
  "Falha ao preparar a exportação: ": "Could not prepare the export: ",
  "Selecione uma área para começar.": "Select an area to begin.",
  "Geofísica, relevo e imagens · Random Forest\nIvan Pereira Marques": "Geophysics, terrain and imagery · Random Forest\nIvan Pereira Marques",
  "1. Área de estudo (abrir/fechar)": "1. Study area (expand/collapse)",
  "1. Escolha a área": "1. Choose the study area",
  "Desenhe uma única área. No polígono, dê duplo clique para terminar.": "Draw one area. Double-click to finish a polygon.",
  "Clique em Preparar variáveis e treinar.": "Click Prepare predictors and train.",
  "Área de recorte": "Clip area",
  "Desenhe no mapa e depois clique em Preparar variáveis e treinar.": "Draw on the map, then click Prepare predictors and train.",
  "Área desenhada selecionada.": "Drawn area selected.",
  "Retângulo": "Rectangle",
  "Polígono": "Polygon",
  "Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.": "Or enter WGS84 bounds. West must be less than east and south less than north. Use negative coordinates for west and south.",
  "Longitude oeste": "Western longitude",
  "Longitude leste": "Eastern longitude",
  "Latitude sul": "Southern latitude",
  "Latitude norte": "Northern latitude",
  "Campos alterados: clique em Usar coordenadas.": "Coordinates changed. Click Use coordinates.",
  "Oeste / Leste (longitude)": "West / east (longitude)",
  "Sul / Norte (latitude)": "South / north (latitude)",
  "Usar coordenadas": "Use coordinates",
  "Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 80°S e 84°N, sem cruzar o antimeridiano.": "Check the coordinates. West must be less than east and south less than north. Keep the area between 80°S and 84°N on one side of the antimeridian.",
  "Retângulo por coordenadas selecionado.": "Rectangle selected from coordinates.",
  "Anel inválido.": "Invalid polygon ring.",
  "Use longitude/latitude em WGS84, com latitude entre -80 e 84. Exporte o arquivo para EPSG:4326 no QGIS.": "Use WGS84 longitude/latitude between 80°S and 84°N. In QGIS export to EPSG:4326.",
  "Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.": "This input accepts up to 10,000 vertices. Simplify a copy in QGIS or use an asset.",
  "Cada anel precisa de pelo menos três vértices distintos.": "Each ring needs at least three distinct vertices.",
  "Polígono vazio.": "Empty polygon.",
  "GeoJSON vazio ou inválido.": "Empty or invalid GeoJSON.",
  "GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.": "The GeoJSON uses a CRS other than WGS84. Export it again in EPSG:4326.",
  "FeatureCollection sem features.": "The FeatureCollection contains no features.",
  "MultiPolygon inválido.": "Invalid MultiPolygon.",
  "Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.": "Use a Polygon or MultiPolygon as a geometry, Feature or FeatureCollection. Points and lines cannot define a clip area.",
  "Nenhum polígono encontrado.": "No polygons found.",
  "Esta versão não aceita áreas que cruzam o antimeridiano.": "Select an area on one side of the antimeridian.",
  "Informe pares longitude,latitude. São necessários pelo menos três vértices.": "Enter longitude,latitude pairs with at least three vertices.",
  "Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.": "Invalid list. Use two columns of decimal degrees. Omit IDs and elevations.",
  "Validando ": "Checking ",
  "Importação não concluída.": "Import incomplete.",
  "Não foi possível usar o limite: ": "Could not use the boundary: ",
  "área vazia ou inválida": "empty or invalid area",
  ". Confira a geometria e, para Assets, as permissões.": ". Check the geometry and the asset permissions.",
  "Não foi possível carregar o contorno: ": "Could not load the footprint: ",
  "geometria vazia": "empty geometry",
  "Limite importado": "Imported boundary",
  "Limite carregado. Confira no mapa e clique em Preparar variáveis e treinar.": "Boundary loaded. Check the map and click Prepare predictors and train.",
  "Entrada alterada: clique no botão de importar correspondente.": "Input changed. Click the corresponding import button.",
  "Importar limite: GeoJSON, vértices ou Asset": "Import a boundary from GeoJSON, vertices or an asset",
  "GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.": "In QGIS, choose Export → Save Features As… → GeoJSON, CRS EPSG:4326. Open the file as text and paste it below. Multiple features and holes are supported.",
  "Cole o conteúdo do GeoJSON aqui": "Paste GeoJSON here",
  "Importar GeoJSON": "Import GeoJSON",
  "Texto muito grande. Use um Asset ou simplifique uma cópia.": "Text exceeds the size limit. Use an asset or simplify a copy.",
  "GeoJSON não importado: ": "Could not import GeoJSON: ",
  "Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.": "Enter vertices in boundary order as longitude,latitude pairs separated by semicolons. Use decimal points. Use GeoJSON for polygons with holes.",
  "Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.": "You can paste two spreadsheet columns (longitude and latitude). If the browser removes line breaks, separate pairs with semicolons. The ring closes automatically.",
  "Importar vértices": "Import vertices",
  "Lista de vértices": "Vertex list",
  "Lista não importada: ": "Could not import the list: ",
  "SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.": "For a shapefile already uploaded to Earth Engine, enter its polygon table asset ID. A published app needs read access to that asset.",
  "projects/seu-projeto/assets/seu_limite": "projects/your-project/assets/boundary",
  "Usar Asset de polígonos": "Use polygon asset",
  "Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.": "Enter the asset ID. Browser URLs and local file paths are unsupported here.",
  "Verificando a tabela do Asset…": "Checking the table asset…",
  "Asset indisponível: ": "Asset unavailable: ",
  "Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.": "Use a nonempty table containing only Polygon or MultiPolygon geometries.",
  "Asset de polígonos": "Polygon asset",
  "Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.": "To use a .shp or .zip file, convert it to GeoJSON or import the shapefile into Earth Engine Assets.",
  "Fórmula vazia ou maior que 500 caracteres.": "Formula is empty or exceeds 500 characters.",
  "Constante inválida.": "Invalid constant.",
  "Símbolo não aceito: ": "Unsupported symbol: ",
  ". Para potência, use pow(A,2).": ". For powers, use pow(A,2).",
  "Esperado \"": "Expected \"",
  "\" na fórmula.": "\" in the formula.",
  "Função não permitida: ": "Unsupported function: ",
  "Banda indisponível: ": "Unavailable band: ",
  ". Use os nomes mostrados para o sensor.": ". Use the band names shown for the sensor.",
  "Número, banda ou parêntese esperado.": "Expected a number, band or parenthesis.",
  "Há termos extras na fórmula. Use * para multiplicação.": "Unexpected terms in the formula. Use * for multiplication.",
  "A fórmula deve usar ao menos uma banda.": "The formula must use at least one band.",
  "Informe um ID de Asset ou um link do GEE contendo ?asset=...": "Enter an asset ID or an Earth Engine link containing ?asset=...",
  ": inteiro entre ": ": enter an integer between ",
  " e ": " and ",
  "2. Geofísica e outros rasters": "2. Geophysics and other rasters",
  "Adicione Assets de imagens com qualquer quantidade de bandas (até 64 variáveis finais). Nomeie cada banda com um código único para usar nas razões. Os dados precisam estar compartilhados com o App.": "Add image assets with up to 64 final predictors. Give each band a unique code to use in ratios. The execution identity must have read access.",
  "Até 8 Assets raster nesta interface.": "Up to eight raster assets are supported.",
  "Usar fonte ": "Use source ",
  "ID ou link do Asset raster": "Raster asset ID or link",
  "Recarregue a fonte 1 para atualizar o limite.": "Reload source 1 to update its boundary.",
  "Carregar bandas da fonte ": "Load bands from source ",
  "Lendo bandas…": "Reading bands…",
  "Asset não carregado: ": "Could not load asset: ",
  "sem bandas": "no bands",
  "Mais de 128 bandas na fonte. Prepare um subconjunto como Asset.": "Source contains more than 128 bands. Prepare a subset as a separate asset.",
  "Amplitude do sinal analítico": "Analytic signal amplitude",
  "Suscetibilidade magnética": "Magnetic susceptibility",
  "Contagem total": "Total count",
  "Potássio": "Potassium",
  "Tório equivalente": "Equivalent thorium",
  "Urânio equivalente": "Equivalent uranium",
  " — incluir no modelo": " — include in model",
  "Código: K, TH, MAG...": "Code, e.g. K, TH, MAG",
  "O que representa / unidade": "Description / units",
  " bandas. Confirme os significados e unidades; nomes não transformam valores.": " bands. Confirm their meanings and units. Naming a band does not convert its values.",
  "Carregue a fonte geofísica 1 primeiro.": "Load geophysical source 1 first.",
  "Contorno do Asset geofísico 1 (máscara válida conferida no modelo)": "Footprint of geophysical asset 1 (the model checks its valid mask)",
  "Adicionar outro Asset raster": "Add another raster asset",
  "Usar limite da geofísica 1 como área": "Use the footprint of geophysical source 1",
  "O contorno do Asset pode incluir bordas sem dados. O mapa final respeita a interseção das máscaras das variáveis escolhidas. Uma área personalizada pode ser desenhada/importada na seção 1.": "The footprint may contain NoData margins. The final map uses the intersection of the selected predictor masks. Draw or import a custom boundary in section 1.",
  "Valor adicional a tratar como NoData nos rasters externos (vazio = só máscara do Asset)": "Additional NoData value for external rasters (leave blank to use only the asset mask)",
  "3. Razões e variáveis derivadas": "3. Ratios and derived predictors",
  "Use os códigos das bandas acima, mesmo se a banda não estiver marcada para entrar isoladamente. Exemplos: K/TH, K/U, TH/U. Não misture unidades sem justificativa.": "Use the band codes above, including bands excluded as standalone predictors. Examples include K/TH, K/U and TH/U. Combining units requires a scientific rationale.",
  "Até 20 expressões nesta interface.": "Up to 20 expressions are supported.",
  "Incluir esta variável": "Include this predictor",
  "Nome único da variável": "Unique predictor name",
  "Ex.: K/TH": "e.g. K/TH",
  "Adicionar expressão": "Add expression",
  "Mascarar divisores com módulo ≤": "Mask divisors with absolute value ≤",
  "Exigir denominadores positivos nas divisões": "Require positive denominators",
  "Para razões radiométricas, denominadores positivos são uma precaução útil. Para expressões envolvendo campos magnéticos com sinal, avalie desmarcar essa opção.": "Positive denominators can be appropriate for radiometric ratios. For signed magnetic fields, consider disabling this option.",
  "4. Relevo e Landsat (opcionais)": "4. Terrain and Landsat (optional)",
  "Elevação SRTM": "SRTM elevation",
  "Declividade SRTM": "SRTM slope",
  "Incluir Landsat": "Include Landsat",
  "Desligue Landsat quando vegetação, agricultura ou uso do solo confundirem a resposta geológica. Desligue SRTM para áreas fora de sua cobertura.": "Disable Landsat if vegetation, agriculture or land use obscure the geological response. Disable SRTM outside its coverage.",
  "Data inicial (AAAA-MM-DD)": "Start date (YYYY-MM-DD)",
  "Data final inclusiva": "End date (inclusive)",
  "Máximo de nuvens da cena (%)": "Maximum scene cloud cover (%)",
  "LS_RED_BLUE — razão ferruginosa": "LS_RED_BLUE — ferruginous surface ratio",
  "LS_SWIR1_SWIR2 — contraste SWIR": "LS_SWIR1_SWIR2 — SWIR contrast",
  "Reflectância de superfície, máscara QA_PIXEL + QA_RADSAT e mediana temporal. Índices calculados após a mediana. Reamostragem: vizinho mais próximo. Não há aumento da resolução real da geofísica.": "Surface reflectance with QA_PIXEL and QA_RADSAT masks, composited by temporal median. Indices are calculated after the median. Nearest-neighbour resampling preserves the underlying detail of the geophysics.",
  "5. Ocorrências e pontos de referência": "5. Occurrences and reference points",
  "Padrão: ferro do MS. Aceita somente Point, em WGS84 para textos. Use a tabela de ocorrências completa, não um raster. O modo 0/1 não gera pseudoausências.": "The example uses iron occurrences in Mato Grosso do Sul. Supply Point features in WGS84 for pasted data. Use the full occurrence table. Binary 0/1 mode uses your supplied negatives and generates no pseudo-absences.",
  "Recarregue os pontos após editar a entrada.": "Reload the points after editing the input.",
  "Asset de pontos": "Point asset",
  "GeoJSON colado": "Pasted GeoJSON",
  "Tabela CSV colada": "Pasted CSV table",
  "Todos são ocorrências (classe 1)": "All points are occurrences (class 1)",
  "Campo binário: 0 e 1": "Binary field with 0 and 1",
  "Cole GeoJSON ou CSV: longitude,latitude,Class": "Paste GeoJSON or CSV with longitude,latitude,Class",
  "Campo 0/1 (ignorado se todos forem ocorrências)": "Binary field (ignored when all points are occurrences)",
  "CSV com cabeçalho longitude,latitude (ou lon,lat; x,y); aceita vírgula, ponto e vírgula ou tabulação. Use ponto decimal, ou vírgula decimal com separador ponto e vírgula. Se as quebras de linha desaparecerem ao colar, separe os registros com | (ex.: lon,lat|-55,-20|-54,-21). Máximo: 5.000 pontos. Para SHP, envie aos Assets ou converta para GeoJSON. Não é um upload direto de arquivo.": "Use a CSV header with longitude,latitude (or lon,lat or x,y). Commas, semicolons and tabs are supported. Use decimal points, or decimal commas with semicolon-separated fields. If pasting removes newlines, separate records with | (e.g. lon,lat|-55,-20|-54,-21). Maximum 5,000 points. Upload a shapefile as an asset or convert it to GeoJSON before pasting.",
  "CSV com aspas não fechadas.": "Unclosed quote in CSV.",
  "CSV: inclua cabeçalho e ao menos um ponto.": "Include a CSV header and at least one point.",
  "CSV: cabeçalhos duplicados.": "Duplicate CSV headers.",
  "CSV: faltam longitude/latitude ou lon/lat.": "CSV requires longitude/latitude or lon/lat.",
  "CSV: número de colunas incorreto na linha ": "Incorrect number of CSV columns on line ",
  "Use FeatureCollection de 1 a 5.000 pontos.": "Use a FeatureCollection with 1 to 5,000 points.",
  "Reexporte pontos para WGS84 EPSG:4326.": "Export points again in WGS84 / EPSG:4326.",
  "Feição ": "Feature ",
  ": somente Point.": ": only Point is supported.",
  "Coordenadas inválidas no ponto ": "Invalid coordinates at point ",
  "Campo ": "Field ",
  " ausente no ponto ": " missing at point ",
  "Classe deve ser 0 ou 1.": "Class must be 0 or 1.",
  "Campo": "Field",
  "Informe o nome do campo binário.": "Enter the binary field name.",
  "Texto grande demais. Use Asset.": "Text too large. Use an asset.",
  "Conferindo geometria e classes…": "Checking geometries and classes…",
  "Não foi possível carregar: ": "Could not load: ",
  "Use uma tabela de até 5.000 feições Point.": "Use a table of up to 5,000 Point features.",
  "O campo binário deve conter 0 ou 1 em todos os pontos.": "The binary field must contain 0 or 1 for every point.",
  " pontos carregados. ": " points loaded. ",
  "Rótulos 0/1 fornecidos.": "Using the supplied 0/1 labels.",
  "Todos tratados como ocorrências.": "Treating all points as occurrences.",
  "Ocorrências carregadas": "Loaded occurrences",
  "Carregar / substituir pontos": "Load / replace points",
  "6. Grade, pseudoausências e validação": "6. Grid, pseudo-absences and validation",
  "Pixel de processamento e saída (m; ≥30)": "Processing and output pixel size (m, ≥30)",
  "A resolução deve respeitar o levantamento de menor detalhe. 100 m é apenas o padrão inicial. Área até 250.000 km²; projeção UTM local ou global equivalente para áreas largas.": "Match pixel size to the coarsest survey. The initial setting is 100 m. Areas up to 250,000 km² use local UTM or a global equal-area projection for wider extents.",
  "Pseudoausências por presença válida": "Pseudo-absences per valid presence",
  "Distância de exclusão das ocorrências (m)": "Occurrence exclusion distance (m)",
  "Pseudoausências são pixels amostrados da cobertura válida fora do buffer de TODAS as ocorrências na área. A validação é condicionada a esse desenho, não um teste cego de descobertas. Em modo 0/1, razão e buffer não são usados.": "Pseudo-absences are sampled from valid pixels outside the buffer of ALL occurrences in the area. Validation is conditional on this sampling design. In binary 0/1 mode the ratio and buffer are unused.",
  "Estratificada por classe — exploratória": "Stratified by class — exploratory",
  "Blocos espaciais": "Spatial blocks",
  "Sem validação — 100% treino": "No validation — 100% training",
  "Percentual de treino (nas duas classes; aproximado por blocos)": "Training percentage for both classes (approximate for blocks)",
  "Lado dos blocos espaciais (m)": "Spatial block side length (m)",
  "Estratificada: mesma proporção por classe, ao menos 3 pixels de treino e 1 de validação. Blocos: um bloco nunca aparece nos dois conjuntos; sem faixa de separação entre blocos. Sem validação: nenhuma métrica de teste é apresentada.": "Stratification uses the same fraction per class with at least 3 training pixels and 1 validation pixel. A spatial block belongs to one set only. Adjacent blocks have no separation buffer. Disabling validation omits test metrics.",
  "Árvores Random Forest": "Random Forest trees",
  "Semente": "Seed",
  "Limiar de avaliação e camada binária (0–1)": "Evaluation and binary map threshold (0–1)",
  "7. Modelar e interpretar": "7. Model and interpret",
  "Preparar variáveis e treinar": "Prepare predictors and train",
  "O escore é a resposta RF da classe 1 frente às pseudoausências/referências escolhidas. Não é probabilidade calibrada de existir um depósito. Não há distância às próprias ocorrências como variável preditora.": "The score gives the RF response for class 1 against the chosen negative references or pseudo-absences. Estimating deposit probability requires calibration. Distance to the occurrence points is excluded from the predictors.",
  "Turbo — vermelho alto": "Turbo — red at high values",
  "Geosoft — estilo arco-íris": "Geosoft — rainbow style",
  "Azul–amarelo–vermelho": "Blue–yellow–red",
  "Rampa do escore (0 baixo → 1 alto)": "Score colour ramp (0 low → 1 high)",
  "A prévia acompanha o nível de zoom e pode diferir do raster na grade de análise. Para comparar valores em escala fixa, use o GeoTIFF.": "Preview depends on map zoom and may differ from the analysis-grid raster. Use the GeoTIFF for fixed-scale comparisons.",
  "Turbo amostrada; Geosoft é uma aproximação visual do arco-íris, não uma tabela proprietária exata. Mudar a rampa não retreina o modelo.": "Turbo is sampled. The Geosoft-style ramp approximates the rainbow appearance. Changing the ramp updates the display only.",
  "Favorabilidade RF · 0 → 1 (classe mineralizada)": "RF favourability · 0 → 1 (mineralised class)",
  "Carregue a geofísica e use seu limite, ou selecione outra área.": "Load the geophysics and use its footprint, or select another area.",
  "Carregue os pontos na seção 5.": "Load the points in section 5.",
  "Limiar entre 0 e 1.": "Enter a threshold between 0 and 1.",
  "Epsilon positivo.": "Epsilon must be positive.",
  "NoData inválido.": "Invalid NoData value.",
  "Razão de pseudoausências": "Pseudo-absence ratio",
  "Buffer entre 0 e 50.000 m.": "Use a buffer between 0 and 50,000 m.",
  "Bloco espacial": "Spatial block",
  "Carregue ou desative a fonte ": "Load or disable source ",
  "Código inválido na banda ": "Invalid code for band ",
  ". Use letras, números e _.": ". Use letters, numbers and underscores.",
  "Código duplicado ou reservado: ": "Duplicate or reserved code: ",
  "Nome da derivada inválido, repetido ou reservado: ": "Invalid, duplicate or reserved derived predictor name: ",
  "Elevação (m)": "Elevation (m)",
  "Declividade (graus)": "Slope (degrees)",
  "Marque ao menos uma variável Landsat ou desative o grupo.": "Select at least one Landsat variable or disable Landsat.",
  "Landsat: datas válidas, período até 10 anos.": "Enter valid Landsat dates spanning up to ten years.",
  "Nuvens entre 0 e 100%.": "Cloud cover must be between 0 and 100%.",
  "Selecione entre 1 e 64 variáveis finais.": "Select 1 to 64 final predictors.",
  "Landsat — mediana": "Landsat — median",
  "Conferindo área, projeção e dados…": "Checking area, projection and data…",
  "Área indisponível: ": "Area unavailable: ",
  "Limite interativo: área maior que zero e até 250.000 km². Desenhe ou importe um recorte menor.": "Select an area greater than zero and up to 250,000 km². Draw or import a smaller boundary.",
  "Use uma área entre 80°S e 84°N, sem cruzar o antimeridiano.": "Use an area between 80°S and 84°N on one side of the antimeridian.",
  "Cobertura comum válida": "Common valid coverage",
  " variáveis | ": " predictors | ",
  "Variáveis: ": "Predictors: ",
  "Parte da área está fora do SRTM: o resultado será mascarado ali. Desative relevo se não desejar essa restrição.": "Part of the area lies outside SRTM coverage and will be masked. Disable terrain predictors to remove this restriction.",
  "Sem cenas Landsat. Ajuste sensor/período/nuvens ou desative Landsat.": "No Landsat scenes. Adjust sensor, dates or cloud cover, or disable Landsat.",
  "Mais de 2000 cenas. Reduza área ou período.": "More than 2,000 scenes. Reduce the area or date range.",
  "Amostrando pontos na grade e conferindo cobertura…": "Sampling points on the grid and checking coverage…",
  "Erro nas amostras: ": "Sample error: ",
  "Há rótulos 0 e 1 no mesmo pixel. Corrija a tabela ou use uma grade mais fina compatível com os dados.": "Both 0 and 1 occur in the same pixel. Correct the table or use a finer grid compatible with the data.",
  "Pontos na área: ": "Points in area: ",
  "\nApós máscaras: ": "\nAfter masking: ",
  "\nPixels únicos: ": "\nUnique pixels: ",
  "Menos de 3 pixels mineralizados válidos. Confira área, máscaras, razões e resolução.": "Fewer than three valid mineralised pixels. Check the area, masks, ratios and resolution.",
  "Mais de 20.000 pseudoausências solicitadas. Reduza a razão.": "More than 20,000 pseudo-absences requested. Reduce the ratio.",
  "Não há área elegível fora do buffer. Reduza o buffer ou amplie a área.": "No eligible area outside the buffer. Reduce the buffer or enlarge the area.",
  "Sorteando ": "Sampling ",
  " pseudoausências na cobertura válida…": " pseudo-absences within valid coverage…",
  "Erro na amostragem: ": "Sampling error: ",
  "São necessários pelo menos ": "At least ",
  " pixels válidos de cada classe. Obtido: ": " valid pixels of each class are required. Obtained: ",
  "Amostras finais: ": "Final samples: ",
  " | pseudoausências solicitadas: ": " | requested pseudo-absences: ",
  "A cobertura/buffer não permitiu obter todas as pseudoausências. A proporção real acima será usada.": "The coverage and buffer yielded fewer pseudo-absences than requested. The model uses the actual ratio shown above.",
  "Erro na divisão: ": "Split error: ",
  "Divisão sem pelo menos 3 pixels de treino por classe. Confira quantidade e distribuição dos blocos.": "The split yielded fewer than 3 training pixels per class. Check the number and distribution of blocks.",
  "Validação sem uma das classes. Use mais blocos com ocorrências, reveja o tamanho dos blocos ou escolha conscientemente outro modo.": "A class is missing from validation. Add occurrence-bearing blocks, review block size or select another validation mode.",
  "Treino: ": "Training: ",
  " | validação: ": " | validation: ",
  "\nBlocos com presenças: ": "\nBlocks with presences: ",
  "n/d": "n/a",
  "Treinando Random Forest e avaliando…": "Training and evaluating Random Forest…",
  "Falha no treino/validação: ": "Training/validation failed: ",
  ". Confira dados e reduza o tamanho se necessário.": ". Check the data and reduce the workload if necessary.",
  "Favorabilidade RF — classe 1": "RF favourability — class 1",
  "Escore ≥ ": "Score ≥ ",
  "Presenças — treino": "Presences — training",
  "Presenças — validação": "Presences — validation",
  "Importância interna do Random Forest": "Internal Random Forest importance",
  "Importância por impureza: pode ser dividida entre variáveis correlacionadas. Não demonstra causalidade nem identificação de minério.": "Impurity-based importance can be shared among correlated predictors. It cannot establish causality or identify ore.",
  "SEM VALIDAÇÃO: todas as amostras válidas foram usadas no treino. Não há estimativa independente de desempenho.": "VALIDATION DISABLED. All valid samples were used in training. Independent performance was not estimated.",
  "Validação · limiar ": "Validation · threshold ",
  "Matriz (linhas reais 0/1, colunas previstas 0/1):\n": "Matrix (observed classes 0/1 in rows, predicted 0/1 in columns):\n",
  "Acurácia: ": "Accuracy: ",
  " | balanceada: ": " | balanced: ",
  "\nPrecisão: ": "\nPrecision: ",
  " | revocação: ": " | recall: ",
  "n/d = denominador zero. Métricas dependem do desenho amostral e da proporção de pseudoausências. Validação aleatória pode ser otimista por proximidade espacial.": "n/a indicates a zero denominator. Metrics depend on sampling design and the proportion of pseudo-absences. Spatial proximity can inflate random validation scores.",
  "Precisão": "Precision",
  "Revocação": "Recall",
  "Sensibilidade ao limiar — exploratória": "Threshold sensitivity — exploratory",
  "Limiar": "Threshold",
  "A curva não seleciona um limiar automaticamente. Se a usar para escolher o limiar, será necessário outro teste independente.": "The curve shows how metrics change with threshold. Choosing a threshold from this curve requires a separate independent test.",
  "treino": "training",
  "validacao": "validation",
  "Modelo pronto. Vermelho = maior escore da classe mineralizada. Confira cobertura, amostras e validação antes de interpretar.": "Model ready. Red indicates a higher mineralised-class score on the default ramp. Check coverage, samples and validation before interpreting.",
  "8. Downloads e rastreabilidade": "8. Downloads and provenance",
  "GeoTIFF Float32 do escore 0–1; -9999 fora da cobertura. A rampa é visual: o raster preserva valores numéricos. Blocos usam a mesma grade e podem ser unidos no QGIS.": "Float32 score GeoTIFF (0–1) with -9999 outside coverage. The ramp controls the preview. Numeric exports preserve scores. Tiles share a grid and can be merged in QGIS.",
  "Escore numérico Float32": "Numeric score (Float32)",
  "Cores da rampa + VALID": "Ramp colours + VALID",
  "Erro no download: ": "Download error: ",
  "sem URL": "no URL",
  "BAIXAR ": "DOWNLOAD ",
  "Treine um modelo primeiro.": "Train a model first.",
  "Importância das variáveis CSV": "Predictor importance CSV",
  "Validação e curva de limiares CSV": "Validation and threshold curve CSV",
  "Este modelo foi treinado sem validação.": "This model was trained without validation.",
  "Amostras efetivas GeoJSON (treino + validação)": "Effective sample GeoJSON (training + validation)",
  "Área utilizada GeoJSON": "Study area GeoJSON",
  "Configuração e bandas CSV": "Configuration and bands CSV",
  "Preparando arquivos…": "Preparing files…",
  "Erro na grade: ": "Grid error: ",
  "Mais de 256 blocos. Reduza a área ou aumente o pixel e retreine.": "More than 256 tiles. Reduce the area or increase the pixel size and retrain.",
  " arquivo(s), ": " file(s), ",
  "RGB Byte + VALID (255 válido). Rampa congelada ao preparar.": "Byte RGB + VALID (255 valid). The ramp is fixed when the export is prepared.",
  "Float32. Para o download direto, configure -9999 como NoData.": "Float32. For direct downloads, set NoData to -9999.",
  "Gerar arquivo ": "Generate file ",
  "Aguarde o link atual.": "Wait for the current link.",
  "Falha no arquivo ": "File error ",
  "Link pronto. Se necessário, renomeie o arquivo como indicado no link.": "Link ready. If needed, rename the file as indicated on the link.",
  "Arquivos preparados. Gere os links sob demanda.": "Files prepared. Generate links as needed.",
  "Preparar GeoTIFF / blocos": "Prepare GeoTIFF / tiles",
  "Fontes: Assets fornecidos pelo usuário; USGS Landsat C2 L2 e SRTM. Geofísica: confira unidades, NoData e processamento antes de modelar. Limites interativos são deste app, não quotas universais do GEE.": "Sources include user-supplied assets, USGS Landsat Collection 2 Level-2 and SRTM. Check geophysical units, NoData and processing history before modelling. Interactive limits apply to this app.",
  "O raster geofísico e os pontos de ferro do MS têm leitura pública. Clique em Carregar raster e pontos indicados para usar o exemplo. Confira as bandas e unidades antes do treino.": "The Mato Grosso do Sul geophysical raster and iron occurrence points are publicly readable. Click Load the specified raster and points to use the example. Check band meanings and units before training.",
  "Carregar raster e pontos indicados": "Load the specified raster and points"
};

function addHeader(panel, name, locale) {
  var isEnglish = locale === 'en';
  panel.add(ui.Label(name, {
    fontSize: '23px', fontWeight: 'bold', color: '#275c4d', margin: '4px 0 8px 0'
  }));
  var confirmation = ui.Panel();
  var language = ui.Select({
    items: [{label: 'English', value: 'en'}, {label: 'Português (Brasil)', value: 'pt-BR'}],
    value: locale,
    onChange: function(next) {
      confirmation.clear();
      if (next === locale) return;
      var warning = isEnglish
        ? 'Switching language starts a new session. Save any results or samples first.'
        : 'A troca de idioma inicia uma nova sessão. Salve antes seus resultados ou amostras.';
      confirmation.add(ui.Label(warning, {whiteSpace: 'pre-wrap'}));
      confirmation.add(ui.Button(isEnglish ? 'Switch language' : 'Trocar idioma', function() {
        startApp(next);
      }));
      confirmation.add(ui.Button(isEnglish ? 'Keep this session' : 'Manter esta sessão', function() {
        language.setValue(locale, false);
        confirmation.clear();
      }));
    }
  });
  panel.add(ui.Label(isEnglish ? 'Language' : 'Idioma', {color: '#20312e', margin: '0'}));
  panel.add(language);
  panel.add(confirmation);
}


function startApp(locale) {
  function translated(value) {
    return locale === "en" && Object.prototype.hasOwnProperty.call(ENGLISH, value) ? ENGLISH[value] : value;
  }
  function addNoDataExport(panel, image, grid) {
    if (typeof Export === 'undefined' || !Export.image || !Export.image.toDrive) return;
    var button = ui.Button(translated('GeoTIFF com NoData → Drive'), function() {
      var transform = grid.crs_transform;
      var left = transform[2], top = transform[5];
      var right = left + grid.dimensions[0] * transform[0];
      var bottom = top + grid.dimensions[1] * transform[4];
      try {
        Export.image.toDrive({
          image: image,
          description: grid.name,
          fileNamePrefix: grid.name,
          region: ee.Geometry.Rectangle([left, bottom, right, top], grid.crs, false),
          crs: grid.crs,
          crsTransform: transform,
          fileFormat: 'GeoTIFF',
          formatOptions: {noData: -9999}
        });
        resultado.setValue(translated('Abra Tasks e clique em Run para gravar o GeoTIFF no seu Drive.'));
      } catch (error) {
        resultado.setValue(translated('Falha ao preparar a exportação: ') + error.message);
      }
    });
    panel.add(button);
  }

  function localizedSelect(options) {
    options.items = options.items.map(function(value) {
      var label = locale === "pt-BR" && value === "validacao" ? "validação" : translated(value);
      return {label: label, value: value};
    });
    return ui.Select(options);
  }

  var mapa = ui.Map();
  mapa.setOptions('TERRAIN');
  mapa.setCenter(-55, -20, 7);
  var painel = ui.Panel({style:{width:'410px', padding:'12px', backgroundColor:'#f8f8f4'}});
  ui.root.widgets().reset([painel, mapa]);
  ui.root.setLayout(ui.Panel.Layout.flow('horizontal'));
  mapa.style().set('stretch', 'both');

  function texto(t) { return ui.Label(t,{fontSize:'12px',whiteSpace:'pre-wrap'}); }
  function titulo(t) { return ui.Label(t,{fontWeight:'bold',margin:'14px 0 5px 0'}); }
  function numero(s) {
    s = String(s).trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }
  var areaAtual = null;
  var produtoAtual = null;
  var versao = 0;
  var resultado = ui.Label(translated('Selecione uma área para começar.'),{whiteSpace:'pre-wrap'});
  var legenda = ui.Panel();
  var downloads = ui.Panel();
  var infoArea = texto('');
  var dt = mapa.drawingTools();
  dt.setLinked(false);
  dt.setShown(true);
  dt.setDrawModes(['rectangle','polygon']);

  addHeader(painel, 'Mineral Prospectivity', locale);
  painel.add(texto(translated('Geofísica, relevo e imagens · Random Forest\nIvan Pereira Marques')));
  var areaPainel = ui.Panel({style:{shown:true}});
  painel.add(ui.Checkbox({label:translated('1. Área de estudo (abrir/fechar)'),value:true,onChange:function(v){areaPainel.style().set('shown',v);}}));
  painel.add(areaPainel);
  areaPainel.add(titulo(translated('1. Escolha a área')));
  areaPainel.add(texto(translated('Desenhe uma única área. No polígono, dê duplo clique para terminar.')));

  function invalidar() {
    versao++;
    produtoAtual = null;camadaResultado=null;
    downloads.clear(); legenda.clear();
    if(relatorio)relatorio.clear();

    mapa.layers().reset([]);
    resultado.setValue(translated('Clique em Preparar variáveis e treinar.'));
  }
  function limparDesenho() {
    dt.stop();
    while(dt.layers().length() > 0) { dt.layers().remove(dt.layers().get(0)); }
  }
  function desenhar(tipo) {
    areaDaGeof=false; invalidar(); areaAtual = null; infoArea.setValue(''); limparDesenho();
    dt.layers().add(ui.Map.GeometryLayer({geometries:[],name:translated('Área de recorte'),color:'ff6600'}));
    dt.setShape(tipo); dt.draw();
    resultado.setValue(translated('Desenhe no mapa e depois clique em Preparar variáveis e treinar.'));
  }
  function lerDesenho() {
    areaDaGeof=false;
    invalidar(); areaAtual = null;
    if(dt.layers().length() && dt.layers().get(0).geometries().length()) {
      areaAtual = ee.Geometry(dt.layers().get(0).geometries().get(0));
      infoArea.setValue(translated('Área desenhada selecionada.'));
    }
  }
  dt.onDraw(function() { dt.stop(); lerDesenho(); });
  dt.onEdit(lerDesenho);
  dt.onErase(lerDesenho);
  areaPainel.add(ui.Panel([
    ui.Button(translated('Retângulo'),function(){desenhar('rectangle');}),
    ui.Button(translated('Polígono'),function(){desenhar('polygon');})
  ],ui.Panel.Layout.flow('horizontal')));

  areaPainel.add(texto(translated('Ou informe os limites em WGS84: oeste < leste e sul < norte. Use sinal negativo para oeste/sul.')));
  var oeste=ui.Textbox({placeholder:translated('Longitude oeste'),value:'-56'});
  var leste=ui.Textbox({placeholder:translated('Longitude leste'),value:'-54'});
  var sul=ui.Textbox({placeholder:translated('Latitude sul'),value:'-21'});
  var norte=ui.Textbox({placeholder:translated('Latitude norte'),value:'-19'});
  // Alterar os campos invalida a seleção anterior até clicar em Usar coordenadas.
  function coordenadaAlterada() {
    areaDaGeof=false;
    invalidar(); areaAtual=null; infoArea.setValue(translated('Campos alterados: clique em Usar coordenadas.'));
  }
  [oeste,leste,sul,norte].forEach(function(w){w.onChange(coordenadaAlterada);});
  areaPainel.add(texto(translated('Oeste / Leste (longitude)'))); areaPainel.add(oeste); areaPainel.add(leste);
  areaPainel.add(texto(translated('Sul / Norte (latitude)'))); areaPainel.add(sul); areaPainel.add(norte);
  areaPainel.add(ui.Button(translated('Usar coordenadas'),function(){
    areaDaGeof=false;
    var w=numero(oeste.getValue()), e=numero(leste.getValue());
    var s=numero(sul.getValue()), n=numero(norte.getValue());
    if(![w,e,s,n].every(isFinite) || w>=e || s>=n || w< -180 || e>180 || s< -80 || n>84) {
      resultado.setValue(translated('Confira as coordenadas: oeste < leste; sul < norte. Esta versão aceita latitudes entre 80°S e 84°N, sem cruzar o antimeridiano.'));
      return;
    }
    invalidar(); limparDesenho();
    areaAtual = ee.Geometry.BBox(w, s, e, n);
    dt.layers().add(ui.Map.GeometryLayer({geometries:[areaAtual],name:translated('Área de recorte'),color:'ff6600'}));
    infoArea.setValue(translated('Retângulo por coordenadas selecionado.'));
    mapa.centerObject(areaAtual);
  }));
  areaPainel.add(infoArea);

  // ===== Entrada de limites: GeoJSON, vértices e Asset =====
  // Parsers locais: preservam anéis internos; não corrigem topologia inválida.
  function normalizarGeoJSON(obj) {
    var poligonos=[], total=0, longitudes=[];
    function anel(coords) {
      if(!Array.isArray(coords)) throw new Error(translated('Anel inválido.'));
      var r=coords.map(function(p){
        if(!Array.isArray(p) || p.length<2 || typeof p[0]!=='number' || typeof p[1]!=='number' ||
          !isFinite(p[0]) || !isFinite(p[1]) || p[0]<-180 || p[0]>180 || p[1]<-80 || p[1]>84)
          throw new Error(translated('Use longitude/latitude em WGS84, com latitude entre -80 e 84. Exporte o arquivo para EPSG:4326 no QGIS.'));
        total++;longitudes.push(p[0]);
        if(total>10000) throw new Error(translated('Limite de 10.000 vértices nesta entrada. Simplifique uma cópia no QGIS ou use um Asset.'));
        return [p[0],p[1]];
      });
      var unicos={};r.forEach(function(p){unicos[p.join(',')]=true;});
      if(Object.keys(unicos).length<3) throw new Error(translated('Cada anel precisa de pelo menos três vértices distintos.'));
      if(r[0][0]!==r[r.length-1][0] || r[0][1]!==r[r.length-1][1]) r.push(r[0].slice());
      return r;
    }
    function poligono(coords) {
      if(!Array.isArray(coords) || !coords.length) throw new Error(translated('Polígono vazio.'));
      poligonos.push({type:'Polygon',coordinates:coords.map(anel)});
    }
    function visitar(o) {
      if(!o || typeof o!=='object') throw new Error(translated('GeoJSON vazio ou inválido.'));
      if(o.crs) {
        var nome=o.crs.properties && o.crs.properties.name;
        if(!nome || !/(4326|CRS84)$/i.test(nome)) throw new Error(translated('GeoJSON com CRS diferente de WGS84. Reexporte para EPSG:4326.'));
      }
      if(o.type==='FeatureCollection') {
        if(!Array.isArray(o.features)) throw new Error(translated('FeatureCollection sem features.'));
        o.features.forEach(visitar);
      } else if(o.type==='Feature') visitar(o.geometry);
      else if(o.type==='Polygon') poligono(o.coordinates);
      else if(o.type==='MultiPolygon') {
        if(!Array.isArray(o.coordinates)) throw new Error(translated('MultiPolygon inválido.'));
        o.coordinates.forEach(poligono);
      } else throw new Error(translated('Aceitos apenas Polygon/MultiPolygon, em geometria, Feature ou FeatureCollection. Pontos e linhas não delimitam um recorte.'));
    }
    visitar(obj);
    if(!poligonos.length) throw new Error(translated('Nenhum polígono encontrado.'));
    if(Math.max.apply(null,longitudes)-Math.min.apply(null,longitudes)>180)
      throw new Error(translated('Esta versão não aceita áreas que cruzam o antimeridiano.'));
    return poligonos;
  }
  function lerVertices(textoVertices) {
    var t=String(textoVertices).trim();
    // Aceita cabeçalho opcional longitude,latitude ou lon,lat.
    t=t.replace(/^(longitude|lon)\s*[,;\t ]\s*(latitude|lat)\s*/i,'');
    // Separar linhas por ; evita perda de separador ao colar em caixa de linha única.
    var tokens=t.split(/[\s,;]+/).filter(function(x){return x!=='';});
    if(tokens.length<6 || tokens.length%2!==0) throw new Error(translated('Informe pares longitude,latitude. São necessários pelo menos três vértices.'));
    var pts=[];
    for(var i=0;i<tokens.length;i+=2) {
      var x=Number(tokens[i]),y=Number(tokens[i+1]);
      if(!isFinite(x)||!isFinite(y)) throw new Error(translated('Lista inválida. Use apenas duas colunas, sem ID, altitude ou graus/minutos/segundos.'));
      pts.push([x,y]);
    }
    return normalizarGeoJSON({type:'Polygon',coordinates:[pts]});
  }
  function geometriaDosPoligonos(poligonos) {
    return ee.FeatureCollection(poligonos.map(function(g){
      return ee.Feature(ee.Geometry(g,'EPSG:4326',false));
    })).geometry(1); // união das feições; preserva buracos não cobertos por outra feição
  }
  function receberArea(geometria,descricao) {
    areaDaGeof=false;
    invalidar();areaAtual=null;infoArea.setValue(translated('Validando ')+descricao+'…');
    limparDesenho();
    var id=versao;
    geometria.area(1).evaluate(function(m2,erro){
      if(id!==versao)return;
      if(erro || !m2 || m2<=0) {
        infoArea.setValue(translated('Importação não concluída.'));
        resultado.setValue(translated('Não foi possível usar o limite: ')+(erro||translated('área vazia ou inválida'))+translated('. Confira a geometria e, para Assets, as permissões.'));return;
      }
      // GeometryLayer exige uma geometria literal no cliente.
      // Footprints, uniões e limites de Assets são geometrias calculadas no servidor.
      geometria.transform('EPSG:4326',1).evaluate(function(geojson,erroGeo){
        if(id!==versao)return;
        if(erroGeo||!geojson||!geojson.coordinates){
          infoArea.setValue(translated('Importação não concluída.'));
          resultado.setValue(translated('Não foi possível carregar o contorno: ')+(erroGeo||translated('geometria vazia'))+'.');return;
        }
        var desenho=ee.Geometry(geojson);
        dt.layers().add(ui.Map.GeometryLayer({geometries:[desenho],name:translated('Limite importado'),color:'ff6600'}));
        areaAtual=geometria; // preserva a geometria original para a análise
        mapa.centerObject(desenho);
        infoArea.setValue(descricao+' | '+(m2/1e6).toFixed(2)+' km²');
        resultado.setValue(translated('Limite carregado. Confira no mapa e clique em Preparar variáveis e treinar.'));
      });
    });
  }
  function entradaModificada() {
    areaDaGeof=false;
    invalidar();areaAtual=null;infoArea.setValue(translated('Entrada alterada: clique no botão de importar correspondente.'));
  }
  var extras=ui.Panel({style:{shown:false}});
  areaPainel.add(ui.Checkbox({label:translated('Importar limite: GeoJSON, vértices ou Asset'),value:false,
    onChange:function(v){extras.style().set('shown',v);}}));
  areaPainel.add(extras);
  extras.add(texto(translated('GeoJSON: no QGIS, Export > Save Features As… > GeoJSON, CRS EPSG:4326. Abra o arquivo como texto, copie tudo e cole abaixo. Aceita várias feições e buracos.')));
  var campoJSON=ui.Textbox({placeholder:translated('Cole o conteúdo do GeoJSON aqui'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoJSON);
  extras.add(ui.Button(translated('Importar GeoJSON'),function(){
    try {
      var t=campoJSON.getValue().trim().replace(/^\uFEFF/,'');
      if(t.length>2000000)throw new Error(translated('Texto muito grande. Use um Asset ou simplifique uma cópia.'));
      receberArea(geometriaDosPoligonos(normalizarGeoJSON(JSON.parse(t))),'GeoJSON');
    } catch(e){resultado.setValue(translated('GeoJSON não importado: ')+e.message);}
  }));
  extras.add(texto(translated('Vértices em ordem ao redor do contorno: longitude,latitude; longitude,latitude. Use ponto decimal. Apenas um contorno, sem buracos; para buracos, use GeoJSON.')));
  var campoVertices=ui.Textbox({placeholder:'-43.75,-18.35; -43.50,-18.35; -43.55,-18.15',onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoVertices);
  extras.add(texto(translated('Pode colar duas colunas de uma planilha (longitude e latitude). Se as quebras de linha forem removidas pelo navegador, separe os pares com ponto e vírgula. O polígono é fechado automaticamente.')));
  extras.add(ui.Button(translated('Importar vértices'),function(){
    try {receberArea(geometriaDosPoligonos(lerVertices(campoVertices.getValue())),translated('Lista de vértices'));}
    catch(e){resultado.setValue(translated('Lista não importada: ')+e.message);}
  }));
  extras.add(texto(translated('SHP já enviado aos Assets: informe o ID da tabela de polígonos. No App publicado, compartilhe o Asset com o App ou torne-o público somente se isso for apropriado.')));
  var campoAsset=ui.Textbox({placeholder:translated('projects/seu-projeto/assets/seu_limite'),onChange:entradaModificada,style:{stretch:'horizontal'}});
  extras.add(campoAsset);
  extras.add(ui.Button(translated('Usar Asset de polígonos'),function(){
    var caminho=campoAsset.getValue().trim();
    if(!/^(projects\/[^/]+\/assets\/|users\/[^/]+\/).+/.test(caminho)) {
      resultado.setValue(translated('Informe o ID do Asset, não o link do navegador nem o caminho do arquivo no computador.'));return;
    }
    invalidar();areaAtual=null;
    var id=versao;
    resultado.setValue(translated('Verificando a tabela do Asset…'));
    var fc=ee.FeatureCollection(caminho);
    fc.map(function(f){return f.set('_tipo_recorte',f.geometry().type());})
      .aggregate_histogram('_tipo_recorte').evaluate(function(tipos,erro){
        if(id!==versao)return;
        if(erro){resultado.setValue(translated('Asset indisponível: ')+erro);return;}
        var nomes=Object.keys(tipos||{});
        if(!nomes.length || nomes.some(function(t){return t!=='Polygon' && t!=='MultiPolygon';})) {
          resultado.setValue(translated('Use uma tabela não vazia contendo apenas Polygon/MultiPolygon.'));return;
        }
        receberArea(fc.geometry(1),translated('Asset de polígonos'));
      });
  }));
  extras.add(texto(translated('Não há upload direto de .shp/.zip nesta interface: converta para GeoJSON ou importe o SHP nos Assets.')));



  function analisarFormula(fonte, permitidas) {
    var s=String(fonte).trim();
    if(!s || s.length>500) throw new Error(translated('Fórmula vazia ou maior que 500 caracteres.'));
    var ts=[],pos=0,usadas={};
    while(pos<s.length) {
      if(/\s/.test(s.charAt(pos))){pos++;continue;}
      var resto=s.slice(pos),m=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(resto);
      if(m){var n=Number(m[0]);if(!isFinite(n))throw new Error(translated('Constante inválida.'));ts.push({t:'num',v:n});pos+=m[0].length;continue;}
      m=/^[A-Za-z_][A-Za-z_0-9]*/.exec(resto);
      if(m){ts.push({t:'id',v:m[0]});pos+=m[0].length;continue;}
      var ch=s.charAt(pos);
      if('+-*/(),'.indexOf(ch)<0)throw new Error(translated('Símbolo não aceito: ')+ch+translated('. Para potência, use pow(A,2).'));
      ts.push({t:ch});pos++;
    }
    var i=0;
    function tem(t){return i<ts.length && ts[i].t===t;}
    function esperar(t){if(!tem(t))throw new Error(translated('Esperado "')+t+translated('" na fórmula.'));i++;}
    function base(){
      if(tem('num'))return {tipo:'num',valor:ts[i++].v};
      if(tem('(')){i++;var a=soma();esperar(')');return a;}
      if(tem('id')){
        var nome=ts[i++].v;
        if(tem('(')){
          var fn=nome.toLowerCase();
          if(['abs','sqrt','log','pow'].indexOf(fn)<0)throw new Error(translated('Função não permitida: ')+nome);
          i++;var args=[soma()];
          if(fn==='pow'){esperar(',');args.push(soma());}
          esperar(')');return {tipo:'fn',nome:fn,args:args};
        }
        nome=nome.toUpperCase();
        if(permitidas.indexOf(nome)<0)throw new Error(translated('Banda indisponível: ')+nome+translated('. Use os nomes mostrados para o sensor.'));
        usadas[nome]=true;return {tipo:'banda',nome:nome};
      }
      throw new Error(translated('Número, banda ou parêntese esperado.'));
    }
    function unario(){if(tem('+')){i++;return unario();}if(tem('-')){i++;return {tipo:'neg',a:unario()};}return base();}
    function produto(){var a=unario();while(tem('*')||tem('/')){var op=ts[i++].t;a={tipo:'op',op:op,a:a,b:unario()};}return a;}
    function soma(){var a=produto();while(tem('+')||tem('-')){var op=ts[i++].t;a={tipo:'op',op:op,a:a,b:produto()};}return a;}
    var arvore=soma();
    if(i!==ts.length)throw new Error(translated('Há termos extras na fórmula. Use * para multiplicação.'));
    if(!Object.keys(usadas).length)throw new Error(translated('A fórmula deve usar ao menos uma banda.'));
    return {arvore:arvore,bandas:Object.keys(usadas),texto:s};
  }

  // ===== Configuração e entradas geofísicas =====
  var areaDaGeof=true,camadaResultado=null,relatorio=null,fontes=[],razoes=[],pontosAtuais=null;
  var versaoPontos=0,ultimoAviso='';
  var PADRAO_GEOF='projects/projetos-sgb-cprm/assets/MS/CompGeof1';
  var PADRAO_PONTOS='projects/projetos-sgb-cprm/assets/MS/Ferro';
  function secao(t){painel.add(titulo(t));var p=ui.Panel();painel.add(p);return p;}
  function idAsset(s){
   s=String(s).trim();
   var m=/[?&]asset=([^&]+)/.exec(s);if(m)s=decodeURIComponent(m[1]);
   if(!/^(projects\/[^/]+\/assets\/|users\/[^/]+\/).+/.test(s))throw new Error(translated('Informe um ID de Asset ou um link do GEE contendo ?asset=...'));
   return s;
  }
  function inteiro(s,min,max,nome){var n=numero(s);if(!isFinite(n)||n%1||n<min||n>max)throw new Error(nome+translated(': inteiro entre ')+min+translated(' e ')+max+'.');return n;}
  function campo(p,label,value){p.add(texto(label));var w=ui.Textbox({value:String(value),onChange:invalidar,style:{stretch:'horizontal'}});p.add(w);return w;}
  function check(p,label,value){var w=ui.Checkbox({label:label,value:value,onChange:invalidar});p.add(w);return w;}
  function erro(msg){resultado.setValue(msg);}
  var geofPainel=secao(translated('2. Geofísica e outros rasters'));
  geofPainel.add(texto(translated('Adicione Assets de imagens com qualquer quantidade de bandas (até 64 variáveis finais). Nomeie cada banda com um código único para usar nas razões. Os dados precisam estar compartilhados com o App.')));
  var fontesPainel=ui.Panel();geofPainel.add(fontesPainel);
  function adicionarFonte(caminho){
   if(fontes.length>=8){erro(translated('Até 8 Assets raster nesta interface.'));return;}
   var f={indice:fontes.length+1,imagem:null,linhas:[],req:0};
   var p=ui.Panel({style:{border:'1px solid #dddddd',padding:'6px',margin:'6px 0'}});
   f.painel=p;f.ativo=ui.Checkbox({label:translated('Usar fonte ')+f.indice,value:true,onChange:invalidar});p.add(f.ativo);
   f.id=ui.Textbox({value:caminho||'',placeholder:translated('ID ou link do Asset raster'),style:{stretch:'horizontal'},onChange:function(){
    f.req++;f.imagem=null;f.linhas=[];f.bandas.clear();invalidar();
    if(f.indice===1&&areaDaGeof){areaAtual=null;infoArea.setValue(translated('Recarregue a fonte 1 para atualizar o limite.'));}
   }});
   p.add(f.id);p.add(ui.Button(translated('Carregar bandas da fonte ')+f.indice,function(){carregarFonte(f,false);}));
   f.info=texto('');f.bandas=ui.Panel();p.add(f.info);p.add(f.bandas);fontesPainel.add(p);fontes.push(f);return f;
  }
  function carregarFonte(f,usarArea){
   var caminho;try{caminho=idAsset(f.id.getValue());}catch(e){erro(e.message);return;}
   invalidar();var req=++f.req;
   f.imagem=null;f.linhas=[];f.bandas.clear();f.info.setValue(translated('Lendo bandas…'));
   var img=ee.Image(caminho);
   img.bandNames().evaluate(function(nomes,e){
    if(req!==f.req)return;
    if(e||!nomes||!nomes.length){f.info.setValue(translated('Asset não carregado: ')+(e||translated('sem bandas')));return;}
    if(nomes.length>128){f.info.setValue(translated('Mais de 128 bandas na fonte. Prepare um subconjunto como Asset.'));return;}
    f.imagem=img;f.caminho=caminho;
    var conhecido=caminho===PADRAO_GEOF,aliases=['ASA','SUSC','CT','K','TH','U'];
    var descr=[translated('Amplitude do sinal analítico'),translated('Suscetibilidade magnética'),translated('Contagem total'),translated('Potássio'),translated('Tório equivalente'),translated('Urânio equivalente')];
    nomes.forEach(function(b,i){
     var j=/^b[1-6]$/.test(b)?Number(b.slice(1))-1:-1;
     var alias=conhecido&&j>=0?aliases[j]:'G'+f.indice+'_B'+(i+1);
     var row={banda:b};
     var box=ui.Panel({style:{padding:'3px',margin:'2px 0',backgroundColor:'#f4f6f8'}});
     row.usar=ui.Checkbox({label:b+translated(' — incluir no modelo'),value:true,onChange:invalidar});
     row.alias=ui.Textbox({value:alias,placeholder:translated('Código: K, TH, MAG...'),onChange:invalidar});
     row.nome=ui.Textbox({value:conhecido&&j>=0?descr[j]:b,placeholder:translated('O que representa / unidade'),onChange:invalidar});
     box.add(row.usar);box.add(row.alias);box.add(row.nome);f.bandas.add(box);f.linhas.push(row);
    });
    f.info.setValue(nomes.length+translated(' bandas. Confirme os significados e unidades; nomes não transformam valores.'));
    if(f.indice===1&&(usarArea||areaDaGeof||!areaAtual))usarLimiteGeof();
   });
  }
  function usarLimiteGeof(){
   if(!fontes[0]||!fontes[0].imagem){erro(translated('Carregue a fonte geofísica 1 primeiro.'));return;}
   receberArea(fontes[0].imagem.geometry(),translated('Contorno do Asset geofísico 1 (máscara válida conferida no modelo)'));
   areaDaGeof=true;
  }
  geofPainel.add(ui.Button(translated('Adicionar outro Asset raster'),function(){invalidar();adicionarFonte('');}));
  geofPainel.add(ui.Button(translated('Usar limite da geofísica 1 como área'),usarLimiteGeof));
  geofPainel.add(texto(translated('O contorno do Asset pode incluir bordas sem dados. O mapa final respeita a interseção das máscaras das variáveis escolhidas. Uma área personalizada pode ser desenhada/importada na seção 1.')));
  var nodata=campo(geofPainel,translated('Valor adicional a tratar como NoData nos rasters externos (vazio = só máscara do Asset)'),'-9999');
  var razoesPainel=secao(translated('3. Razões e variáveis derivadas'));
  razoesPainel.add(texto(translated('Use os códigos das bandas acima, mesmo se a banda não estiver marcada para entrar isoladamente. Exemplos: K/TH, K/U, TH/U. Não misture unidades sem justificativa.')));
  var listaRazoes=ui.Panel();razoesPainel.add(listaRazoes);
  function adicionarRazao(nome,formula,ativa){
   if(razoes.length>=20){erro(translated('Até 20 expressões nesta interface.'));return;}
   var r={},p=ui.Panel({style:{margin:'4px 0',padding:'4px',border:'1px solid #dddddd'}});
   r.usar=ui.Checkbox({label:translated('Incluir esta variável'),value:ativa,onChange:invalidar});
   r.nome=ui.Textbox({value:nome,placeholder:translated('Nome único da variável'),onChange:invalidar});
   r.formula=ui.Textbox({value:formula,placeholder:translated('Ex.: K/TH'),onChange:invalidar,style:{stretch:'horizontal'}});
   p.add(r.usar);p.add(r.nome);p.add(r.formula);listaRazoes.add(p);razoes.push(r);
  }
  adicionarRazao('K_TH','K/TH',true);adicionarRazao('K_U','K/U',true);adicionarRazao('TH_U','TH/U',true);
  razoesPainel.add(ui.Button(translated('Adicionar expressão'),function(){adicionarRazao('DERIVADA_'+(razoes.length+1),'',false);}));
  var epsilon=campo(razoesPainel,translated('Mascarar divisores com módulo ≤'),'0.000001');
  var denPos=check(razoesPainel,translated('Exigir denominadores positivos nas divisões'),false);
  razoesPainel.add(texto(translated('Para razões radiométricas, denominadores positivos são uma precaução útil. Para expressões envolvendo campos magnéticos com sinal, avalie desmarcar essa opção.')));
  var auxiliares=secao(translated('4. Relevo e Landsat (opcionais)'));
  var usarElev=check(auxiliares,translated('Elevação SRTM'),true),usarSlope=check(auxiliares,translated('Declividade SRTM'),true);
  var usarLS=check(auxiliares,translated('Incluir Landsat'),true);
  auxiliares.add(texto(translated('Desligue Landsat quando vegetação, agricultura ou uso do solo confundirem a resposta geológica. Desligue SRTM para áreas fora de sua cobertura.')));
  var sensor=localizedSelect({items:['Landsat 8','Landsat 9'],value:'Landsat 8',onChange:invalidar});auxiliares.add(sensor);
  var inicio=campo(auxiliares,translated('Data inicial (AAAA-MM-DD)'),'2017-01-01'),fim=campo(auxiliares,translated('Data final inclusiva'),'2017-12-31');
  var nuvens=campo(auxiliares,translated('Máximo de nuvens da cena (%)'),'10');
  var lsChecks={},LSN=['BLUE','GREEN','RED','NIR','SWIR1','SWIR2'];
  LSN.forEach(function(b){lsChecks[b]=check(auxiliares,'LS_'+b,true);});
  var lsNDVI=check(auxiliares,'LS_NDVI',false),lsFerro=check(auxiliares,translated('LS_RED_BLUE — razão ferruginosa'),false),lsOH=check(auxiliares,translated('LS_SWIR1_SWIR2 — contraste SWIR'),false);
  auxiliares.add(texto(translated('Reflectância de superfície, máscara QA_PIXEL + QA_RADSAT e mediana temporal. Índices calculados após a mediana. Reamostragem: vizinho mais próximo. Não há aumento da resolução real da geofísica.')));
  var pontosPainel=secao(translated('5. Ocorrências e pontos de referência'));
  pontosPainel.add(texto(translated('Padrão: ferro do MS. Aceita somente Point, em WGS84 para textos. Use a tabela de ocorrências completa, não um raster. O modo 0/1 não gera pseudoausências.')));
  function invalidarPontos(){versaoPontos++;pontosAtuais=null;invalidar();if(infoPontos)infoPontos.setValue(translated('Recarregue os pontos após editar a entrada.'));}
  var tipoPontos=localizedSelect({items:['Asset de pontos','GeoJSON colado','Tabela CSV colada'],value:'Asset de pontos',onChange:invalidarPontos});pontosPainel.add(tipoPontos);
  var modoPontos=localizedSelect({items:['Todos são ocorrências (classe 1)','Campo binário: 0 e 1'],value:'Todos são ocorrências (classe 1)',onChange:invalidarPontos});pontosPainel.add(modoPontos);
  var assetPts=ui.Textbox({value:PADRAO_PONTOS,onChange:invalidarPontos,style:{stretch:'horizontal'}});pontosPainel.add(assetPts);
  var textoPts=ui.Textbox({placeholder:translated('Cole GeoJSON ou CSV: longitude,latitude,Class'),onChange:invalidarPontos,style:{stretch:'horizontal'}});pontosPainel.add(textoPts);
  var campoClasse=ui.Textbox({value:'Class',onChange:invalidarPontos});pontosPainel.add(texto(translated('Campo 0/1 (ignorado se todos forem ocorrências)')));pontosPainel.add(campoClasse);
  var infoPontos=texto('');pontosPainel.add(infoPontos);
  pontosPainel.add(texto(translated('CSV com cabeçalho longitude,latitude (ou lon,lat; x,y); aceita vírgula, ponto e vírgula ou tabulação. Use ponto decimal, ou vírgula decimal com separador ponto e vírgula. Se as quebras de linha desaparecerem ao colar, separe os registros com | (ex.: lon,lat|-55,-20|-54,-21). Máximo: 5.000 pontos. Para SHP, envie aos Assets ou converta para GeoJSON. Não é um upload direto de arquivo.')));
  function textoNaoVazio(x){return x.trim()!=='';}
  function dataOK(s) {
    var d = new Date(s + 'T00:00:00Z');
    return (/^\d{4}-\d{2}-\d{2}$/).test(s) &&
      isFinite(d.getTime()) &&
      d.toISOString().slice(0, 10) === s;
  }
  function parseCSV(t){
   t=String(t).trim().replace(/^\uFEFF/,'');
   var primeira=t.split(/\r?\n|\|/)[0],sep=primeira.indexOf('\t')>=0?'\t':primeira.indexOf(';')>=0?';':',';
   var rows=[],row=[],v='',quote=false;
   for(var i=0;i<t.length;i++){
    var ch=t[i];
    if(ch==='"'){if(quote&&t[i+1]==='"'){v+='"';i++;}else quote=!quote;}
    else if(!quote&&ch===sep){row.push(v);v='';}
    else if(!quote&&(ch==='\n'||ch==='\r'||ch==='|')){
     if(ch==='\r'&&t[i+1]==='\n')i++;
     row.push(v);if(row.some(textoNaoVazio))rows.push(row);
     row=[];v='';
    }else v+=ch;
   }
   if(quote)throw new Error(translated('CSV com aspas não fechadas.'));
   row.push(v);if(row.some(textoNaoVazio))rows.push(row);
   if(rows.length<2)throw new Error(translated('CSV: inclua cabeçalho e ao menos um ponto.'));
   var heads=rows.shift().map(function(h){return h.trim();});
   if(new SetCompat(heads).size!==heads.length)throw new Error(translated('CSV: cabeçalhos duplicados.'));
   var lower=heads.map(function(h){return h.toLowerCase();});
   var ix=lower.indexOf('longitude');if(ix<0)ix=lower.indexOf('lon');if(ix<0)ix=lower.indexOf('x');
   var iy=lower.indexOf('latitude');if(iy<0)iy=lower.indexOf('lat');if(iy<0)iy=lower.indexOf('y');
   if(ix<0||iy<0)throw new Error(translated('CSV: faltam longitude/latitude ou lon/lat.'));
   return {type:'FeatureCollection',features:rows.map(function(r,k){
    if(r.length!==heads.length)throw new Error(translated('CSV: número de colunas incorreto na linha ')+(k+2)+'.');
    var pr={};heads.forEach(function(h,j){pr[h]=r[j];});
    return {type:'Feature',geometry:{type:'Point',coordinates:[numero(r[ix]),numero(r[iy])]},properties:pr};
   })};
  }
  function SetCompat(xs){var obj={};xs.forEach(function(x){obj['$'+x]=true;});this.size=Object.keys(obj).length;}
  function normalizarPontos(obj,binario,campo){
   if(!obj||obj.type!=='FeatureCollection'||!Array.isArray(obj.features)||!obj.features.length||obj.features.length>5000)throw new Error(translated('Use FeatureCollection de 1 a 5.000 pontos.'));
   if(obj.crs&&(!obj.crs.properties||!/(4326|CRS84)$/i.test(obj.crs.properties.name||'')))throw new Error(translated('Reexporte pontos para WGS84 EPSG:4326.'));
   return obj.features.map(function(f,i){
    var g=f.geometry,pr=f.properties||{};
    if(!g||g.type!=='Point')throw new Error(translated('Feição ')+(i+1)+translated(': somente Point.'));
    var xy=g.coordinates;
    if(!Array.isArray(xy)||xy.length<2||typeof xy[0]!=='number'||typeof xy[1]!=='number'||!isFinite(xy[0])||!isFinite(xy[1])||xy[0]<-180||xy[0]>180||xy[1]<-80||xy[1]>84)throw new Error(translated('Coordenadas inválidas no ponto ')+(i+1)+'.');
    var cl=1;
    if(binario){
     var val=pr[campo];if(val===null||val===undefined||String(val).trim()==='')throw new Error(translated('Campo ')+campo+translated(' ausente no ponto ')+(i+1)+'.');
     cl=Number(val);if(cl!==0&&cl!==1)throw new Error(translated('Classe deve ser 0 ou 1.'));
    }
    return {xy:xy.slice(0,2),cl:cl};
   });
  }
  function carregarPontos(){
   invalidarPontos();var id=versaoPontos,bin=modoPontos.getValue().indexOf('Campo')===0,campo=campoClasse.getValue().trim(),origem=tipoPontos.getValue(),fc;
   try{
    if(bin&&!campo)throw new Error(translated('Informe o nome do campo binário.'));
    if(origem==='Asset de pontos')fc=ee.FeatureCollection(idAsset(assetPts.getValue()));
    else{
     var t=textoPts.getValue().trim().replace(/^\uFEFF/,'');if(t.length>2000000)throw new Error(translated('Texto grande demais. Use Asset.'));
     var rows=normalizarPontos(origem==='Tabela CSV colada'?parseCSV(t):JSON.parse(t),bin,campo);
     fc=ee.FeatureCollection(rows.map(function(r){return ee.Feature(ee.Geometry.Point(r.xy),{Class:r.cl});}));
     campo='Class';
    }
   }catch(e){erro(e.message);return;}
   infoPontos.setValue(translated('Conferindo geometria e classes…'));
   var marcado=fc.map(function(f){return f.set('_tipo',f.geometry().type());});
   var info={n:fc.size(),tipos:marcado.aggregate_histogram('_tipo')};
   if(bin){info.classes=fc.aggregate_histogram(campo);info.presentes=fc.filter(ee.Filter.notNull([campo])).size();}
   ee.Dictionary(info).evaluate(function(d,e){
    if(id!==versaoPontos)return;
    if(e){infoPontos.setValue(translated('Não foi possível carregar: ')+e);return;}
    if(!d.n||d.n>5000||Object.keys(d.tipos).some(function(t){return t!=='Point';})){erro(translated('Use uma tabela de até 5.000 feições Point.'));return;}
    if(bin&&(d.presentes!==d.n||Object.keys(d.classes).some(function(v){return v!=='0'&&v!=='1';}))){erro(translated('O campo binário deve conter 0 ou 1 em todos os pontos.'));return;}
    var limpa=fc.map(function(f){return ee.Feature(f.geometry(),{Class:bin?ee.Number.parse(ee.String(f.get(campo))):1});});
    pontosAtuais={fc:limpa,binario:bin,n:d.n,origem:origem==='Asset de pontos'?idAsset(assetPts.getValue()):origem,campo:campo};
    infoPontos.setValue(d.n+translated(' pontos carregados. ')+(bin?translated('Rótulos 0/1 fornecidos.'):translated('Todos tratados como ocorrências.')));
    mapa.addLayer(limpa.filter(ee.Filter.eq('Class',1)),{color:'ff7700'},translated('Ocorrências carregadas'),true);
   });
  }
  pontosPainel.add(ui.Button(translated('Carregar / substituir pontos'),carregarPontos));

  var modeloPainel=secao(translated('6. Grade, pseudoausências e validação'));
  var escalaCampo=campo(modeloPainel,translated('Pixel de processamento e saída (m; ≥30)'),'100');
  modeloPainel.add(texto(translated('A resolução deve respeitar o levantamento de menor detalhe. 100 m é apenas o padrão inicial. Área até 250.000 km²; projeção UTM local ou global equivalente para áreas largas.')));
  var ratioCampo=campo(modeloPainel,translated('Pseudoausências por presença válida'),'3');
  var bufferCampo=campo(modeloPainel,translated('Distância de exclusão das ocorrências (m)'),'1000');
  modeloPainel.add(texto(translated('Pseudoausências são pixels amostrados da cobertura válida fora do buffer de TODAS as ocorrências na área. A validação é condicionada a esse desenho, não um teste cego de descobertas. Em modo 0/1, razão e buffer não são usados.')));
  var validacao=localizedSelect({items:['Estratificada por classe — exploratória','Blocos espaciais','Sem validação — 100% treino'],value:'Estratificada por classe — exploratória',onChange:invalidar});modeloPainel.add(validacao);
  var treinoPct=localizedSelect({items:['50','60','70','80','90'],value:'70',onChange:invalidar});modeloPainel.add(texto(translated('Percentual de treino (nas duas classes; aproximado por blocos)')));modeloPainel.add(treinoPct);
  var blocoCampo=campo(modeloPainel,translated('Lado dos blocos espaciais (m)'),'5000');
  modeloPainel.add(texto(translated('Estratificada: mesma proporção por classe, ao menos 3 pixels de treino e 1 de validação. Blocos: um bloco nunca aparece nos dois conjuntos; sem faixa de separação entre blocos. Sem validação: nenhuma métrica de teste é apresentada.')));
  var arvores=localizedSelect({items:['100','200','300','500'],value:'200',onChange:invalidar});modeloPainel.add(texto(translated('Árvores Random Forest')));modeloPainel.add(arvores);
  var seedCampo=campo(modeloPainel,translated('Semente'),'123');
  var limiarCampo=campo(modeloPainel,translated('Limiar de avaliação e camada binária (0–1)'),'0.6');
  var executar=secao(translated('7. Modelar e interpretar'));
  executar.add(ui.Button({label:translated('Preparar variáveis e treinar'),onClick:processar,style:{stretch:'horizontal',fontWeight:'bold'}}));
  executar.add(texto(translated('O escore é a resposta RF da classe 1 frente às pseudoausências/referências escolhidas. Não é probabilidade calibrada de existir um depósito. Não há distância às próprias ocorrências como variável preditora.')));
  var PALETAS={
   'Turbo — vermelho alto':['30123b','4145ab','4675ed','39a2fc','1bcfd4','24eca6','61fc6c','a4fc3c','d9e436','f8ba35','fe8b27','f45415','d62f05','a91501','7a0403'],
   'Geosoft — estilo arco-íris':['8000a0','3000c0','0000ff','0080ff','00ffff','00e890','00c040','80e000','d8f000','ffff00','ffc000','ff8000','ff4000','ff0000'],
   'Azul–amarelo–vermelho':['002b80','2389da','7ed4ed','ffffbf','fdae61','f46d43','d73027','a50026']
  };
  var paleta=localizedSelect({items:Object.keys(PALETAS),value:'Turbo — vermelho alto',onChange:function(){atualizarRampa();}});
  executar.add(texto(translated('Rampa do escore (0 baixo → 1 alto)')));executar.add(paleta);
  executar.add(texto(translated('A prévia acompanha o nível de zoom e pode diferir do raster na grade de análise. Para comparar valores em escala fixa, use o GeoTIFF.')));
  executar.add(texto(translated('Turbo amostrada; Geosoft é uma aproximação visual do arco-íris, não uma tabela proprietária exata. Mudar a rampa não retreina o modelo.')));
  var opacidade=ui.Slider({min:0,max:1,value:1,step:0.05,onChange:function(v){if(camadaResultado)camadaResultado.setOpacity(v);}});executar.add(opacidade);
  executar.add(legenda);relatorio=ui.Panel();executar.add(relatorio);
  function atualizarRampa(){
   if(camadaResultado)camadaResultado.setVisParams({min:0,max:1,palette:PALETAS[paleta.getValue()]});
   legenda.clear();legenda.add(texto(translated('Favorabilidade RF · 0 → 1 (classe mineralizada)')));
   var p=ui.Panel({layout:ui.Panel.Layout.flow('horizontal')});
   PALETAS[paleta.getValue()].forEach(function(c){p.add(ui.Label(' ',{backgroundColor:'#'+c,padding:'7px',margin:'0'}));});legenda.add(p);
  }
  function calcExpr(no,img,eps,positivo){
   function rec(n){return calcExpr(n,img,eps,positivo);}
   if(no.tipo==='num')return ee.Image.constant(no.valor);
   if(no.tipo==='banda')return img.select(no.nome);
   if(no.tipo==='neg')return rec(no.a).multiply(-1);
   if(no.tipo==='op'){
    var a=rec(no.a),b=rec(no.b);
    if(no.op==='+')return a.add(b);if(no.op==='-')return a.subtract(b);if(no.op==='*')return a.multiply(b);
    return a.divide(b.updateMask(positivo?b.gt(eps):b.abs().gt(eps)));
   }
   var x=rec(no.args[0]);
   if(no.nome==='abs')return x.abs();if(no.nome==='sqrt')return x.updateMask(x.gte(0)).sqrt();
   if(no.nome==='log')return x.updateMask(x.gt(0)).log();
   var exp=rec(no.args[1]);return x.updateMask(x.gte(0).or(exp.eq(exp.round())).and(x.neq(0).or(exp.gt(0)))).pow(exp);
  }
  function lerConfiguracao(){
   if(!areaAtual)throw new Error(translated('Carregue a geofísica e use seu limite, ou selecione outra área.'));
   if(!pontosAtuais)throw new Error(translated('Carregue os pontos na seção 5.'));
   var c={escala:inteiro(escalaCampo.getValue(),30,2000,'Pixel'),seed:inteiro(seedCampo.getValue(),0,2147483647,translated('Semente')),
    arvores:Number(arvores.getValue()),validacao:validacao.getValue(),pct:Number(treinoPct.getValue()),limiar:numero(limiarCampo.getValue()),
    elev:usarElev.getValue(),slope:usarSlope.getValue(),useLS:usarLS.getValue(),sensor:sensor.getValue(),
    inicio:inicio.getValue().trim(),fim:fim.getValue().trim(),nuvens:numero(nuvens.getValue()),eps:numero(epsilon.getValue()),denPos:denPos.getValue(),
    binario:pontosAtuais.binario,pontosOrigem:pontosAtuais.origem,campoClasse:pontosAtuais.campo,
    fontes:[],raw:[],razoes:[],bandas:[],nomes:{},ls:[],nodata:nodata.getValue().trim()===''?null:numero(nodata.getValue())};
   if(!isFinite(c.limiar)||c.limiar<0||c.limiar>1)throw new Error(translated('Limiar entre 0 e 1.'));
   if(!isFinite(c.eps)||c.eps<=0)throw new Error(translated('Epsilon positivo.'));
   if(c.nodata!==null&&!isFinite(c.nodata))throw new Error(translated('NoData inválido.'));
   if(!c.binario){c.razao=inteiro(ratioCampo.getValue(),1,10,translated('Razão de pseudoausências'));c.buffer=numero(bufferCampo.getValue());if(!isFinite(c.buffer)||c.buffer<0||c.buffer>50000)throw new Error(translated('Buffer entre 0 e 50.000 m.'));}
   if(c.validacao==='Blocos espaciais')c.bloco=inteiro(blocoCampo.getValue(),c.escala*3,200000,translated('Bloco espacial'));else c.bloco=5000;
   var aliasMap={},used={};
   fontes.forEach(function(f){
    if(!f.ativo.getValue())return;
    if(!f.imagem)throw new Error(translated('Carregue ou desative a fonte ')+f.indice+'.');
    c.fontes.push(f.caminho);
    f.linhas.forEach(function(r){
     var code=r.alias.getValue().trim().toUpperCase();
     if(!/^[A-Z][A-Z0-9_]{0,39}$/.test(code))throw new Error(translated('Código inválido na banda ')+r.banda+translated('. Use letras, números e _.'));
     if(aliasMap[code]||code==='ELEV'||code==='SLOPE'||code.indexOf('LS_')===0)throw new Error(translated('Código duplicado ou reservado: ')+code);
     aliasMap[code]={asset:f.caminho,banda:r.banda,alias:code,nome:r.nome.getValue().trim()||code};
     if(r.usar.getValue()){used[code]=true;c.raw.push(code);c.bandas.push(code);c.nomes[code]=aliasMap[code].nome;}
    });
   });
   razoes.forEach(function(r){
    if(!r.usar.getValue())return;
    var nome=r.nome.getValue().trim().toUpperCase();
    if(!/^[A-Z][A-Z0-9_]{0,39}$/.test(nome)||aliasMap[nome]||c.bandas.indexOf(nome)>=0||nome==='ELEV'||nome==='SLOPE'||nome.indexOf('LS_')===0)throw new Error(translated('Nome da derivada inválido, repetido ou reservado: ')+nome);
    var a=analisarFormula(r.formula.getValue(),Object.keys(aliasMap));
    a.bandas.forEach(function(b){used[b]=true;});
    c.razoes.push({nome:nome,formula:a.texto,ast:a.arvore});c.bandas.push(nome);c.nomes[nome]=a.texto;
   });
   c.entradas=Object.keys(used).map(function(a){return aliasMap[a];});
   if(c.elev){c.bandas.push('ELEV');c.nomes.ELEV=translated('Elevação (m)');}
   if(c.slope){c.bandas.push('SLOPE');c.nomes.SLOPE=translated('Declividade (graus)');}
   if(c.useLS){
    LSN.forEach(function(b){if(lsChecks[b].getValue())c.ls.push('LS_'+b);});
    if(lsNDVI.getValue())c.ls.push('LS_NDVI');if(lsFerro.getValue())c.ls.push('LS_RED_BLUE');if(lsOH.getValue())c.ls.push('LS_SWIR1_SWIR2');
    if(!c.ls.length)throw new Error(translated('Marque ao menos uma variável Landsat ou desative o grupo.'));
    if(!dataOK(c.inicio)||!dataOK(c.fim)||c.inicio>c.fim||(Date.parse(c.fim)-Date.parse(c.inicio))/86400000>3660)throw new Error(translated('Landsat: datas válidas, período até 10 anos.'));
    if(!isFinite(c.nuvens)||c.nuvens<0||c.nuvens>100)throw new Error(translated('Nuvens entre 0 e 100%.'));
    c.ls.forEach(function(b){c.bandas.push(b);c.nomes[b]=b;});
   }
   if(!c.bandas.length||c.bandas.length>64)throw new Error(translated('Selecione entre 1 e 64 variáveis finais.'));
   return c;
  }
  function prepararLS(img){
   return ee.Image(img.select(['SR_B2','SR_B3','SR_B4','SR_B5','SR_B6','SR_B7'],LSN)
    .multiply(0.0000275).add(-0.2).updateMask(img.select('QA_PIXEL').bitwiseAnd(63).eq(0).and(img.select('QA_RADSAT').eq(0)))
    .copyProperties(img,['system:time_start']));
  }
  function montarStack(c,area,colecao){
   var assets={},partes=[],raws=c.entradas.map(function(d){
    if(!assets[d.asset])assets[d.asset]=ee.Image(d.asset);
    var b=assets[d.asset].select(d.banda).rename(d.alias);
    if(c.nodata!==null)b=b.updateMask(b.neq(c.nodata));return b.updateMask(b.abs().lt(1e20));
   });
   if(raws.length){
    var base=ee.Image.cat(raws);
    if(c.raw.length)partes.push(base.select(c.raw));
    c.razoes.forEach(function(r){var b=calcExpr(r.ast,base,c.eps,c.denPos).rename(r.nome);partes.push(b.updateMask(b.abs().lt(1e20)));});
   }
   if(c.elev||c.slope){
    var dem=ee.Image('USGS/SRTMGL1_003').select('elevation');
    if(c.elev)partes.push(dem.rename('ELEV'));if(c.slope)partes.push(ee.Terrain.slope(dem).rename('SLOPE'));
   }
   if(c.useLS){
    var preparadas=colecao.map(prepararLS),necessarias={};
    c.ls.forEach(function(b){
     if(b==='LS_NDVI'){necessarias.NIR=true;necessarias.RED=true;}
     else if(b==='LS_RED_BLUE'){necessarias.RED=true;necessarias.BLUE=true;}
     else if(b==='LS_SWIR1_SWIR2'){necessarias.SWIR1=true;necessarias.SWIR2=true;}
     else necessarias[b.slice(3)]=true;
    });
    var med=preparadas.select(Object.keys(necessarias)).median(),imgs=[];
    c.ls.forEach(function(b){
     if(b==='LS_NDVI'){var den=med.select('NIR').add(med.select('RED'));imgs.push(med.select('NIR').subtract(med.select('RED')).divide(den.updateMask(den.abs().gt(c.eps))).rename(b));}
     else if(b==='LS_RED_BLUE')imgs.push(med.select('RED').divide(med.select('BLUE').updateMask(med.select('BLUE').gt(c.eps))).rename(b));
     else if(b==='LS_SWIR1_SWIR2')imgs.push(med.select('SWIR1').divide(med.select('SWIR2').updateMask(med.select('SWIR2').gt(c.eps))).rename(b));
     else imgs.push(med.select(b.slice(3)).rename(b));
    });
    partes.push(ee.Image.cat(imgs));
    mapa.addLayer(preparadas.select(['RED','GREEN','BLUE']).median().clip(area),{bands:['RED','GREEN','BLUE'],min:0,max:0.3},translated('Landsat — mediana'),false);
   }
   var stack=ee.Image.cat(partes).select(c.bandas).toFloat().clip(area).setDefaultProjection(ee.Projection(c.crs).atScale(c.escala));
   // Não forçar reproject(): ao afastar o mapa isso exige pixels finos em extensão enorme.
   // sampleRegions/stratifiedSample e downloads já definem a grade explicitamente.
   // A prévia interativa é calculada na escala de visualização, não é um raster persistido.
   var mask=stack.mask().reduce(ee.Reducer.min()).and(stack.abs().lt(1e20).reduce(ee.Reducer.min()));
   return stack.updateMask(mask);
  }
  function processar(){
   var c;try{c=lerConfiguracao();}catch(e){erro(e.message);return;}
   var pts=pontosAtuais.fc,area=areaAtual;invalidar();var id=versao;
   erro(translated('Conferindo área, projeção e dados…'));
   ee.Dictionary({km2:area.area(10).divide(1e6),limites:area.bounds(10,'EPSG:4326').coordinates()}).evaluate(function(a,e){
    if(id!==versao)return;if(e){erro(translated('Área indisponível: ')+e);return;}
    if(!a.km2||a.km2>250000){erro(translated('Limite interativo: área maior que zero e até 250.000 km². Desenhe ou importe um recorte menor.'));return;}
    var xs=a.limites[0].map(function(p){return p[0];}),ys=a.limites[0].map(function(p){return p[1];});
    var w=Math.min.apply(null,xs),east=Math.max.apply(null,xs),s=Math.min.apply(null,ys),n=Math.max.apply(null,ys);
    if(east-w>180||s< -80||n>84){erro(translated('Use uma área entre 80°S e 84°N, sem cruzar o antimeridiano.'));return;}
    var z=Math.max(1,Math.min(60,Math.floor(((w+east)/2+180)/6)+1));
    c.crs=east-w<=6?'EPSG:'+(((s+n)/2>=0?32600:32700)+z):'EPSG:6933';c.areaKm2=a.km2;
    c.areaGeoJSON=area; // retirado do JSON de parâmetros; geometria exportada separadamente
    function seguir(col,qtd){
     if(id!==versao)return;c.cenas=qtd;
     var stack=montarStack(c,area,col);
     mapa.addLayer(stack.mask().reduce(ee.Reducer.min()).selfMask(),{palette:['33bb77']},translated('Cobertura comum válida'),false);
     relatorio.add(texto(c.bandas.length+translated(' variáveis | ')+a.km2.toFixed(1)+' km² | '+c.crs+' | '+c.escala+' m'));
     relatorio.add(texto(translated('Variáveis: ')+c.bandas.join(', ')));
     if((c.elev||c.slope)&&(s< -56||n>60))relatorio.add(texto(translated('Parte da área está fora do SRTM: o resultado será mascarado ali. Desative relevo se não desejar essa restrição.')));
     prepararAmostras(stack,area,pts,c,id);
    }
    if(!c.useLS){seguir(null,0);return;}
    var col=ee.ImageCollection(c.sensor==='Landsat 8'?'LANDSAT/LC08/C02/T1_L2':'LANDSAT/LC09/C02/T1_L2')
     .filterBounds(area).filterDate(c.inicio,ee.Date(c.fim).advance(1,'day')).filter(ee.Filter.lte('CLOUD_COVER',c.nuvens));
    col.size().evaluate(function(q,err){
     if(id!==versao)return;if(err||!q||q>2000){erro(err||(!q?translated('Sem cenas Landsat. Ajuste sensor/período/nuvens ou desative Landsat.'):translated('Mais de 2000 cenas. Reduza área ou período.')));return;}seguir(col,q);
    });
   });
  }
  function chavesPixels(fc,c){
   return fc.map(function(f){
    var x=f.getNumber('grid_x').floor().toLong(),y=f.getNumber('grid_y').floor().toLong();
    return f.set({pixel:x.format('%d').cat('_').cat(y.format('%d')),
     bloco:x.multiply(c.escala).divide(c.bloco).floor().toLong().format('%d').cat('_').cat(y.multiply(c.escala).divide(c.bloco).floor().toLong().format('%d'))});
   });
  }
  function prepararAmostras(stack,area,pts,c,id){
   erro(translated('Amostrando pontos na grade e conferindo cobertura…'));
   var grade=ee.Projection(c.crs).atScale(c.escala),xy=ee.Image.pixelCoordinates(grade).rename(['grid_x','grid_y']);
   var dentro=pts.filterBounds(area),pos=dentro.filter(ee.Filter.eq('Class',1));
   var brutas=stack.addBands(xy).sampleRegions({collection:dentro,properties:['Class'],projection:grade,scale:c.escala,geometries:true,tileScale:8});
   var unicas=chavesPixels(brutas,c).distinct(['pixel','Class']);
   ee.Dictionary({entrada:dentro.aggregate_histogram('Class'),aposMascara:brutas.aggregate_histogram('Class'),
    unicas:unicas.aggregate_histogram('Class'),n:unicas.size(),pixels:unicas.aggregate_count_distinct('pixel')}).evaluate(function(d,e){
    if(id!==versao)return;if(e){erro(translated('Erro nas amostras: ')+e);return;}
    if(d.n!==d.pixels){erro(translated('Há rótulos 0 e 1 no mesmo pixel. Corrija a tabela ou use uma grade mais fina compatível com os dados.'));return;}
    c.diagnostico=d;
    relatorio.add(texto(translated('Pontos na área: ')+JSON.stringify(d.entrada)+translated('\nApós máscaras: ')+JSON.stringify(d.aposMascara)+translated('\nPixels únicos: ')+JSON.stringify(d.unicas)));
    var np=Number(d.unicas['1']||0);
    if(np<3){erro(translated('Menos de 3 pixels mineralizados válidos. Confira área, máscaras, razões e resolução.'));return;}
    if(c.binario){dividirETreinar(stack,area,unicas,c,id);return;}
    var pedido=np*c.razao;if(pedido>20000){erro(translated('Mais de 20.000 pseudoausências solicitadas. Reduza a razão.'));return;}
    var reg=c.buffer>0?area.difference(pos.geometry(10).buffer(c.buffer,10),10):area;
    reg.area(10).evaluate(function(m2,err){
     if(id!==versao)return;if(err||!m2||m2<=0){erro(translated('Não há área elegível fora do buffer. Reduza o buffer ou amplie a área.'));return;}
     erro(translated('Sorteando ')+pedido+translated(' pseudoausências na cobertura válida…'));
     var neg=stack.addBands(xy).addBands(ee.Image.constant(0).rename('Class').toInt()).stratifiedSample({
      numPoints:pedido,classBand:'Class',region:reg,projection:grade,scale:c.escala,seed:c.seed,dropNulls:true,tileScale:8,geometries:true
     });
     neg=chavesPixels(neg,c);
     var pres=unicas.filter(ee.Filter.eq('Class',1));
     neg=ee.FeatureCollection(ee.Join.inverted().apply(neg,pres,ee.Filter.equals({leftField:'pixel',rightField:'pixel'})));
     c.pseudoSolicitadas=pedido;c.areaNegativaKm2=m2/1e6;
     dividirETreinar(stack,area,pres.merge(neg),c,id);
    });
   });
  }
  function dividirETreinar(stack,area,amostras,c,id){
   amostras=amostras.distinct(['pixel','Class']);
   amostras=amostras.randomColumn('rand',c.seed,'uniform',[c.validacao==='Blocos espaciais'?'bloco':'pixel']);
   amostras.aggregate_histogram('Class').evaluate(function(h,e){
    if(id!==versao)return;if(e){erro(translated('Erro na amostragem: ')+e);return;}
    var min=c.validacao==='Sem validação — 100% treino'?3:4;
    if(Number(h['0']||0)<min||Number(h['1']||0)<min){erro(translated('São necessários pelo menos ')+min+translated(' pixels válidos de cada classe. Obtido: ')+JSON.stringify(h));return;}
    c.amostrasFinais=h;
    relatorio.add(texto(translated('Amostras finais: ')+JSON.stringify(h)+(c.binario?'':translated(' | pseudoausências solicitadas: ')+c.pseudoSolicitadas)));
    if(!c.binario&&Number(h['0'])<c.pseudoSolicitadas)relatorio.add(texto(translated('A cobertura/buffer não permitiu obter todas as pseudoausências. A proporção real acima será usada.')));
    var treino,teste;
    if(c.validacao==='Sem validação — 100% treino'){treino=amostras;teste=amostras.limit(0);}
    else if(c.validacao==='Blocos espaciais'){treino=amostras.filter(ee.Filter.lt('rand',c.pct/100));teste=amostras.filter(ee.Filter.gte('rand',c.pct/100));}
    else{
     treino=ee.FeatureCollection([]);teste=ee.FeatureCollection([]);
     [0,1].forEach(function(cl){
      var n=Number(h[String(cl)]),nt=Math.max(3,Math.min(n-1,Math.round(n*c.pct/100)));
      var lista=amostras.filter(ee.Filter.eq('Class',cl)).sort('rand').toList(n);
      treino=treino.merge(ee.FeatureCollection(lista.slice(0,nt)));teste=teste.merge(ee.FeatureCollection(lista.slice(nt)));
     });
    }
    ee.Dictionary({treino:treino.aggregate_histogram('Class'),teste:teste.aggregate_histogram('Class'),
     blocosPos:amostras.filter(ee.Filter.eq('Class',1)).aggregate_count_distinct('bloco')}).evaluate(function(cont,err){
     if(id!==versao)return;if(err){erro(translated('Erro na divisão: ')+err);return;}
     if(Number(cont.treino['0']||0)<3||Number(cont.treino['1']||0)<3){erro(translated('Divisão sem pelo menos 3 pixels de treino por classe. Confira quantidade e distribuição dos blocos.'));return;}
     if(c.validacao!=='Sem validação — 100% treino'&&(!cont.teste['0']||!cont.teste['1'])){erro(translated('Validação sem uma das classes. Use mais blocos com ocorrências, reveja o tamanho dos blocos ou escolha conscientemente outro modo.'));return;}
     c.divisao=cont;
     relatorio.add(texto(translated('Treino: ')+JSON.stringify(cont.treino)+translated(' | validação: ')+JSON.stringify(cont.teste)+translated('\nBlocos com presenças: ')+cont.blocosPos));
     treinarModelo(stack,area,treino,teste,c,id);
    });
   });
  }
  function metricasRows(rows,limiar){
   var tn=0,fp=0,fn=0,tp=0;
   rows.forEach(function(r){var pred=r[1]>=limiar;if(r[0]===1){if(pred)tp++;else fn++;}else{if(pred)fp++;else tn++;}});
   var n=tp+tn+fp+fn,precision=tp+fp?tp/(tp+fp):null,recall=tp+fn?tp/(tp+fn):null,spec=tn+fp?tn/(tn+fp):null;
   return {limiar:limiar,tn:tn,fp:fp,fn:fn,tp:tp,acuracia:n?(tp+tn)/n:null,precision:precision,recall:recall,
    f1:2*tp+fp+fn?2*tp/(2*tp+fp+fn):null,especificidade:spec,
    acuracia_balanceada:recall!==null&&spec!==null?(recall+spec)/2:null};
  }
  function fmt(x){return x===null||x===undefined?translated('n/d'):Number(x).toFixed(3);}
  function treinarModelo(stack,area,treino,teste,c,id){
   erro(translated('Treinando Random Forest e avaliando…'));
   var modelo=ee.Classifier.smileRandomForest({numberOfTrees:c.arvores,seed:c.seed})
    .setOutputMode('MULTIPROBABILITY').train({features:treino,classProperty:'Class',inputProperties:c.bandas});
   // Treino verificado com ambas as classes 0/1: índice 1 é explicitamente a classe 1.
   var prob=stack.classify(modelo).arrayFlatten([['p0','p1']]).select('p1').rename('favorabilidade');
   var validos=teste.classify(modelo,'vetor').map(function(f){
    var v=ee.Number(ee.Array(f.get('vetor')).get([1]));
    return ee.Feature(f.geometry(),{Class:f.get('Class'),favorabilidade:v,ClassPred:v.gte(c.limiar).int(),
     pixel:f.get('pixel'),bloco:f.get('bloco'),_res:ee.List([f.get('Class'),v])});
   });
   var consulta={importancia:ee.Dictionary(modelo.explain().get('importance'))};
   if(c.validacao!=='Sem validação — 100% treino')consulta.scores=validos.aggregate_array('_res');
   ee.Dictionary(consulta).evaluate(function(d,e){
    if(id!==versao)return;if(e){erro(translated('Falha no treino/validação: ')+e+translated('. Confira dados e reduza o tamanho se necessário.'));return;}
    camadaResultado=ui.Map.Layer(prob,{min:0,max:1,palette:PALETAS[paleta.getValue()]},translated('Favorabilidade RF — classe 1'),true,opacidade.getValue());mapa.layers().add(camadaResultado);
    mapa.addLayer(prob.gte(c.limiar).selfMask(),{palette:['ff0000']},translated('Escore ≥ ')+c.limiar,false);
    mapa.addLayer(treino.filter(ee.Filter.eq('Class',1)),{color:'ffffff'},translated('Presenças — treino'),false);
    mapa.addLayer(teste.filter(ee.Filter.eq('Class',1)),{color:'ff00ff'},translated('Presenças — validação'),false);
    atualizarRampa();
    var total=Object.keys(d.importancia).reduce(function(s,k){return s+d.importancia[k];},0);
    var imp=Object.keys(d.importancia).map(function(k){return {banda:k,significado:c.nomes[k]||k,importancia:total?100*d.importancia[k]/total:0};}).sort(function(a,b){return b.importancia-a.importancia;});
    relatorio.add(titulo(translated('Importância interna do Random Forest')));
    imp.forEach(function(x){relatorio.add(texto(x.banda+' · '+x.importancia.toFixed(2)+'% · '+x.significado));});
    relatorio.add(texto(translated('Importância por impureza: pode ser dividida entre variáveis correlacionadas. Não demonstra causalidade nem identificação de minério.')));
    var metrics=null,curva=[];
    if(c.validacao==='Sem validação — 100% treino')relatorio.add(texto(translated('SEM VALIDAÇÃO: todas as amostras válidas foram usadas no treino. Não há estimativa independente de desempenho.')));
    else{
     metrics=metricasRows(d.scores,c.limiar);
     relatorio.add(titulo(translated('Validação · limiar ')+c.limiar));
     relatorio.add(texto(translated('Matriz (linhas reais 0/1, colunas previstas 0/1):\n')+metrics.tn+' | '+metrics.fp+'\n'+metrics.fn+' | '+metrics.tp));
     relatorio.add(texto(translated('Acurácia: ')+fmt(metrics.acuracia)+translated(' | balanceada: ')+fmt(metrics.acuracia_balanceada)+
      translated('\nPrecisão: ')+fmt(metrics.precision)+translated(' | revocação: ')+fmt(metrics.recall)+' | F1: '+fmt(metrics.f1)));
     relatorio.add(texto(translated('n/d = denominador zero. Métricas dependem do desenho amostral e da proporção de pseudoausências. Validação aleatória pode ser otimista por proximidade espacial.')));
     for(var j=0;j<=20;j++)curva.push(metricasRows(d.scores,j/20));
     var cf=ee.FeatureCollection(curva.map(function(r){return ee.Feature(null,r);}));
     relatorio.add(ui.Chart.feature.byFeature(cf,'limiar',['precision','recall','f1']).setChartType('LineChart').setSeriesNames([translated('Precisão'),translated('Revocação'),'F1'])
      .setOptions({title:translated('Sensibilidade ao limiar — exploratória'),hAxis:{title:translated('Limiar')},vAxis:{viewWindow:{min:0,max:1}},lineWidth:2,pointSize:3}));
     relatorio.add(texto(translated('A curva não seleciona um limiar automaticamente. Se a usar para escolher o limiar, será necessário outro teste independente.')));
    }
    var marcadas=treino.map(function(f){return f.set('particao','treino');}).merge(teste.map(function(f){return f.set('particao','validacao');}));
    produtoAtual={imagem:prob,area:area,config:c,importancia:imp,metricas:metrics,curva:curva,validos:validos,amostras:marcadas};
    erro(translated('Modelo pronto. Vermelho = maior escore da classe mineralizada. Confira cobertura, amostras e validação antes de interpretar.'));
   });
  }
  var saidas=secao(translated('8. Downloads e rastreabilidade'));
  saidas.add(texto(translated('GeoTIFF Float32 do escore 0–1; -9999 fora da cobertura. A rampa é visual: o raster preserva valores numéricos. Blocos usam a mesma grade e podem ser unidos no QGIS.')));
  var tipoDownload=localizedSelect({items:['Escore numérico Float32','Cores da rampa + VALID'],value:'Escore numérico Float32',onChange:function(){downloads.clear();downloadReq++;}});saidas.add(tipoDownload);
  var downloadReq=0;
  function tabelaDownload(fc,format,nome,selectors){
   var id=versao;
   fc.getDownloadURL(format,selectors||null,nome,function(url,e){
    if(id!==versao)return;if(e||!url){erro(translated('Erro no download: ')+(e||translated('sem URL')));return;}
    downloads.add(ui.Label({value:translated('BAIXAR ')+nome+' · '+format,targetUrl:url,style:{color:'#1565c0'}}));
   });
  }
  function exigirProduto(){if(!produtoAtual){erro(translated('Treine um modelo primeiro.'));return false;}return true;}
  saidas.add(ui.Button(translated('Importância das variáveis CSV'),function(){
   if(!exigirProduto())return;tabelaDownload(ee.FeatureCollection(produtoAtual.importancia.map(function(x){return ee.Feature(null,x);})), 'CSV','Geoapps_importancia');
  }));
  saidas.add(ui.Button(translated('Validação e curva de limiares CSV'),function(){
   if(!exigirProduto())return;
   if(!produtoAtual.metricas){erro(translated('Este modelo foi treinado sem validação.'));return;}
   tabelaDownload(ee.FeatureCollection(produtoAtual.curva.map(function(x){return ee.Feature(null,x);})), 'CSV','Geoapps_metricas_por_limiar');
   tabelaDownload(produtoAtual.validos,'CSV','Geoapps_pontos_validacao',['Class','favorabilidade','ClassPred','pixel','bloco']);
  }));
  saidas.add(ui.Button(translated('Amostras efetivas GeoJSON (treino + validação)'),function(){
   if(!exigirProduto())return;tabelaDownload(produtoAtual.amostras,'GeoJSON','Geoapps_amostras',produtoAtual.config.bandas.concat(['Class','pixel','bloco','particao']));
  }));
  saidas.add(ui.Button(translated('Área utilizada GeoJSON'),function(){
   if(!exigirProduto())return;tabelaDownload(ee.FeatureCollection([ee.Feature(produtoAtual.area,{nome:'area_modelo'})]),'GeoJSON','Geoapps_area');
  }));
  saidas.add(ui.Button(translated('Configuração e bandas CSV'),function(){
   if(!exigirProduto())return;
   var p=produtoAtual,conf={};Object.keys(p.config).forEach(function(k){if(k!=='areaGeoJSON')conf[k]=p.config[k];});
   conf.rampa=paleta.getValue();conf.versao_app='0.1.0';
   tabelaDownload(ee.FeatureCollection([ee.Feature(null,{configuracao_json:JSON.stringify(conf),metricas_json:JSON.stringify(p.metricas)})]),'CSV','Geoapps_configuracao');
  }));
  function planejarBlocos(w,h,lado){
   var bs=[];for(var y=0;y<h;y+=lado)for(var x=0;x<w;x+=lado)bs.push({x:x,y:y,w:Math.min(lado,w-x),h:Math.min(lado,h-y)});
   return bs;
  }
  function prepararDownload(){
   if(!exigirProduto())return;
   var p=produtoAtual,c=p.config,id=versao,req=++downloadReq,visual=tipoDownload.getValue().indexOf('Cores')===0;
   downloads.clear();erro(translated('Preparando arquivos…'));
   var cores=PALETAS[paleta.getValue()].slice();
   p.area.bounds(10,ee.Projection(c.crs)).coordinates().evaluate(function(coords,e){
    if(id!==versao||req!==downloadReq)return;if(e){erro(translated('Erro na grade: ')+e);return;}
    var xs=coords[0].map(function(x){return x[0];}),ys=coords[0].map(function(x){return x[1];});
    var xmin=Math.floor(Math.min.apply(null,xs)/c.escala)*c.escala,ymax=Math.ceil(Math.max.apply(null,ys)/c.escala)*c.escala;
    var w=Math.ceil((Math.max.apply(null,xs)-xmin)/c.escala),h=Math.ceil((ymax-Math.min.apply(null,ys))/c.escala);
    var lado = 1024;
  var unico = w <= lado && h <= lado;
    var total=unico?1:Math.ceil(w/lado)*Math.ceil(h/lado);
    if(total>256){erro(translated('Mais de 256 blocos. Reduza a área ou aumente o pixel e retreine.'));return;}
    var blocos=unico?[{x:0,y:0,w:w,h:h}]:planejarBlocos(w,h,lado),img;
    if(visual){
     var valid=p.imagem.mask().reduce(ee.Reducer.min()).gt(0).multiply(255).unmask(0,false).toByte().rename('VALID');
     img=p.imagem.visualize({min:0,max:1,palette:cores}).unmask(0,false).addBands(valid);
    }else img=p.imagem.toFloat().unmask(-9999,false);
    downloads.add(texto(total+translated(' arquivo(s), ')+c.crs+', pixel '+c.escala+' m. '+(visual?translated('RGB Byte + VALID (255 válido). Rampa congelada ao preparar.'):translated('Float32. Para o download direto, configure -9999 como NoData.'))));
    var ocupado=false;
    blocos.forEach(function(b,k){
     var row=ui.Panel(),links=ui.Panel(),nome='Geoapps_Favorabilidade_'+(visual?'cores':'escore')+'_'+(k+1);
     var grid={name:nome,crs:c.crs,crs_transform:[c.escala,0,xmin+b.x*c.escala,0,-c.escala,ymax-b.y*c.escala],
       dimensions:[b.w,b.h],format:'GEO_TIFF',filePerBand:false};
     var btn=ui.Button(translated('Gerar arquivo ')+(k+1),function(){
      if(id!==versao||req!==downloadReq)return;
      if(ocupado){erro(translated('Aguarde o link atual.'));return;}
      ocupado=true;btn.setDisabled(true);links.clear();
      function pronto(url,err){
       ocupado=false;if(id!==versao||req!==downloadReq)return;
       btn.setDisabled(false);
       if(err||!url){erro(translated('Falha no arquivo ')+(k+1)+': '+(err||translated('sem URL')));return;}
       links.add(ui.Label({value:translated('BAIXAR ')+nome+'.tif',targetUrl:url,style:{color:'#1565c0'}}));
       erro(translated('Link pronto. Se necessário, renomeie o arquivo como indicado no link.'));
      }
      try{img.getDownloadURL(grid,pronto);}catch(ex){pronto(null,ex.message);}
     });row.add(btn);
     if(!visual) addNoDataExport(row,img,grid);
     row.add(links);downloads.add(row);
    });
    erro(translated('Arquivos preparados. Gere os links sob demanda.'));
   });
  }
  saidas.add(ui.Button({label:translated('Preparar GeoTIFF / blocos'),onClick:prepararDownload,style:{stretch:'horizontal'}}));
  saidas.add(downloads);
  resultado.style().set({position:'bottom-center',backgroundColor:'#ffffff',padding:'8px',width:'390px'});
  mapa.add(resultado);
  painel.add(texto(translated('Fontes: Assets fornecidos pelo usuário; USGS Landsat C2 L2 e SRTM. Geofísica: confira unidades, NoData e processamento antes de modelar. Limites interativos são deste app, não quotas universais do GEE.')));
  var fonteInicial=adicionarFonte(PADRAO_GEOF);
  geofPainel.add(texto(translated('O raster geofísico e os pontos de ferro do MS têm leitura pública. Clique em Carregar raster e pontos indicados para usar o exemplo. Confira as bandas e unidades antes do treino.')));
  geofPainel.add(ui.Button(translated('Carregar raster e pontos indicados'),function(){
    carregarFonte(fonteInicial,true);
    carregarPontos();
  }));
}

startApp("en");
