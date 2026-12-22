"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IMPORT_FILE_ERRORS = void 0;
exports.validateSelectedImportFile = validateSelectedImportFile;
exports.parseCsvMatrix = parseCsvMatrix;
exports.parseJsonRecords = parseJsonRecords;
exports.parseXlsxBytes = parseXlsxBytes;
exports.parseImportFile = parseImportFile;
const adminImport_1 = require("@/data/adminImport");
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
exports.IMPORT_FILE_ERRORS = {
    unsupportedFormat: 'Unsupported file format. Please upload a CSV, XLSX or JSON file.',
    oversized: 'File size exceeds the 10 MB limit.',
    empty: 'The selected file is empty.',
    unreadable: 'Unable to read this file. Please check its format.',
    legacyXls: 'Legacy binary .xls files are not supported. Please save as .xlsx, .csv, or .json.',
    xlsxDecompressionUnsupported: 'This browser does not support client-side .xlsx decompression. Please upload a .csv or .json file.',
};
function validateSelectedImportFile(file) {
    const format = (0, adminImport_1.detectImportFileFormat)(file.name);
    if (!format) {
        return { ok: false, error: exports.IMPORT_FILE_ERRORS.unsupportedFormat };
    }
    if (file.size === 0) {
        return { ok: false, error: exports.IMPORT_FILE_ERRORS.empty };
    }
    if (file.size > adminImport_1.IMPORT_MAX_FILE_SIZE_BYTES) {
        return { ok: false, error: exports.IMPORT_FILE_ERRORS.oversized };
    }
    return { ok: true, format };
}
function hasPkZipSignature(bytes) {
    return (bytes.length >= 4 &&
        bytes[0] === 0x50 &&
        bytes[1] === 0x4b &&
        bytes[2] === 0x03 &&
        bytes[3] === 0x04);
}
function hasLegacyOleSignature(bytes) {
    return (bytes.length >= 4 &&
        bytes[0] === 0xd0 &&
        bytes[1] === 0xcf &&
        bytes[2] === 0x11 &&
        bytes[3] === 0xe0);
}
function hasLikelyBinaryNullBytes(bytes) {
    const sampleLimit = Math.min(bytes.length, 4096);
    for (let i = 0; i < sampleLimit; i += 1) {
        if (bytes[i] === 0)
            return true;
    }
    return false;
}
function createSafeRecord() {
    return Object.create(null);
}
function setSafeField(record, rawKey, value) {
    const key = rawKey.trim();
    if (!key || UNSAFE_KEYS.has(key))
        return;
    record[key] = value;
}
/**
 * RFC-4180 compliant CSV parser supporting UTF-8 BOM, CRLF/LF, commas inside
 * quoted cells, escaped double quotes (""), and embedded newlines in quotes.
 */
