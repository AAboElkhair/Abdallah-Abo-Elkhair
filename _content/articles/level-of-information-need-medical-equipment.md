---
title: Level of Information Need: Stop Asking for Everything About Every Device
date: 2026-12-22
description: ISO 7817-1 asks why information is needed before how much. How to apply level of information need to medical equipment in a healthcare BIM project.
tags: ISO 19650, Healthcare BIM, Medical equipment planning, BIM standards
image: images/cover-level-of-information-need-medical-equipment.webp
---
"Fill in all the parameters for all the equipment." It sounds thorough. In practice it produces hundreds of empty or guessed fields, and nobody can say which ones matter. Level of information need starts from the opposite end: what is this information for?

## What the standard defines

ISO 7817-1:2024 defines level of information need as a framework which defines the extent and granularity of information. It applies across the life cycle of a built asset, and it is linked to the ISO 19650 series.

UK BIM Framework guidance on ISO 19650, which introduced the idea to many UK teams before ISO 7817-1 was published, puts the practical rule plainly: set the minimum needed for each purpose. Anything beyond that is waste. Asking for too little is also a risk.

## Answer four questions first

Before naming a single property, the standard points to four prerequisites.

![Diagram of the four prerequisites: purpose, delivery milestone, actors and objects](images/level-of-information-need-medical-equipment-prerequisites.webp)

*The four prerequisites in ISO 7817-1, with equipment examples.*

- **Purpose:** why is it needed? Space planning, services coordination, procurement and maintenance are different purposes.
- **Milestone:** by when?
- **Actors:** who provides it, and who receives it?
- **Objects:** which items, in which breakdown structure? One surgical light, or the whole ceiling-mounted group?

The UK guidance adds that setting a level of information need without a clear purpose does not comply with ISO 19650-1.

## Then specify three kinds of information

![Graphic showing three kinds of information: geometrical, alphanumerical and documentation, with their aspects](images/level-of-information-need-medical-equipment-types.webp)

*Each can be set separately. A simple shape may need rich data, and the reverse.*

**Geometrical information** has five aspects: detail, dimensionality, location, appearance and parametric behaviour. **Alphanumerical information** covers identification and information content, meaning the list of required properties. **Documentation** is the set of documents required about the object.

This separation is the useful part. A label such as "LOD 300" mainly speaks about how far geometry can be relied on. It does not tell a supplier which data or documents to hand over.

## A worked example

Take a ceiling-mounted surgical light. The matrix below is an illustration, not text from any standard. Your project's purposes and contracts decide the real entries.

![Illustrative matrix for a ceiling-mounted surgical light at design, coordination and handover: geometry, data and documents](images/level-of-information-need-medical-equipment-matrix.webp)

*An illustrative example for one object at three milestones.*

Notice what changes between columns. Early on, a simple volume and a room location are enough to test space. At coordination, supports, reach and service connections matter more than appearance. At handover, the value moves to serial numbers, manuals and certificates, while the shape may need no further detail at all.

## Where checking fits

A requirement is only useful if someone can check it, and ISO 7817-1 has a clause on verification and validation. For information held in IFC models, buildingSMART's Information Delivery Specification (IDS), approved as a final standard in version 1.0 in 2024, lets teams write requirements that software can test.

Be clear about the limit. A model can pass because a serial number field is filled, while the number belongs to a different unit. Automated checks test what is in the model. Site verification still tests whether it is true.

## Start small

1. Pick five equipment groups that drive the most coordination or handover risk.
2. For each, write the purpose at each milestone in one sentence.
3. List only the geometry, properties and documents that purpose needs.
4. Name the provider and the receiver.
5. Decide how each entry will be checked.
6. Delete any field nobody can explain.

Then reuse the matrix on the next group. A short requirement that is actually delivered is worth more than a long one that is ignored.

## Common traps

- **One level for the whole model.** A wall-mounted dispenser and an imaging system do not carry the same risk.
- **Copying last project's parameter list.** Old fields arrive without their old purposes.
- **Asking the designer for data only a supplier has.** Serial numbers do not exist before the product is chosen and delivered.
- **No receiver.** If nobody will open the file or read the field, question why it is requested.

## Takeaway

Ask why before asking how much. Purpose, milestone, actor and object come first. Geometry, data and documents follow, each on its own terms. For medical equipment, that keeps modellers and suppliers working on information someone will use.

## Sources

- [ISO 7817-1:2024, Level of information need: concepts and principles (preview)](https://cdn.standards.iteh.ai/samples/82914/ee2fa4d656da42b9a9e2d20a9895f6f4/ISO-7817-1-2024.pdf)
- [UK BIM Framework: Guidance Part D, developing information requirements](https://www.ukbimframework.org/wp-content/uploads/2021/02/Guidance-Part-D_Developing-information-requirements_Edition-2.pdf)
- [ITcon 2024: research paper on level of information need](https://itcon.org/papers/2024_14-ITcon-Oliveira.pdf)
- [buildingSMART newsletter, June 2024: IDS 1.0 final standard](https://comms.buildingsmart.org/the-buildingsmart-newsletter-is-here-for-june-2024)
- [PBC Today: how IDS checks BIM information requirements](https://pbctoday.co.uk/news/digital-construction-news/bim-news/how-ids-checks-bim-information-requirements-automatically/168335/)
