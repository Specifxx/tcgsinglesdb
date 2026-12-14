# TCG Singles DB card scanner: image coverage and accuracy, 2026-12-14

Model claude-haiku-5-5 (one read a photo) + TCG Singles DB's matcher. Pass: found >= 95% and wrong match <= 1%.

## pokemon: NOT YET

Image coverage: 97.7% of 700 sampled US$1+ cards and 98.0% of 300 sampled cards of any price have a real picture (placeholders 0, missing 22). 28245 of 28847 cards carry a printed number.

740 images of 148 cards (3 sampled cards had no picture). Errors 0. Median model time 1.14 s. Picker median 9 printings.

#### All

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| all | 740 | 93.0% | 63.8% | 1.2% | 2.0% |

#### By condition

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| tilted on a table | 148 | 93.9% | 73.6% | 1.4% | 2.0% |
| far and small | 148 | 91.9% | 35.8% | 0.7% | 2.0% |
| glare | 148 | 92.6% | 73.0% | 2.0% | 2.0% |
| dim light | 148 | 93.9% | 63.5% | 0.7% | 2.0% |
| foil sheen | 148 | 92.6% | 73.0% | 1.4% | 2.0% |

#### By kind of card

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| US$1+ | 340 | 98.5% | 86.2% | 0.6% | 0.0% |
| look-alike | 285 | 84.9% | 43.2% | 1.1% | 5.3% |
| any | 115 | 96.5% | 48.7% | 3.5% | 0.0% |

#### Misses (up to 20)

| truth | number | condition | result | read |
|---|---|---|---|---|
| Pikachu EX | XY84 | far and small | pick | {"isTradingCard":true,"game":"pokemon","name":"Pikachu EX","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Scyther | 45/53 | far and small | match WRONG | {"isTradingCard":true,"game":"pokemon","name":"Scyther","setCode":null,"collectorNumber":"123","promoStamp":false,"language":"en","firstEdition":false} |
| Scyther | 45/53 | glare | match WRONG | {"isTradingCard":true,"game":"pokemon","name":"Scyther","setCode":null,"collectorNumber":"123","promoStamp":true,"language":"en","firstEdition":false} |
| Vulpix (Shiny) | SH6 | tilted on a table | pick | {"isTradingCard":true,"game":"pokemon","name":"Vulpix","setCode":null,"collectorNumber":"5/146","promoStamp":false,"language":"en","firstEdition":false} |
| Vulpix (Shiny) | SH6 | foil sheen | pick | {"isTradingCard":true,"game":"pokemon","name":"Vulpix","setCode":null,"collectorNumber":"5/46","promoStamp":false,"language":"en","firstEdition":false} |
| Empoleon FB | 27 | tilted on a table | match WRONG | {"isTradingCard":true,"game":"pokemon","name":"Empoleon FB","setCode":null,"collectorNumber":"27/147","promoStamp":false,"language":"en","firstEdition":false} |
| Empoleon FB | 27 | glare | match WRONG | {"isTradingCard":true,"game":"pokemon","name":"Empoleon FB","setCode":null,"collectorNumber":"27/147","promoStamp":false,"language":"en","firstEdition":false} |
| Empoleon FB | 27 | foil sheen | match WRONG | {"isTradingCard":true,"game":"pokemon","name":"Empoleon FB","setCode":null,"collectorNumber":"27/147","promoStamp":false,"language":"en","firstEdition":false} |
| Raichu (#19 Non-Holo) | 19/30 | tilted on a table | pick | {"isTradingCard":true,"game":"pokemon","name":"Raichu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Raichu (#19 Non-Holo) | 19/30 | glare | pick | {"isTradingCard":true,"game":"pokemon","name":"Raichu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Raichu (#19 Non-Holo) | 19/30 | foil sheen | pick | {"isTradingCard":true,"game":"pokemon","name":"Raichu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Raichu (#19 Non-Holo) | 19/30 | far and small | pick | {"isTradingCard":true,"game":"pokemon","name":"Raichu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Raichu (#19 Non-Holo) | 19/30 | dim light | pick | {"isTradingCard":true,"game":"pokemon","name":"Raichu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Pikachu (Snap) | 4 | glare | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":"26","promoStamp":true,"language":"es","firstEdition":false} |
| Pikachu (Snap) | 4 | dim light | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":null,"promoStamp":true,"language":"es","firstEdition":false} |
| Pikachu (Snap) | 4 | tilted on a table | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":"26","promoStamp":true,"language":"es","firstEdition":false} |
| Pikachu (Snap) | 4 | foil sheen | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":"26","promoStamp":true,"language":"es","firstEdition":false} |
| Pikachu (Snap) | 4 | far and small | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"es","firstEdition":false} |
| Pikachu (Movie) | 4 | tilted on a table | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"nl","firstEdition":false} |
| Pikachu (Movie) | 4 | dim light | none | {"isTradingCard":true,"game":"pokemon","name":"Pikachu","setCode":null,"collectorNumber":"4","promoStamp":false,"language":"nl","firstEdition":false} |

