---
title: MasterFormat وUniFormat وOmniClass: كيف ترمّز قائمة المعدات الطبية
date: 2026-12-06
description: دليل مبسط لأنظمة CSI MasterFormat وUniFormat وOmniClass، وكيفية اختيار نظام التصنيف وتطبيقه لتبقى قائمة المعدات الطبية متسقة داخل BIM.
tags: التصنيف, OmniClass, MasterFormat, BIM, تخطيط المعدات الطبية
image: images/cover-masterformat-omniclass-medical-equipment-lists-ar.webp
---
اسأل ثلاثة من أعضاء المشروع عن اسم البند نفسه، وقد تحصل على ثلاثة أسماء. كود التصنيف يعطي البند مكانًا متفقًا عليه في هيكل مشترك. وفي قوائم المعدات الطبية ونماذج BIM، هذا هو الفرق بين بيانات يمكن فرزها وبيانات لا تصلح إلا للقراءة.

## ثلاثة أنظمة وثلاثة أسئلة

يصف دليل Autodesk للتصنيف في Revit ثلاثة أنظمة تقابلها كثيرًا:

- **UniFormat** يقسّم المبنى حسب العناصر الوظيفية، مثل الأساسات والهيكل والغلاف. وفي Revit يوضع في حقل Assembly Code.
- **MasterFormat** من معهد مواصفات الإنشاء Construction Specifications Institute (CSI) ينظم الأعمال والمنتجات في 50 قسمًا (divisions)، بأكواد مثل 09 65 13. وفي Revit يُتعامل معه عبر Keynotes.
- **OmniClass** نظام متعدد الجداول. ويضيف Revit افتراضيًا حقلي OmniClass Number وOmniClass Title.

![إنفوجرافيك: UniFormat يصنف العناصر، وMasterFormat يصنف المنتجات والأعمال، وOmniClass يجمع 15 جدولًا، مع حقل Revit لكل نظام](images/masterformat-omniclass-medical-equipment-lists-compare-ar.webp)

## أين تقع المعدات الطبية في MasterFormat

يضع MasterFormat المعدات في Division 11. وتدرج دلائل المنتجات Sweets وARCAT بند Healthcare Equipment برقم 11 70 00، وتعرض ARCAT بند Medical Sterilizing Equipment برقم 11 71 00. وتستخدم مواصفات وزارة الدفاع الأمريكية الموحدة (UFGS) الجوار نفسه: 11 71 00 للمعقمات والمعدات المرتبطة، و11 72 13 للمعدات الطبية المتنوعة، و11 74 00 لمعدات الأسنان.

ويشير قسم UFGS نفسه إلى بنود تقع في مكان آخر: معدات العلاج المائي برقم 13 17 43، وغرف قياس السمع الجاهزة برقم 13 21 48. والدرس هنا أن المعدات ليست كلها في Division 11، فافحص كل بند ولا تفترض أن القائمة كلها في مكان واحد.

## ماذا يضيف OmniClass

وفق CSI، يتكون OmniClass (OCCS) من 15 جدولًا هرميًا يمكن استخدامها منفردة أو مجتمعة، ويستند إلى MasterFormat لنتائج الأعمال، وUniFormat للعناصر، وEPIC للمنتجات. والجداول التي تهم مخطط المعدات:

- **Table 23, Products:** مكونات أو تجميعات مكونات مخصصة للدمج الدائم في المبنى.
- **Table 21, Elements:** الأجزاء الرئيسية في المبنى التي تؤدي وظيفة أساسية.
- **Table 13, Spaces by Function:** طريقة لتصنيف الغرف.
- **Table 36, Information:** طريقة لتصنيف الوثائق والبيانات.

وكلما ظهر MasterFormat في مواصفة أو متطلب BIM، يظهر OmniClass بجانبه غالبًا، فالنظامان يجيبان عن أسئلة متقاربة بهيكلين مختلفين.

## كيف تطبقه على قائمة المعدات

1. **اختر النظام في الـ brief.** اذكر النظام وجدوله في BIM execution plan أو متطلبات المعلومات. القائمة المرمّزة بخليط من الأنظمة يصعب استخدامها.
2. **رمّز على المستوى المناسب.** عائلات المنتجات والمعدات تأخذ كود مستوى المنتج، مثل رقم من OmniClass Table 23 أو قسم من MasterFormat. والغرف تأخذ كود فراغ.
3. **انسخ الأكواد من الجداول المنشورة.** لا تخترع رقمًا ليبدو للقائمة اكتمال. في Revit قد يأتي قالب العائلة بكود مدخل مسبقًا، بينما يحتاج القالب العام إلى إدخال يدوي، فراجع الحالتين.
4. **تعامل بحذر مع الملفات النموذجية.** ملف Keynotes الافتراضي المرفق مع Revit مجرد مثال، وليس تطبيقًا كاملًا لـ MasterFormat.
5. **املأ الحقل نفسه في كل مكان.** استخدم parameter واحدًا للكود في كل العائلات وجدول المعدات، ليمكن فرز الجدول ومراجعته.
6. **افحص الاستثناءات.** ابحث عن بنود مثل الغرف الجاهزة أو العلاج المائي التي تقع خارج Division 11.

## أين يقف التصنيف

الكود يقول أي نوع من الأشياء هذا البند. ولا يقول أي طراز أو أي مورد أو أي غرفة. احتفظ بهذه الحقائق في حقول منفصلة، واربطها بـ room data sheet وقائمة المعدات. الكود الجيد يجعل القائمة قابلة للبحث، لكنه لا يحل محل البيانات خلفه.

## الخلاصة

اختر نظامًا واحدًا، واذكره في الـ brief، وانسخ الأكواد من المصدر المنشور، واحتفظ بـ parameter واحد لها. عندها تتحدث كل الجداول وحصر الكميات وقوائم التسليم لغة واحدة.

## المصادر

- [Autodesk Community: The ABCs of classification systems in Revit, UniFormat, OmniClass and MasterFormat](https://forums.autodesk.com/t5/community-blog-aec-english/the-abcs-of-classification-systems-in-revit-uniformat-omniclass/ba-p/13729413)
- [CSI: About OmniClass](https://www.csiresources.org/standards/standards-omniclass-about)
- [Autodesk: What is MasterFormat](https://www.autodesk.com/blogs/construction/?p=20322)
- [Sweets: 11 70 00 Healthcare Equipment](https://sweets.construction.com/masterformat/equipment-11-00-00/healthcare-equipment-11-70-00)
- [ARCAT: Medical Sterilizing Equipment 11 71 00](https://www.arcat.com/content-type/product/equipment-11/medical-sterilizing-equipment-117100)
- [Unified Facilities Guide Specifications: Section 11 70 00, General requirements for medical and dental equipment](https://legacy.wbdg.org/FFC/DOD/UFGS/UFGS%2011%2070%2000.pdf)
