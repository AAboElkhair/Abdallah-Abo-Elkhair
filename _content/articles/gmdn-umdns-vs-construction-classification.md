---
title: "GMDN, UMDNS and MasterFormat: Two Kinds of Codes for One Equipment List"
date: 2026-12-13
description: Device nomenclatures such as GMDN and UMDNS name what a device is. MasterFormat and OmniClass place it in the project. Here is how the two fit one equipment list.
tags: GMDN, UMDNS, Classification, Medical equipment planning
image: images/cover-gmdn-umdns-vs-construction-classification.webp
---
An equipment list can carry several codes in several columns, and teams often treat them as interchangeable. They are not. Some codes say what a device is. Others say where it belongs in the project. Knowing the difference saves hours when data moves from a brief to a model to an asset register.

## Two questions, two kinds of system

A device nomenclature answers "what is this device?" It gives each type of device a standard name, definition and code, so that regulators, hospitals and manufacturers describe the same thing the same way. GMDN, UMDNS and EMDN are of this kind.

A construction classification answers "where does this sit in the project?" CSI MasterFormat, together with OmniClass, organises work results and products for specifications, cost plans and models. An earlier article on this site, [MasterFormat, UniFormat and OmniClass for medical equipment lists](../masterformat-omniclass-medical-equipment-lists/), covers that side in detail.

![Diagram: device nomenclature answers what the device is; construction classification answers where it sits in the project; an equipment list row needs both](images/gmdn-umdns-vs-construction-classification-two-systems.webp)

*Two questions, two systems, one equipment list row.*

## The device nomenclatures

According to the GMDN Agency, a UK-based non-profit charity that maintains GMDN, each GMDN term has a five-digit code, a name and a definition describing clinical intended use. Terms are designed to be mutually exclusive, so a device fits one lowest-level term. The Agency reports use for product registration or information exchange in more than 70 countries, including the United States, where AccessGUDID links devices to GMDN terms. An academic review notes that GMDN grew out of the ISO 15225 standard.

UMDNS comes from ECRI in the United States. It also uses a five-digit code, with preferred terms and entry terms. EMDN is maintained by the European Commission and is based on the Italian CND classification, which groups devices by anatomy and function.

A WHO briefing from March 2022 compares them. It gives UMDNS as holding over 43,000 terms, GMDN about 24,800 and EMDN about 7,000, and notes that EMDN is the only one of the four it reviewed that is publicly owned and freely available.

![Comparison table of GMDN, UMDNS, EMDN and UNSPSC: owner, code format, approximate term count and access](images/gmdn-umdns-vs-construction-classification-compare.webp)

*Selected facts from the WHO briefing and the GMDN Agency. Term counts change over time.*

## No single worldwide standard

The same WHO briefing says WHO owns none of these systems and did not adopt GMDN, because it is held by a private body and is not open access as a global public good. WHO has proposed a converging platform that links mapped devices to all four systems, and a pilot mapped 13,129 devices from 510 manufacturers. The GMDN Agency's white paper cites a WHO study of the same 13,129 products that found a many-to-many relationship between the nomenclatures, which means one code in one system does not always convert cleanly to one code in another.

Country practice reflects this. A 2018 WHO survey, reported by RAPS in 2019, found that among 90 countries with an official nomenclature, 12% used only UMDNS, 10% used only GMDN and 26% used nationally developed systems.

![Bar chart: share of 90 countries using UMDNS only 12 percent, GMDN only 10 percent, national systems 26 percent](images/gmdn-umdns-vs-construction-classification-chart.webp)

*WHO survey figures reported by RAPS, 5 February 2019. The remaining share is not shown.*

## What planners can do

1. **Choose one device nomenclature per project** and write the choice into the equipment brief or BIM execution plan, including which edition or date the codes come from.
2. **Keep the construction code in its own column.** Place MasterFormat and OmniClass numbers beside, not instead of, the device code.
3. **Do not convert automatically.** Because mappings are many-to-many, treat conversions as a reviewed step.
4. **Check access terms** before codes appear in a deliverable. Access conditions differ by system and user type.
5. **Do not confuse either with a UDI.** A unique device identifier points to a specific model, not to a category.

![Schematic equipment list row with columns for room code, item, quantity, device nomenclature code, and MasterFormat and OmniClass numbers](images/gmdn-umdns-vs-construction-classification-row.webp)

*A schematic row. Bracketed values are placeholders.*

## Takeaway

Device nomenclature names the thing; construction classification places it in the work. A clean equipment list keeps the two in separate columns, states which system it follows, and treats any conversion between systems as a decision, not a formula.

## Sources

- [GMDN Agency: Medical Device Nomenclature white paper](https://www.gmdnagency.org/wp-content/uploads/2024/08/GMDN-white-paper_Medical-Device-Nomenclature-GMDN-website-version.pdf)
- [WHO: Medical device nomenclature briefing, March 2022 (PDF)](https://apps.who.int/gb/MSPI/pdf_files/2022/03/Item1_31-03.pdf)
- [RAPS: WHO advances international harmonized nomenclature, 5 February 2019](https://www.raps.org/resource/who-advances-international-harmonized-nomenclature.html)
- [Iadanza et al., Health and Technology, 2021: medical device nomenclatures for inventory management](https://link.springer.com/content/pdf/10.1007/s12553-021-00567-1.pdf)
