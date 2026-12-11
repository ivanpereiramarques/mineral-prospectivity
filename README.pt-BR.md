# Mineral Prospectivity

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25077982.svg)](https://doi.org/10.5281/zenodo.25077982)

[English](README.md)

Mapeie favorabilidade mineral relativa com Random Forest binário, variáveis geofísicas, relevo e Landsat opcionais e pontos de ocorrência ou de referência 0/1.

## Executar no Code Editor

Abra um script novo no Code Editor da sua conta pessoal, selecione seu projeto Cloud registrado no Earth Engine, cole todo o conteúdo de [src/app.js](src/app.js) e clique em **Run**. O idioma inicial é inglês. Escolha **Português (Brasil)** no seletor. Confirmar a troca inicia uma nova sessão. Salve antes as amostras e saídas que deseja conservar.

1. Clique em **Carregar raster e pontos indicados** para usar o raster geofísico e a tabela de ocorrências de ferro de Mato Grosso do Sul. Os dois caminhos já vêm preenchidos. Para outro estudo, substitua os IDs ou informe pontos por CSV/GeoJSON.
2. Confirme bandas, unidades, razões, área e grade. Escolha rótulos binários ou presenças com pseudoausências fora do buffer. Defina validação, semente e limiar.
3. Clique em **Preparar variáveis e treinar**. Examine cobertura, contagens, importância, matriz e curva de limiares. Exporte o escore, as amostras e a configuração.

Para gerar um GeoTIFF numérico com NoData gravado no arquivo, escolha **GeoTIFF com NoData → Drive** para o arquivo ou bloco desejado e inicie a tarefa em **Tasks → Run** no Code Editor. A tarefa usa os mesmos pixels Float32 e a mesma grade alinhada e grava `-9999` nos metadados do TIFF. O download direto usa o mesmo valor para pixels sem dados. Para um download direto já existente, `gdal_translate -a_nodata -9999 entrada.tif saida.tif` grava uma cópia com NoData.

## Método, resultados e dependências

O RF original usa a resposta da classe 1 em MULTIPROBABILITY. Os negativos podem ser fornecidos ou sorteados em pixels válidos fora do buffer de todas as ocorrências. As opções são validação estratificada, espacial ou desativada. Os escores expressam favorabilidade relativa. Inferir probabilidade de depósito exige calibração independente.

O exemplo conserva `projects/projetos-sgb-cprm/assets/MS/CompGeof1` e `projects/projetos-sgb-cprm/assets/MS/Ferro`. A leitura começa ao clicar em carregar. Confira b1 ASA, b2 SUSC, b3 CT, b4 K, b5 TH e b6 U com os metadados do levantamento. Os dois assets têm leitura pública no Earth Engine. Você pode usá-los para treinar o modelo no seu projeto registrado, sem solicitar acesso individual. As condições para redistribuição de cópias dos dados ainda precisam ser verificadas.

## Revisão local

Edição pessoal `0.1.0`, derivada da versão 1.2 do script. O inventário inclui o link do original, sua cópia íntegra e o SHA-256. A comparação local abrangeu métricas binárias nos limiares 0, 0,5 e 1, interpretação de razões geofísicas e entrada de pontos CSV. Execute `node --test tests/methods.cjs` nesta pasta. O teste em projeto pessoal confirmou a seleção por coordenadas, o raster de seis bandas do MS, 492 pontos de ocorrência e um bloco de favorabilidade. A cópia com NoData gravado localmente preservou todos os escores. [Métodos e procedência](docs/methods.md)

## Autor e citação

Ivan Pereira Marques · [ORCID](https://orcid.org/0000-0001-7817-3831). O aplicativo deriva dos scripts da pesquisa de doutorado no Instituto de Geociências da Universidade de São Paulo. O código do aplicativo está sob a Licença Pública Geral GNU, somente versão 3 (SPDX `GPL-3.0-only`). Os dados externos mantêm suas respectivas condições de uso. [Licença](LICENSE) [Citação do software](CITATION.cff) · [Tese de doutorado](https://doi.org/10.11606/T.44.2023.tde-04082023-123631)

Para citar a versão 0.1.0, use o [DOI da versão no Zenodo](https://doi.org/10.5281/zenodo.25077983).
