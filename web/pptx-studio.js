/* =====================================================================
   ATLAS ACADEMY — Notes-Ready PPT Hub, Wide 16:9 Slide Presenter
   & Strict OpenXML PowerPoint (.pptx) Generator (Zero Dependencies!)
   Opens cleanly with ZERO warnings in PowerPoint, Google Slides & Impress.
   ===================================================================== */

window.AtlasPPT = (() => {
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function makeZip(entries) {
    const enc = new TextEncoder();
    const locals = [];
    const centrals = [];
    let offset = 0;

    for (const { name, data } of entries) {
      const nameB = enc.encode(name);
      const dataB = typeof data === "string" ? enc.encode(data) : data;
      const crc = crc32(dataB);

      const lh = new Uint8Array(30 + nameB.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034B50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0x5421, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataB.length, true);
      lv.setUint32(22, dataB.length, true);
      lv.setUint16(26, nameB.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameB, 30);
      locals.push(lh, dataB);

      const ch = new Uint8Array(46 + nameB.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataB.length, true);
      cv.setUint32(24, dataB.length, true);
      cv.setUint16(28, nameB.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameB, 46);
      centrals.push(ch);

      offset += lh.length + dataB.length;
    }

    const cSize = centrals.reduce((s, a) => s + a.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const out = new Uint8Array(offset + cSize + eocd.length);
    let pos = 0;
    for (const part of [...locals, ...centrals, eocd]) { out.set(part, pos); pos += part.length; }
    return out;
  }

  function xmlEsc(s) {
    return String(s ?? "")
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function hexClean(h, fallback = "6366F1") {
    const clean = String(h || "").replace("#", "").toUpperCase();
    return /^[0-9A-F]{6}$/.test(clean) ? clean : fallback;
  }

  function buildSlidesData(lesson, sub) {
    const slides = [
      {
        tag: sub?.name || "Atlas Academy",
        title: lesson.title,
        body: [lesson.intro || "Master this topic with structured, exam-ready notes."],
        footer: `Atlas Academy • Head AI Teacher: Kaaji • ${lesson.level || "Core"}`,
        notes: `Title slide for ${lesson.title}. Hook: ${lesson.intro}`
      }
    ];
    (lesson.sections || []).forEach(sec => {
      slides.push({
        tag: "CORE CONCEPT",
        title: sec.heading || "Key Concept",
        body: [sec.text || ""],
        footer: `${sub?.name || "Atlas Academy"} — Study Slide`,
        notes: `Key explanation: ${sec.text}`
      });
    });
    if (lesson.formula) {
      slides.push({
        tag: "KEY FORMULA / EXAMPLE",
        title: "Reference & Formula",
        body: String(lesson.formula).split("\n").filter(Boolean),
        mono: true,
        footer: "Copy this formula into your study notebook!",
        notes: `Formula breakdown:\n${lesson.formula}`
      });
    }
    slides.push({
      tag: "REVISION SUMMARY",
      title: "Key Takeaways",
      body: (lesson.takeaways || []).map(t => "• " + t),
      footer: "Active Recall: Cover the slide and recite all points!",
      notes: `Exam summary: ${(lesson.takeaways || []).join(" | ")}`
    });
    if (lesson.check) {
      slides.push({
        tag: "QUICK QUIZ",
        title: "Check Your Understanding",
        body: [
          lesson.check.q,
          ...lesson.check.opts.map((o, i) => `${String.fromCharCode(65 + i)}.  ${o}`)
        ],
        footer: `Answer: ${String.fromCharCode(65 + lesson.check.ans)} — ${lesson.check.exp}`,
        notes: `Correct: ${String.fromCharCode(65 + lesson.check.ans)} (${lesson.check.opts[lesson.check.ans]}). ${lesson.check.exp}`
      });
    }
    return slides;
  }

  function makeSlideXML(s, accentHex, idx, total) {
    const bodyParas = s.body.map(line =>
      `<a:p><a:pPr algn="l" spcAft="14000"><a:lnSpc><a:spcPct val="125000"/></a:lnSpc></a:pPr><a:r><a:rPr lang="en-US" sz="${s.mono ? "1800" : s.body.length > 3 ? "1850" : "2200"}" b="${s.mono ? "1" : "0"}" dirty="0"><a:solidFill><a:srgbClr val="${s.mono ? "67E8F9" : "E2E8F0"}"/></a:solidFill><a:latin typeface="${s.mono ? "Consolas" : "Calibri"}"/></a:rPr><a:t>${xmlEsc(line)}</a:t></a:r><a:endParaRPr lang="en-US" sz="1800"/></a:p>`
    ).join("");

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="0B1020"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="TopBar"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="12192000" cy="140000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="${accentHex}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="3" name="TagBox"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="685800" y="420000"/><a:ext cx="9000000" cy="360000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="1300" b="1" dirty="0"><a:solidFill><a:srgbClr val="38BDF8"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${xmlEsc(String(s.tag).toUpperCase())}</a:t></a:r><a:endParaRPr lang="en-US"/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="4" name="TitleBox"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="685800" y="800000"/><a:ext cx="10820000" cy="1060000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr wrap="square"/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="3600" b="1" dirty="0"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${xmlEsc(s.title)}</a:t></a:r><a:endParaRPr lang="en-US"/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="5" name="ContentCard"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="685800" y="2060000"/><a:ext cx="10820000" cy="3960000"/></a:xfrm><a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 4000"/></a:avLst></a:prstGeom><a:solidFill><a:srgbClr val="151E35"/></a:solidFill><a:ln w="19050"><a:solidFill><a:srgbClr val="${accentHex}"/></a:solidFill></a:ln></p:spPr>
        <p:txBody><a:bodyPr wrap="square" lIns="300000" rIns="300000" tIns="260000" bIns="200000" anchor="t"/><a:lstStyle/>${bodyParas}</p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="6" name="FooterBox"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="685800" y="6260000"/><a:ext cx="10820000" cy="360000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="1200" dirty="0"><a:solidFill><a:srgbClr val="94A3B8"/></a:solidFill><a:latin typeface="Calibri"/></a:rPr><a:t>${xmlEsc(s.footer)}   |   Slide ${idx + 1} / ${total}</a:t></a:r><a:endParaRPr lang="en-US"/></a:p></p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;
  }

  function buildPPTXBytes(lesson, sub) {
    const slides = buildSlidesData(lesson, sub);
    const accent = hexClean(sub?.color, "6366F1");
    const entries = [];
    const nowIso = new Date().toISOString();

    const slideOverrides = slides.map((_, i) =>
      `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`
    ).join("");

    entries.push({
      name: "[Content_Types].xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
  ${slideOverrides}
</Types>`
    });

    entries.push({
      name: "_rels/.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`
    });

    entries.push({
      name: "docProps/core.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>${xmlEsc(lesson.title)}</dc:title>
  <dc:creator>Atlas Academy — Kaaji</dc:creator>
  <dcterms:created xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${nowIso}</dcterms:modified>
</cp:coreProperties>`
    });

    entries.push({
      name: "docProps/app.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>Atlas Academy</Application>
  <Slides>${slides.length}</Slides>
  <PresentationFormat>Widescreen</PresentationFormat>
</Properties>`
    });

    const presRels = slides.map((_, i) =>
      `<Relationship Id="rId${i + 3}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`
    ).join("");
    const sldIdLst = slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join("");

    entries.push({
      name: "ppt/presentation.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" saveSubsetFonts="1">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  <p:sldIdLst>${sldIdLst}</p:sldIdLst>
  <p:sldSz cx="12192000" cy="6858000" type="screen16x9"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`
    });

    entries.push({
      name: "ppt/_rels/presentation.xml.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
  ${presRels}
</Relationships>`
    });

    entries.push({
      name: "ppt/slideMasters/slideMaster1.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
  <p:txStyles>
    <p:titleStyle><a:lvl1pPr algn="l"><a:defRPr sz="3600" b="1"/></a:lvl1pPr></p:titleStyle>
    <p:bodyStyle><a:lvl1pPr algn="l"><a:defRPr sz="2000"/></a:lvl1pPr></p:bodyStyle>
    <p:otherStyle><a:lvl1pPr algn="l"><a:defRPr sz="1600"/></a:lvl1pPr></p:otherStyle>
  </p:txStyles>
</p:sldMaster>`
    });

    entries.push({
      name: "ppt/slideMasters/_rels/slideMaster1.xml.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`
    });

    entries.push({
      name: "ppt/slideLayouts/slideLayout1.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>`
    });

    entries.push({
      name: "ppt/slideLayouts/_rels/slideLayout1.xml.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`
    });

    entries.push({
      name: "ppt/theme/theme1.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Atlas">
  <a:themeElements>
    <a:clrScheme name="Atlas">
      <a:dk1><a:srgbClr val="0B1020"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="151E35"/></a:dk2><a:lt2><a:srgbClr val="E2E8F0"/></a:lt2>
      <a:accent1><a:srgbClr val="${accent}"/></a:accent1><a:accent2><a:srgbClr val="06B6D4"/></a:accent2>
      <a:accent3><a:srgbClr val="10B981"/></a:accent3><a:accent4><a:srgbClr val="F59E0B"/></a:accent4>
      <a:accent5><a:srgbClr val="EC4899"/></a:accent5><a:accent6><a:srgbClr val="8B5CF6"/></a:accent6>
      <a:hlink><a:srgbClr val="38BDF8"/></a:hlink><a:folHlink><a:srgbClr val="A855F7"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="Atlas">
      <a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Atlas">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`
    });

    slides.forEach((s, i) => {
      entries.push({ name: `ppt/slides/slide${i + 1}.xml`, data: makeSlideXML(s, accent, i, slides.length) });
      entries.push({
        name: `ppt/slides/_rels/slide${i + 1}.xml.rels`,
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
</Relationships>`
      });
    });

    return makeZip(entries);
  }

  function downloadPPTX(lesson, sub, toast) {
    try {
      const bytes = buildPPTXBytes(lesson, sub);
      const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${lesson.title.replace(/[^a-z0-9\-_]+/gi, "_")}_Notes_Deck.pptx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      if (toast) toast("Downloaded Notes-Ready PowerPoint (.pptx)!", "success");
    } catch (err) {
      if (toast) toast("Could not build PPTX: " + err.message, "warn");
    }
  }

  function printDeck(lesson, sub) {
    const slides = buildSlidesData(lesson, sub);
    const w = window.open("", "_blank");
    if (!w) return;
    const col = sub?.color || "#6366f1";
    w.document.write(`<!DOCTYPE html><html><head><title>${escHtml(lesson.title)} — Slides</title><style>
      body{margin:0;background:#070b18;font-family:'Segoe UI',system-ui,sans-serif;color:#fff}
      .slide{width:960px;height:540px;margin:20px auto;background:#0b1020;border:2px solid ${col};border-radius:14px;padding:40px 48px;box-sizing:border-box;page-break-after:always;display:flex;flex-direction:column;justify-content:space-between}
      .tag{color:#38bdf8;font-size:13px;font-weight:800;letter-spacing:.12em}
      h1{font-size:38px;margin:8px 0 18px}
      .body{background:#151e35;border-left:5px solid ${col};border-radius:12px;padding:22px 26px;font-size:20px;line-height:1.55;flex:1}
      .foot{color:#94a3b8;font-size:13px;margin-top:16px}
      @media print{.slide{margin:0;border-radius:0;width:100vw;height:100vh}}
    </style></head><body>
    ${slides.map((s, i) => `<div class="slide"><div><div class="tag">${escHtml(s.tag)}</div><h1>${escHtml(s.title)}</h1><div class="body">${s.body.map(l => `<p style="margin:0 0 10px">${escHtml(l)}</p>`).join("")}</div></div><div class="foot">${escHtml(s.footer)} • Slide ${i + 1}/${slides.length}</div></div>`).join("")}
    <script>window.onload=()=>window.print();<\/script></body></html>`);
    w.document.close();
  }

  function openPresenter(lesson, sub, openModal, toast) {
    const slides = buildSlidesData(lesson, sub);
    let idx = 0;
    const modalBox = document.getElementById("infoModalBox");
    if (modalBox) modalBox.style.maxWidth = "860px";

    const render = () => {
      const s = slides[idx];
      openModal(`📊 PPT Deck: ${lesson.title} (${idx + 1}/${slides.length})`, `
        <div class="card" style="background:#0b1020; border:2px solid ${sub?.color || "#6366f1"}; padding:28px 32px; min-height:290px; display:flex; flex-direction:column; justify-content:space-between">
          <div>
            <div style="height:5px; background:${sub?.color || "#6366f1"}; border-radius:4px; margin-bottom:16px"></div>
            <div style="font-size:11.5px; letter-spacing:0.12em; font-weight:800; color:#38bdf8; text-transform:uppercase">${escHtml(s.tag)}</div>
            <h2 style="font-size:28px; color:#fff; margin:8px 0 16px">${escHtml(s.title)}</h2>
            <div style="background:#151e35; border-radius:12px; padding:18px 22px; border-left:4px solid ${sub?.color || "#6366f1"}; ${s.mono ? "font-family:var(--mono); color:#67e8f9" : "color:#e2e8f0"}">
              ${s.body.map(line => `<p style="margin:0 0 8px; line-height:1.58; font-size:15.5px">${escHtml(line)}</p>`).join("")}
            </div>
          </div>
          <div class="muted mt-2" style="font-size:12px">${escHtml(s.footer)} &bull; Slide ${idx + 1} / ${slides.length}</div>
        </div>
        <div class="row mt-2" style="gap:6px; justify-content:center; flex-wrap:wrap">
          ${slides.map((_, i) => `<button class="tab-pill ${i === idx ? "active" : ""}" data-psl="${i}" style="padding:4px 10px; font-size:11.5px">Slide ${i + 1}</button>`).join("")}
        </div>
        <div class="quiz-explain mt-2"><strong>Speaker Notes:</strong> ${escHtml(s.notes)}</div>
        <div class="row-between mt-2">
          <div class="row">
            <button class="btn btn-sm" id="pptPrev" ${idx === 0 ? "disabled" : ""}>&larr; Prev</button>
            <button class="btn btn-sm" id="pptNext" ${idx >= slides.length - 1 ? "disabled" : ""}>Next &rarr;</button>
          </div>
          <div class="row">
            <button class="btn btn-sm" id="pptPrint">🖨 Print / PDF</button>
            <button class="btn btn-sm btn-primary" id="pptDl">&#11015; Download .PPTX</button>
          </div>
        </div>
      `);
      document.querySelectorAll("[data-psl]").forEach(b => b.addEventListener("click", () => { idx = parseInt(b.dataset.psl, 10); render(); }));
      document.getElementById("pptPrev")?.addEventListener("click", () => { if (idx > 0) { idx--; render(); } });
      document.getElementById("pptNext")?.addEventListener("click", () => { if (idx < slides.length - 1) { idx++; render(); } });
      document.getElementById("pptPrint")?.addEventListener("click", () => printDeck(lesson, sub));
      document.getElementById("pptDl")?.addEventListener("click", () => downloadPPTX(lesson, sub, toast));
    };
    render();
  }

  /* Dedicated Sidebar Hub: Browse, Preview & Download ALL 122 PPTX Decks! */
  function renderHub(container, { openModal, toast }) {
    const all = [];
    window.ATLAS_SUBJECTS.forEach(sub => sub.lessons.forEach(les => all.push({ les, sub })));
    let filterSub = "all", filterQ = "";

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">📊 Notes-Ready PPT Decks (${all.length})</h1>
          <p class="view-sub">Every single lesson has a ready-to-present 16:9 slide deck — preview live in-app, print to PDF, or download genuine <strong>.PPTX</strong> files for PowerPoint &amp; Google Slides!</p>
        </div>
      </div>
      <div class="filter-bar">
        <input type="search" id="pptSearch" placeholder="Search decks (e.g. Black Holes, Abacus, Quadratics)..." style="min-width:260px" />
        <select id="pptSubFilter" style="padding:7px 10px">
          <option value="all">All Subjects (${all.length})</option>
          ${window.ATLAS_SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${escHtml(s.name)} (${s.lessons.length})</option>`).join("")}
        </select>
      </div>
      <div class="grid-3" id="pptGrid"></div>
    `;

    function draw() {
      const q = filterQ.trim().toLowerCase();
      const hits = all.filter(({ les, sub }) =>
        (filterSub === "all" || sub.id === filterSub) &&
        (!q || les.title.toLowerCase().includes(q) || sub.name.toLowerCase().includes(q))
      );
      const grid = container.querySelector("#pptGrid");
      grid.innerHTML = hits.map(({ les, sub }) => `
        <div class="card">
          <div class="row-between mb-1">
            <span class="chip primary">${sub.icon} ${escHtml(sub.name)}</span>
            <span class="chip">${buildSlidesData(les, sub).length} slides</span>
          </div>
          <h3 style="margin:6px 0">${escHtml(les.title)}</h3>
          <p class="muted" style="font-size:12.5px; margin-bottom:12px">${escHtml(les.intro.slice(0, 95))}${les.intro.length > 95 ? "…" : ""}</p>
          <div class="row" style="gap:6px">
            <button class="btn btn-sm btn-primary" data-ppt-open="${les.id}">👁 Preview</button>
            <button class="btn btn-sm" data-ppt-dl="${les.id}">⬇ .PPTX</button>
            <button class="btn btn-sm btn-ghost" data-ppt-pdf="${les.id}">🖨 PDF</button>
          </div>
        </div>
      `).join("") || `<div class="empty-state">No slide decks matched.</div>`;

      const find = id => all.find(x => x.les.id === id);
      grid.querySelectorAll("[data-ppt-open]").forEach(b => b.addEventListener("click", () => {
        const hit = find(b.dataset.pptOpen); if (hit) openPresenter(hit.les, hit.sub, openModal, toast);
      }));
      grid.querySelectorAll("[data-ppt-dl]").forEach(b => b.addEventListener("click", () => {
        const hit = find(b.dataset.pptDl); if (hit) downloadPPTX(hit.les, hit.sub, toast);
      }));
      grid.querySelectorAll("[data-ppt-pdf]").forEach(b => b.addEventListener("click", () => {
        const hit = find(b.dataset.pptPdf); if (hit) printDeck(hit.les, hit.sub);
      }));
    }

    container.querySelector("#pptSearch").addEventListener("input", e => { filterQ = e.target.value; draw(); });
    container.querySelector("#pptSubFilter").addEventListener("change", e => { filterSub = e.target.value; draw(); });
    draw();
  }

  return { buildSlidesData, buildPPTXBytes, downloadPPTX, printDeck, openPresenter, renderHub };
})();