function parseCsvMatrix(rawText) {
    const text = rawText.charCodeAt(0) === 0xfeff ? rawText.slice(1) : rawText;
    const rows = [];
    let currentRow = [];
    let currentCell = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (inQuotes) {
            if (ch === '"') {
                if (text[i + 1] === '"') {
                    currentCell += '"';
                    i += 1;
                }
                else {
                    inQuotes = false;
                }
            }
            else {
                currentCell += ch;
            }
            continue;
        }
        if (ch === '"') {
            inQuotes = true;
            continue;
        }
        if (ch === ',') {
            currentRow.push(currentCell);
            currentCell = '';
            continue;
        }
        if (ch === '\r' || ch === '\n') {
            if (ch === '\r' && text[i + 1] === '\n') {
                i += 1;
            }
            currentRow.push(currentCell);
            rows.push(currentRow);
            currentRow = [];
            currentCell = '';
            continue;
        }
        currentCell += ch;
    }
    if (inQuotes) {
        throw new Error('Unterminated quoted field in CSV.');
    }
    if (currentCell.length > 0 || currentRow.length > 0) {
        currentRow.push(currentCell);
        rows.push(currentRow);
    }
    // Filter completely blank rows while preserving header + populated records
    return rows.filter((row) => row.some((cell) => cell.trim() !== ''));
}
function matrixToParsedResult(format, matrix) {
    if (matrix.length === 0) {
        throw new Error(exports.IMPORT_FILE_ERRORS.empty);
    }
    const rawHeaders = matrix[0].map((header) => header.trim());
    const nonEmptyHeaders = rawHeaders.filter(Boolean);
    if (nonEmptyHeaders.length === 0) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const dataRows = matrix.slice(1);
    if (dataRows.length === 0) {
        return {
            format,
            headers: nonEmptyHeaders,
            rows: [],
        };
    }
    const records = dataRows.map((cells, idx) => {
        const rawData = createSafeRecord();
        for (let col = 0; col < rawHeaders.length; col += 1) {
            const header = rawHeaders[col];
            if (!header)
                continue;
            setSafeField(rawData, header, cells[col] ?? '');
        }
        return {
            rowNumber: idx + 1,
            rawData,
        };
    });
    return {
        format,
        headers: nonEmptyHeaders,
        rows: records,
    };
}
function parseJsonRecords(rawText) {
    const cleanText = rawText.charCodeAt(0) === 0xfeff ? rawText.slice(1).trim() : rawText.trim();
    if (!cleanText) {
        throw new Error(exports.IMPORT_FILE_ERRORS.empty);
    }
    let parsed;
    try {
        parsed = JSON.parse(cleanText);
    }
    catch {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    if (!Array.isArray(parsed)) {
        throw new Error('Invalid JSON format. Expected a top-level JSON array of content objects.');
    }
    if (parsed.length === 0) {
        return {
            format: 'json',
            headers: [],
            rows: [],
        };
    }
    const headerSet = new Set();
    const rows = [];
    for (let i = 0; i < parsed.length; i += 1) {
        const item = parsed[i];
        if (item === null ||
            typeof item !== 'object' ||
            Array.isArray(item)) {
            throw new Error(`Invalid JSON record at item ${i + 1}. Each entry must be a JSON object.`);
        }
        const safeObj = createSafeRecord();
        for (const [key, val] of Object.entries(item)) {
            const trimmedKey = key.trim();
            if (!trimmedKey || UNSAFE_KEYS.has(trimmedKey))
                continue;
            headerSet.add(trimmedKey);
            safeObj[trimmedKey] = val;
        }
        rows.push({
            rowNumber: i + 1,
            rawData: safeObj,
        });
    }
    return {
        format: 'json',
        headers: Array.from(headerSet),
        rows,
    };
}
function readUint16LE(bytes, offset) {
    return bytes[offset] | (bytes[offset + 1] << 8);
}
function readUint32LE(bytes, offset) {
    return ((bytes[offset] |
        (bytes[offset + 1] << 8) |
        (bytes[offset + 2] << 16) |
        (bytes[offset + 3] << 24)) >>>
        0);
}
function findEndOfCentralDirectory(bytes) {
    const minOffset = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minOffset; i -= 1) {
        if (bytes[i] === 0x50 &&
            bytes[i + 1] === 0x4b &&
            bytes[i + 2] === 0x05 &&
            bytes[i + 3] === 0x06) {
            return i;
        }
    }
    return -1;
}
function readZipCentralDirectory(bytes) {
    const eocdOffset = findEndOfCentralDirectory(bytes);
    if (eocdOffset === -1) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const totalEntries = readUint16LE(bytes, eocdOffset + 10);
    const centralDirOffset = readUint32LE(bytes, eocdOffset + 16);
    const entries = new Map();
    const decoder = new TextDecoder('utf-8');
    let cursor = centralDirOffset;
    for (let i = 0; i < totalEntries; i += 1) {
        if (cursor + 46 > bytes.length ||
            bytes[cursor] !== 0x50 ||
            bytes[cursor + 1] !== 0x4b ||
            bytes[cursor + 2] !== 0x01 ||
            bytes[cursor + 3] !== 0x02) {
            throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
        }
        const compressionMethod = readUint16LE(bytes, cursor + 10);
        const compressedSize = readUint32LE(bytes, cursor + 20);
        const fileNameLen = readUint16LE(bytes, cursor + 28);
        const extraLen = readUint16LE(bytes, cursor + 30);
        const commentLen = readUint16LE(bytes, cursor + 32);
        const localHeaderOffset = readUint32LE(bytes, cursor + 42);
        const nameStart = cursor + 46;
        const nameEnd = nameStart + fileNameLen;
        if (nameEnd > bytes.length) {
            throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
        }
        const name = decoder.decode(bytes.subarray(nameStart, nameEnd));
        entries.set(name, {
            name,
            compressionMethod,
            compressedSize,
            localHeaderOffset,
        });
        cursor = nameEnd + extraLen + commentLen;
    }
    return entries;
}
async function extractZipEntryText(bytes, entry) {
    const offset = entry.localHeaderOffset;
    if (offset + 30 > bytes.length ||
        bytes[offset] !== 0x50 ||
        bytes[offset + 1] !== 0x4b ||
        bytes[offset + 2] !== 0x03 ||
        bytes[offset + 3] !== 0x04) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const fileNameLen = readUint16LE(bytes, offset + 26);
    const extraLen = readUint16LE(bytes, offset + 28);
    const dataStart = offset + 30 + fileNameLen + extraLen;
    const dataEnd = dataStart + entry.compressedSize;
    if (dataEnd > bytes.length) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const compressedSlice = bytes.subarray(dataStart, dataEnd);
    const decoder = new TextDecoder('utf-8');
    if (entry.compressionMethod === 0) {
        return decoder.decode(compressedSlice);
    }
    if (entry.compressionMethod === 8) {
        if (typeof DecompressionStream === 'undefined') {
            throw new Error(exports.IMPORT_FILE_ERRORS.xlsxDecompressionUnsupported);
        }
        const stream = new Blob([
            compressedSlice.slice().buffer,
        ])
            .stream()
            .pipeThrough(new DecompressionStream('deflate-raw'));
        const decompressedBuffer = await new Response(stream).arrayBuffer();
        return decoder.decode(new Uint8Array(decompressedBuffer));
    }
    throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
}
function decodeXmlEntities(text) {
    return text
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
        .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
        .replace(/&amp;/g, '&');
}
function columnRefToZeroBasedIndex(cellRef) {
    const match = /^([A-Za-z]+)/.exec(cellRef);
    if (!match)
        return -1;
    const letters = match[1].toUpperCase();
    let col = 0;
    for (let i = 0; i < letters.length; i += 1) {
        col = col * 26 + (letters.charCodeAt(i) - 64);
    }
    return col - 1;
}
function parseSharedStringsXml(xml) {
    const strings = [];
    const siRegex = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
    let siMatch;
    while ((siMatch = siRegex.exec(xml)) !== null) {
        const inner = siMatch[1];
        const tRegex = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
        let combined = '';
        let tMatch;
        while ((tMatch = tRegex.exec(inner)) !== null) {
            combined += decodeXmlEntities(tMatch[1]);
        }
        strings.push(combined);
    }
    return strings;
}
function resolveFirstWorksheetEntryPath(entries, workbookXml, relsXml) {
    if (workbookXml && relsXml) {
        const firstSheetMatch = /<sheet\b[^>]*r:id="([^"]+)"/.exec(workbookXml) ??
            /<sheet\b[^>]*rid="([^"]+)"/i.exec(workbookXml);
        const relId = firstSheetMatch?.[1];
        if (relId) {
            const relRegex = new RegExp(`<Relationship\\b[^>]*Id="${relId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*Target="([^"]+)"`);
            const targetMatch = relRegex.exec(relsXml);
            if (targetMatch?.[1]) {
                const normalized = targetMatch[1].replace(/^\/+/, '');
                const candidate = normalized.startsWith('xl/')
                    ? normalized
                    : `xl/${normalized}`;
                if (entries.has(candidate)) {
                    return candidate;
                }
            }
        }
    }
    if (entries.has('xl/worksheets/sheet1.xml')) {
        return 'xl/worksheets/sheet1.xml';
    }
    for (const key of entries.keys()) {
        if (/^xl\/worksheets\/sheet\d+\.xml$/i.test(key)) {
            return key;
        }
    }
    return null;
}
function parseWorksheetXmlToMatrix(sheetXml, sharedStrings) {
    const rowRegex = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
    const matrix = [];
    let maxCols = 0;
    let rowMatch;
    while ((rowMatch = rowRegex.exec(sheetXml)) !== null) {
        const rowBody = rowMatch[1];
        const rowValues = [];
        const cellRegex = /<c\b([^>]*)>([\s\S]*?)<\/c>/g;
        let cellMatch;
        let sequentialCol = 0;
        while ((cellMatch = cellRegex.exec(rowBody)) !== null) {
            const attrs = cellMatch[1];
            const cellBody = cellMatch[2];
            const refMatch = /\br="([A-Za-z]+\d+)"/.exec(attrs);
            const colIndex = refMatch
                ? columnRefToZeroBasedIndex(refMatch[1])
                : sequentialCol;
            sequentialCol = Math.max(sequentialCol + 1, colIndex + 1);
            const typeMatch = /\bt="([^"]+)"/.exec(attrs);
            const cellType = typeMatch?.[1] ?? '';
            let cellValue = '';
            if (cellType === 'inlineStr') {
                const inlineRegex = /<t\b[^>]*>([\s\S]*?)<\/t>/g;
                let inlinePart;
                while ((inlinePart = inlineRegex.exec(cellBody)) !== null) {
                    cellValue += decodeXmlEntities(inlinePart[1]);
                }
            }
            else {
                const vMatch = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(cellBody);
                const rawV = vMatch ? decodeXmlEntities(vMatch[1]) : '';
                if (cellType === 's') {
                    const idx = Number(rawV);
                    cellValue = Number.isInteger(idx) ? (sharedStrings[idx] ?? '') : '';
                }
                else if (cellType === 'b') {
                    cellValue = rawV === '1' ? 'true' : 'false';
                }
                else {
                    cellValue = rawV;
                }
            }
            if (colIndex >= 0) {
                while (rowValues.length <= colIndex) {
                    rowValues.push('');
                }
                rowValues[colIndex] = cellValue;
            }
        }
        if (rowValues.some((cell) => cell.trim() !== '')) {
            maxCols = Math.max(maxCols, rowValues.length);
            matrix.push(rowValues);
        }
    }
    return matrix.map((row) => {
        const padded = [...row];
        while (padded.length < maxCols) {
            padded.push('');
        }
        return padded;
    });
}
async function parseXlsxBytes(bytes) {
    if (hasLegacyOleSignature(bytes)) {
        throw new Error(exports.IMPORT_FILE_ERRORS.legacyXls);
    }
    if (!hasPkZipSignature(bytes)) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const entries = readZipCentralDirectory(bytes);
    const sharedStringsEntry = entries.get('xl/sharedStrings.xml');
    const workbookEntry = entries.get('xl/workbook.xml');
    const relsEntry = entries.get('xl/_rels/workbook.xml.rels');
    const [sharedStringsXml, workbookXml, relsXml] = await Promise.all([
        sharedStringsEntry ? extractZipEntryText(bytes, sharedStringsEntry) : null,
        workbookEntry ? extractZipEntryText(bytes, workbookEntry) : null,
        relsEntry ? extractZipEntryText(bytes, relsEntry) : null,
    ]);
    const sheetPath = resolveFirstWorksheetEntryPath(entries, workbookXml ?? undefined, relsXml ?? undefined);
    if (!sheetPath) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const sheetEntry = entries.get(sheetPath);
    if (!sheetEntry) {
        throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
    }
    const sheetXml = await extractZipEntryText(bytes, sheetEntry);
    const sharedStrings = sharedStringsXml
        ? parseSharedStringsXml(sharedStringsXml)
        : [];
    const matrix = parseWorksheetXmlToMatrix(sheetXml, sharedStrings);
    return matrixToParsedResult('xlsx', matrix);
}
/**
 * Parses a validated CSV, XLSX, or JSON File object strictly on the client.
 */
async function parseImportFile(file) {
    const precheck = validateSelectedImportFile(file);
    if (!precheck.ok) {
        throw new Error(precheck.error);
    }
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (bytes.length === 0) {
        throw new Error(exports.IMPORT_FILE_ERRORS.empty);
    }
    switch (precheck.format) {
        case 'xlsx': {
            return parseXlsxBytes(bytes);
        }
        case 'csv': {
            if (hasPkZipSignature(bytes)) {
                throw new Error('This file appears to be a ZIP/XLSX archive with a .csv extension. Please upload a valid CSV text file.');
            }
            if (hasLegacyOleSignature(bytes) || hasLikelyBinaryNullBytes(bytes)) {
                throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
            }
            const text = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
            const matrix = parseCsvMatrix(text);
            return matrixToParsedResult('csv', matrix);
        }
        case 'json': {
            if (hasPkZipSignature(bytes) || hasLikelyBinaryNullBytes(bytes)) {
                throw new Error(exports.IMPORT_FILE_ERRORS.unreadable);
            }
            const text = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
            return parseJsonRecords(text);
        }
    }
}
