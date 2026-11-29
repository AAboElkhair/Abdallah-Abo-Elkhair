---
title: LOD in Healthcare BIM: What 300, 350, 400 and 500 Mean
date: 2026-11-29
description: LOD 500 is not a step above LOD 400. What each Level of Development means, what it leaves out, and how to write a clear requirement for equipment.
tags: LOD, Healthcare BIM, Medical equipment planning, BIM standards
image: images/cover-lod-in-healthcare-bim-explained.webp
---
"Deliver the model at LOD 500" sounds like asking for the best model possible. The specification says otherwise: LOD 500 does not indicate a higher level than LOD 400. If a project team misreads that one line, equipment modelling effort can go to the wrong place.

## What LOD measures

In AIA documents and in the BIMForum LOD Specification, LOD means **Level of Development**, not Level of Detail. The 2025 edition draws the line clearly. Level of Detail is how much detail is included in a model element. Level of Development is the degree to which its geometry has been thought through, and so how far others can rely on it.

Three rules follow:

- LOD applies to **model elements**. A model that meets a project milestone normally holds a mix of LODs.
- There is no strict match between LODs and design phases. The project team decides what each phase needs.
- LOD requirements are minimums.

## The levels, using one example

The definitions below are summarised from the specification. Each example, a ceiling-mounted surgical light, is an illustration and not text from the specification.

- **LOD 100:** a symbol or generic representation; anything derived from it is approximate. *Example:* a marker showing the room needs a light.
- **LOD 200:** a recognisable generic placeholder with approximate size, shape, location and orientation. *Example:* a generic light near its position.
- **LOD 300:** as designed; quantity, size, shape, location and orientation can be measured. *Example:* the designed position and size.
- **LOD 350:** adds measurable interfaces with adjacent or dependent elements. *Example:* ceiling support and service connections ready to coordinate.
- **LOD 400:** detail sufficient for fabrication, assembly and installation. *Example:* support and fixing details at shop-drawing level.

![Infographic: LOD 100 to 400 shown as rising steps of geometric development, with LOD 500 set apart as a record of as-built or existing conditions](images/lod-in-healthcare-bim-explained-ladder.webp)

Two points deserve attention. The 2025 edition notes that LOD 300 content is not necessarily clash-free. BIMForum added LOD 350 because teams needed elements developed enough for detailed coordination between disciplines. For ceiling zones crowded with booms, lights, ducts and steel, that difference matters.

LOD 400 is a fabrication level. The 2025 edition observes that most models contain few, if any, LOD 400 elements, so ask for it only where someone will use it.

## LOD 500 is a different question

LOD 500 is a representation of an **existing or as-constructed** condition, developed through observation, field verification or interpolation. It says where the information came from, not that the geometry is richer.

It also does not say how accurate that record is. The specification states that the level of accuracy shall be noted or attached to the model element, and BIMForum points to the Level of Accuracy (LOA) specification from the U.S. Institute of Building Documentation (USIBD) for that. "As-built LOD 500" without a stated accuracy leaves the most useful question open.

## Geometry is not asset data

An accurate shape can still be an empty one. The LOD schema does not address alphanumeric information, such as manufacturer, model number or warranty. The 2024 edition recommends pairing it with tools such as COBie or buildingSMART's Information Delivery Specification (IDS). AIA guidance likewise states that non-graphic information is optional, regardless of the LOD in the model element table, so agree on it explicitly.

The 2024 edition also describes ISO 7817-1, the standard on **level of information need**, as complementary to LOD rather than interchangeable with it.

## How to write the requirement

Replace one line for the whole model with a short matrix. For each equipment group, agree:

1. **Element:** which equipment, supports and service connections are included.
2. **Milestone:** when each item must reach its level.
3. **Purpose:** space check, clash coordination, fabrication or handover.
4. **Geometry:** the LOD needed for that purpose.
5. **Data:** the properties required, listed separately.
6. **Author:** who is responsible for each element.
7. **Accuracy:** for LOD 500, the tolerance and how it will be verified.

A large fixed imaging system and a mobile trolley rarely need the same answer. Spend the detail where an interface, a support or a handover record depends on it.

## Takeaway

LOD is a promise about how much an element can be relied on. State it per element and per purpose, ask for data separately, and treat LOD 500 as a verified record with a declared accuracy, not as a premium grade.

## Sources

- [BIMForum: Level of Development Specification, 2025 edition, Part I](https://bimforum.org/wp-content/uploads/2026/01/LOD-Spec-2025-Part-I-Official.pdf)
- [BIMForum: Level of Development Specification, 2024 edition, Part I](https://bimforum.org/wp-content/uploads/2024/11/LOD-Spec-2024-Part-I-official-English.pdf)
- [BIMForum: LOD Specification 2021 Supplement, December 2022](https://bimforum.org/wp-content/uploads/2023/01/Supplement-to-LOD-Spec-2021-2022-12-29.pdf)
- [AIA Contract Documents: Digital Documents Guide](https://assets.aiacontracts.com/ctrzdweb02/zdpdfs/digital-practice-docs_guide.pdf)
