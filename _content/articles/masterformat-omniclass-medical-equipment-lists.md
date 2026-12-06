---
title: MasterFormat, UniFormat and OmniClass: Coding a Medical Equipment List
date: 2026-12-06
description: A plain guide to CSI MasterFormat, UniFormat and OmniClass, and how to choose and apply a classification so a medical equipment list stays consistent in BIM.
tags: Classification, OmniClass, MasterFormat, BIM, Medical equipment planning
image: images/cover-masterformat-omniclass-medical-equipment-lists.webp
---
Ask three project members what to call the same item and you may get three names. A classification code gives the item one agreed place in a shared structure. For medical equipment lists and BIM models, that is the difference between data you can sort and data you can only read.

## Three systems, three questions

Autodesk's guide to classification in Revit describes the three systems you will meet most often:

- **UniFormat** groups a building by functional element, such as substructure, superstructure or envelope. In Revit it sits in the Assembly Code field.
- **MasterFormat** from the Construction Specifications Institute (CSI) organises work and products into 50 divisions, with codes such as 09 65 13. In Revit it is handled through Keynotes.
- **OmniClass** is a multi-table system. Revit adds the fields OmniClass Number and OmniClass Title by default.

![Infographic: UniFormat classifies elements, MasterFormat classifies products and work, OmniClass combines 15 tables, with the Revit field for each](images/masterformat-omniclass-medical-equipment-lists-compare.webp)

## Where medical equipment sits in MasterFormat

MasterFormat places equipment in Division 11. Healthcare Equipment is listed as 11 70 00 by the Sweets and ARCAT product directories, and ARCAT shows Medical Sterilizing Equipment at 11 71 00. The US Department of Defense Unified Facilities Guide Specifications (UFGS) use the same neighbourhood: 11 71 00 for sterilizers and associated equipment, 11 72 13 for miscellaneous medical equipment and 11 74 00 for dental equipment.

The same UFGS section also points to items that live elsewhere: hydrotherapy equipment at 13 17 43 and prefabricated audiometric rooms at 13 21 48. One lesson follows. Equipment is not always in Division 11, so check each item rather than assuming the whole list sits in one place.

## What OmniClass adds

According to CSI, OmniClass (OCCS) has 15 hierarchical tables that can be used alone or combined, and it draws on MasterFormat for work results, UniFormat for elements and EPIC for products. Tables that matter to equipment planners:

- **Table 23, Products:** components, or assemblies of components, meant for permanent incorporation into a building.
- **Table 21, Elements:** the major parts of a building that perform a main function.
- **Table 13, Spaces by Function:** a way to classify rooms.
- **Table 36, Information:** a way to classify documents and data.

Whenever MasterFormat appears in a specification or BIM requirement, OmniClass often sits beside it, because the two answer related questions in different structures.

## How to apply it to an equipment list

1. **Choose the system in the brief.** Name the system and its table in the BIM execution plan or information requirements. A list coded with a mixture of systems is hard to use.
2. **Code at the right level.** Product or equipment families take a product-level code, such as an OmniClass Table 23 number or a MasterFormat section. Rooms take a space code.
3. **Copy codes from the published tables.** Never invent a number to make a list look finished. In Revit, a family template may arrive with a code already filled in, while a generic template needs manual entry, so review both.
4. **Treat the sample files with care.** The default Keynotes file that ships with Revit is only an example, not a complete MasterFormat implementation.
5. **Fill the same field everywhere.** Use one parameter for the code across all families and the equipment schedule, so a schedule can be sorted and checked.
6. **Check the exceptions.** Look for items such as built-in rooms or hydrotherapy that fall outside Division 11.

## Where classification stops

A code says what kind of thing an item is. It does not say which model, which supplier or which room. Keep those facts in separate fields, and link them to the room data sheet and the equipment list. A good code makes the list searchable; it does not replace the data behind it.

## Takeaway

Pick one system, state it in the brief, copy codes from the published source and keep one parameter for them. Then every schedule, quantity take-off and handover list can speak the same language.

## Sources

- [Autodesk Community: The ABCs of classification systems in Revit, UniFormat, OmniClass and MasterFormat](https://forums.autodesk.com/t5/community-blog-aec-english/the-abcs-of-classification-systems-in-revit-uniformat-omniclass/ba-p/13729413)
- [CSI: About OmniClass](https://www.csiresources.org/standards/standards-omniclass-about)
- [Autodesk: What is MasterFormat](https://www.autodesk.com/blogs/construction/?p=20322)
- [Sweets: 11 70 00 Healthcare Equipment](https://sweets.construction.com/masterformat/equipment-11-00-00/healthcare-equipment-11-70-00)
- [ARCAT: Medical Sterilizing Equipment 11 71 00](https://www.arcat.com/content-type/product/equipment-11/medical-sterilizing-equipment-117100)
- [Unified Facilities Guide Specifications: Section 11 70 00, General requirements for medical and dental equipment](https://legacy.wbdg.org/FFC/DOD/UFGS/UFGS%2011%2070%2000.pdf)