## yugioh: PASS

Image coverage: 98.4% of 700 sampled US$1+ cards and 99.0% of 300 sampled cards of any price have a real picture (placeholders 0, missing 14). 46788 of 46804 cards carry a printed number.

740 images of 148 cards (3 sampled cards had no picture). Errors 0. Median model time 1.20 s. Picker median 6 printings.

#### All

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| all | 740 | 97.3% | 64.5% | 0.1% | 0.4% |

#### By condition

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| far and small | 148 | 94.6% | 52.7% | 0.7% | 0.7% |
| tilted on a table | 148 | 98.0% | 70.3% | 0.0% | 0.0% |
| dim light | 148 | 97.3% | 57.4% | 0.0% | 0.7% |
| glare | 148 | 98.6% | 70.9% | 0.0% | 0.0% |
| foil sheen | 148 | 98.0% | 70.9% | 0.0% | 0.7% |

#### By kind of card

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| US$1+ | 335 | 98.5% | 74.6% | 0.3% | 0.9% |
| look-alike | 295 | 94.9% | 49.8% | 0.0% | 0.0% |
| any | 110 | 100.0% | 72.7% | 0.0% | 0.0% |

#### Misses (up to 20)

| truth | number | condition | result | read |
|---|---|---|---|---|
| Elemental Hero Mudballman | MDP2-EN002 | foil sheen | none | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Magmaman","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Mudballman | MDP2-EN002 | dim light | none | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Magmaster","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Mudballman | MDP2-EN002 | far and small | none | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Magma Man","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Super Polymerization | PTDN-EN046 | dim light | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":true} |
| Koa'ki Meiru Guardian | SESL-EN048 | far and small | match WRONG | {"isTradingCard":true,"game":"yugioh","name":"Koa'ki Meiru Guardian","setCode":"SESL","collectorNumber":"SESL-EN049","promoStamp":false,"language":"en","firstEdition":true} |
| Dragon Spirit of White (Quarter Century Secret Rare) | RA04-EN265 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Blue-Eyes White Dragon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":true} |
| Mystical Space Typhoon (Blue) | DL09-EN014 | tilted on a table | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mystical Space Typhoon (Blue) | DL09-EN014 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mystical Space Typhoon (Blue) | DL09-EN014 | foil sheen | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mystical Space Typhoon (Blue) | DL09-EN014 | dim light | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mystical Space Typhoon (Blue) | DL09-EN014 | glare | pick | {"isTradingCard":true,"game":"yugioh","name":"Mystical Space Typhoon","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Colossal Fighter (Bronze) | DL09-EN012 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Colossal Fighter","setCode":"DL01","collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Neos (Purple) | DL12-EN001 | tilted on a table | pick | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Neos","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Neos (Purple) | DL12-EN001 | glare | pick | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Neos","setCode":"DL12","collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Neos (Purple) | DL12-EN001 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Neos","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Neos (Purple) | DL12-EN001 | dim light | pick | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Neos","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Elemental Hero Neos (Purple) | DL12-EN001 | foil sheen | pick | {"isTradingCard":true,"game":"yugioh","name":"Elemental Hero Neos","setCode":"DL12","collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Number C32: Shark Drake Veiss | ABYR-EN039 | tilted on a table | pick | {"isTradingCard":true,"game":"yugioh","name":"Number 39: Utopia Ray Drake","setCode":"ABYR","collectorNumber":"ABYR-EN039","promoStamp":false,"language":"en","firstEdition":true} |
| Number C32: Shark Drake Veiss | ABYR-EN039 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Number 39: Utopia","setCode":"ABYR","collectorNumber":"ABYR-EN039","promoStamp":false,"language":"en","firstEdition":true} |
| Artorigus, King of the Noble Knights | CBLZ-EN086 | far and small | pick | {"isTradingCard":true,"game":"yugioh","name":"Noble Knight Medraut","setCode":"CRLZ","collectorNumber":"CRLZ-EN086","promoStamp":false,"language":"en","firstEdition":true} |

## one-piece: PASS

Image coverage: 98.4% of 700 sampled US$1+ cards and 98.0% of 300 sampled cards of any price have a real picture (placeholders 3, missing 14). 7354 of 7601 cards carry a printed number.

755 images of 151 cards (0 sampled cards had no picture). Errors 0. Median model time 1.14 s. Picker median 4 printings.

#### All

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| all | 755 | 96.0% | 57.4% | 0.0% | 0.8% |

#### By condition

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| far and small | 151 | 87.4% | 43.7% | 0.0% | 1.3% |
| glare | 151 | 98.7% | 61.6% | 0.0% | 0.7% |
| tilted on a table | 151 | 100.0% | 62.3% | 0.0% | 0.0% |
| dim light | 151 | 94.7% | 55.6% | 0.0% | 1.3% |
| foil sheen | 151 | 99.3% | 63.6% | 0.0% | 0.7% |

#### By kind of card

| | images | found (match or in picker) | right card first | wrong card as THE match | none |
|---|---:|---:|---:|---:|---:|
| US$1+ | 340 | 93.8% | 89.4% | 0.0% | 1.8% |
| look-alike | 300 | 97.3% | 26.0% | 0.0% | 0.0% |
| any | 115 | 99.1% | 44.3% | 0.0% | 0.0% |

#### Misses (up to 20)

| truth | number | condition | result | read |
|---|---|---|---|---|
| Monkey.D.Luffy (Certificate of our crew) (Oversized) | 1/1000 | glare | none | {"isTradingCard":true,"game":"one piece","name":null,"setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Monkey.D.Luffy (Certificate of our crew) (Oversized) | 1/1000 | foil sheen | none | {"isTradingCard":true,"game":"one piece","name":null,"setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Monkey.D.Luffy (Certificate of our crew) (Oversized) | 1/1000 | dim light | none | {"isTradingCard":true,"game":"one piece","name":null,"setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Yamato (001) | ST09-001 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Yamato","setCode":"ST09","collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mr.5 (Gem) - P-149 (Premium Card Collection -Live Action Edition Vol.2 Baroque Works-) | P-149 | dim light | pick | {"isTradingCard":true,"game":"one piece","name":"Mr.5(Gem)","setCode":null,"collectorNumber":"P-049","promoStamp":true,"language":"en","firstEdition":false} |
| Mr.5 (Gem) - P-149 (Premium Card Collection -Live Action Edition Vol.2 Baroque Works-) | P-149 | far and small | none | {"isTradingCard":true,"game":"one piece","name":"Mr.5(Gem)","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Usopp - P-136 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-136 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Usopp","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Boa Hancock (Sealed Battle 2024 Vol. 2) | P-066 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Boa Hancock","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Crocodile (Promotion Pack 2022) | P-004 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Crocodile","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Sanji - P-137 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-137 | dim light | pick | {"isTradingCard":true,"game":"one piece","name":"Sanji","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Sanji - P-137 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-137 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Sanji","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Portgas.D.Ace (Premium Card Collection -Flame-Flame Fruit Coliseum Edition-) | P-153 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Portgas.D.Ace","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Roronoa Zoro - P-141 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-141 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Roronoa Zoro","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Monkey.D.Luffy - P-140 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-140 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Monkey.D.Luffy","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Tony Tony.Chopper - P-138 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-138 | dim light | pick | {"isTradingCard":true,"game":"one piece","name":"Tony Tony.Chopper","setCode":null,"collectorNumber":"OP03-***","promoStamp":false,"language":"en","firstEdition":false} |
| Tony Tony.Chopper - P-138 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-138 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Tony Tony.Chopper","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Nami - P-139 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-139 | dim light | pick | {"isTradingCard":true,"game":"one piece","name":"Nami","setCode":"P","collectorNumber":"P-036","promoStamp":true,"language":"en","firstEdition":false} |
| Nami - P-139 (Premium Card Collection -Live Action Edition Vol.2 Straw Hat Crew-) | P-139 | far and small | pick | {"isTradingCard":true,"game":"one piece","name":"Nami","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
| Mr.3 (Galdino) - P-148 (Premium Card Collection -Live Action Edition Vol.2 Baroque Works-) | P-148 | glare | pick | {"isTradingCard":true,"game":"one piece","name":"Mr.3 (Galdino)","setCode":null,"collectorNumber":"P-149","promoStamp":true,"language":"en","firstEdition":false} |
| Mr.3 (Galdino) - P-148 (Premium Card Collection -Live Action Edition Vol.2 Baroque Works-) | P-148 | far and small | none | {"isTradingCard":true,"game":"one piece","name":"Mr.3 (Galdino)","setCode":null,"collectorNumber":null,"promoStamp":false,"language":"en","firstEdition":false} |
