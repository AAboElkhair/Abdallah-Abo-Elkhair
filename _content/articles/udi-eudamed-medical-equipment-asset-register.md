---
title: UDI and EUDAMED: The Missing Link in Your Equipment Asset Register
date: 2026-12-22
description: EUDAMED's first four modules became mandatory in 2026. What the UDI on a device label can and cannot tell you, and how to capture it at handover.
tags: UDI, Asset data, Medical equipment planning, Commissioning
image: images/cover-udi-eudamed-medical-equipment-asset-register.webp
---
A safety notice arrives about one production lot of a device. Which rooms have it? If the asset register holds only a product name and a manufacturer, someone is about to spend the day reading labels. A UDI captured at handover can turn that search into a filter.

## What a UDI actually identifies

A Unique Device Identifier is a numeric or alphanumeric code tied to a medical device. It has two parts, described in similar terms by the European Commission and the US FDA:

- **UDI-DI**, the device identifier: the fixed part that points to the manufacturer and the specific version or model.
- **UDI-PI**, the production identifier: the variable part that identifies the unit of production, such as a lot or serial number, or a manufacture or expiry date.

![Diagram of a UDI split into the device identifier, which names manufacturer and model, and the production identifier, which names lot, serial number and dates](images/udi-eudamed-medical-equipment-asset-register-anatomy.webp)

*The two parts of a UDI. The example values are invented placeholders.*

The FDA requires labellers to show the UDI as plain text and in a machine-readable form for automatic data capture. That means it can often be scanned rather than typed.

## What changed in the EU in 2026

EUDAMED is the European database on medical devices. Commission Decision (EU) 2025/2371, published on 27 November 2025, confirmed that four modules were fully functional: actor registration, UDI and device registration, notified bodies and certificates, and market surveillance. Their use became mandatory on **28 May 2026**.

![Timeline: November 2025 decision published, May 2026 four modules mandatory, November 2026 legacy device registration deadline, May 2027 earlier certificates uploaded](images/udi-eudamed-medical-equipment-asset-register-timeline.webp)

*Key dates for the first four EUDAMED modules.*

Devices already on the market before that date had until 28 November 2026 to be registered, according to DNV and TÜV NORD. The registration duties sit mainly with manufacturers and notified bodies. Manufacturers also register devices using the European Medical Device Nomenclature (EMDN).

## What hospitals must keep

Under Article 27 of the EU Medical Device Regulation, health institutions must store and keep, preferably electronically, the UDI of the **class III implantable** devices they have supplied or been supplied with. For other devices, Member States are to encourage this and may require it.

So for most capital equipment, recording the UDI is not automatically a legal duty under that article. Check national rules. It is still a sensible requirement to write into a project.

The same thinking applies outside the EU. In the United States, the FDA's public database is searchable as AccessGUDID. Rules differ by market, so confirm what applies where the hospital is.

## The database will not know your unit

Here is the point planners often miss. The FDA states that its GUDID database contains only the device identifier, **not** the production identifier. A database can describe the model. It cannot tell you which serial number is standing in operating room 3.

That part has to be captured on site, from the label, during delivery or commissioning.

![Table: asset register fields, showing which describe the model and which must be captured from the unit on site](images/udi-eudamed-medical-equipment-asset-register-fields.webp)

*A suggested minimum set of fields for a handover requirement.*

## How to write it into the project

1. **Ask in the tender.** Require the supplier to provide the UDI-DI for each model where one exists, and the UDI on each delivered unit.
2. **Scan at receipt or commissioning.** Capture the full UDI and the serial number together, and link them to the room and the planning equipment code.
3. **Keep identifiers separate.** A planning code, a nomenclature code, a UDI and a hospital asset tag answer different questions. Give each its own field.
4. **Store it as text.** Spreadsheets can strip leading zeros or convert long codes into scientific notation.
5. **Name an owner.** Decide who updates the record when a unit is moved or replaced.

Not every item will have a UDI, for example furniture or non-medical equipment, so allow a clear "not applicable" value instead of a blank.

## Test it before handover day

Do not wait for the last week to discover that the field does not work. Try the process on a small sample of delivered items:

- Can the scanner read the label where the device will finally sit, or must it be scanned at receipt?
- Does the software keep the whole code, including leading zeros?
- Can someone search by lot number and get a list of rooms?
- Is it clear what to record when a label carries no serial number?

The third question is the real test. If a lot-based notice cannot be answered from the register, the data was collected but not made useful.

## Takeaway

The UDI connects a physical unit to information about its model. EUDAMED makes more of that model information structured in the EU. The connection only works if someone records the code on site, so put the field, the moment of capture and the owner into the handover requirement now.

## Sources

- [European Commission: Unique Device Identifier](https://health.ec.europa.eu/medical-devices-topics-interest/unique-device-identifier-udi_en)
- [European Commission: EUDAMED UDI/Device registration](https://health.ec.europa.eu/medical-devices-eudamed/udidevice-registration_en)
- [DNV: EUDAMED mandatory use](https://www.dnv.com/article/eudamed-mandatory-use-what-manufacturers-need-to-know/)
- [TÜV NORD: Four EUDAMED modules mandatory from 28 May 2026](https://www.tuev-nord.de/en/knowledge/standards-in-focus/eudamed-mandatory-use-of-first-four-modules-from-may-28-2026/)
- [EU MDR Article 27: UDI system](https://www.medical-device-regulation.eu/2019/07/08/mdr-article-27-unique-device-identification-system/)
- [FDA: UDI Basics](https://www.fda.gov/medical-devices/unique-device-identification-system-udi-system/udi-basics)
