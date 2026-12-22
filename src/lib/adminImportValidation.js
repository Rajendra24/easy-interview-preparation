"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateParsedImportRecords = validateParsedImportRecords;
const adminInterviewQuestions_1 = require("@/data/adminInterviewQuestions");
const adminLessons_1 = require("@/data/adminLessons");
const adminPracticeQuestions_1 = require("@/data/adminPracticeQuestions");
const VALID_STATUSES = new Set([
    'published',
    'draft',
    'in_review',
    'archived',
]);
const VALID_DIFFICULTIES = new Set([
    'beginner',
    'intermediate',
    'advanced',
]);
const VALID_LANGUAGES = new Set(adminPracticeQuestions_1.ADMIN_QUESTION_PROGRAMMING_LANGUAGES.map((item) => item.value));
function normalizeHeaderToken(key) {
    return key.trim().toLowerCase().replace(/[\s_-]+/g, '');
}
function getFieldValue(rawData, aliases) {
    for (const alias of aliases) {
        if (alias in rawData)
            return rawData[alias];
    }
    const normalizedMap = new Map();
    for (const [key, value] of Object.entries(rawData)) {
        normalizedMap.set(normalizeHeaderToken(key), value);
    }
    for (const alias of aliases) {
        const val = normalizedMap.get(normalizeHeaderToken(alias));
        if (val !== undefined)
            return val;
    }
    return undefined;
}
function asTrimmedString(value) {
    if (value === null || value === undefined)
        return '';
    if (typeof value === 'string')
        return value.trim();
    if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value).trim();
    }
    return '';
}
function hasAnyHeaderAlias(headers, aliases) {
    const normalizedHeaders = new Set(headers.map(normalizeHeaderToken));
    return aliases.some((alias) => normalizedHeaders.has(normalizeHeaderToken(alias)));
}
function parseContentStatus(raw) {
    const normalized = asTrimmedString(raw)
        .toLowerCase()
        .replace(/[\s-]+/g, '_');
    if (!normalized)
        return null;
    if (VALID_STATUSES.has(normalized)) {
        return normalized;
    }
    return null;
}
function parseDifficulty(raw) {
    const normalized = asTrimmedString(raw).toLowerCase();
    if (VALID_DIFFICULTIES.has(normalized)) {
        return normalized;
    }
    return null;
}
function parsePracticeQuestionType(raw) {
    const normalized = asTrimmedString(raw)
        .toLowerCase()
        .replace(/[\s/-]+/g, '_');
    switch (normalized) {
        case 'mcq':
        case 'single_correct':
        case 'multiple_choice':
            return 'mcq';
        case 'multiple_select':
        case 'multi_select':
            return 'multiple_select';
        case 'true_false':
        case 'boolean':
        case 't_f':
            return 'true_false';
        case 'coding':
        case 'code':
            return 'coding';
        case 'output_based':
        case 'output':
            return 'output_based';
        default:
            return null;
    }
}
function parseProgrammingLanguage(raw) {
    const normalized = asTrimmedString(raw).toLowerCase();
    if (!normalized)
        return null;
    if (normalized === 'c++')
        return 'cpp';
    if (normalized === 'js')
        return 'javascript';
    if (normalized === 'ts')
        return 'typescript';
    if (normalized === 'py')
        return 'python';
    if (VALID_LANGUAGES.has(normalized)) {
        return normalized;
    }
    return null;
}
function parseStringList(raw, splitCommas = true) {
    if (Array.isArray(raw)) {
        return raw.map((item) => asTrimmedString(item));
    }
    const str = asTrimmedString(raw);
    if (!str)
        return [];
    if (str.startsWith('[') && str.endsWith(']')) {
        try {
            const parsed = JSON.parse(str);
            if (Array.isArray(parsed)) {
                return parsed.map((item) => asTrimmedString(item));
            }
        }
        catch {
            // Fallback to delimiter split
        }
    }
    if (str.includes('|')) {
        return str.split('|').map((item) => item.trim());
    }
    if (str.includes(';')) {
        return str.split(';').map((item) => item.trim());
    }
    if (splitCommas && str.includes(',')) {
        return str.split(',').map((item) => item.trim());
    }
    return [str];
}
function parseStrictBoolean(raw) {
    if (raw === undefined || raw === null)
        return null;
    if (typeof raw === 'boolean')
        return raw;
    const normalized = asTrimmedString(raw).toLowerCase();
    if (!normalized)
        return null;
    if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
        return true;
    }
    if (normalized === 'false' || normalized === '0' || normalized === 'no') {
        return false;
    }
    return 'invalid';
}
function parseEstimatedAnswerTimeValue(raw) {
    const str = asTrimmedString(raw);
    if (!str)
        return null;
    if ((0, adminInterviewQuestions_1.isValidEstimatedAnswerTime)(str))
        return str;
    const normalized = str.toLowerCase().replace(/[–—]/g, '-');
    const labelMap = new Map(adminInterviewQuestions_1.ADMIN_INTERVIEW_ESTIMATED_TIME_OPTIONS.map((opt) => [
        opt.label.toLowerCase().replace(/[–—]/g, '-'),
        opt.value,
    ]));
    const direct = labelMap.get(normalized);
    if (direct)
        return direct;
    if (normalized === '< 1 min' || normalized === '<1 minute') {
        return 'under_1_min';
    }
    if (normalized === '1-2 mins' || normalized === '1-2 min')
        return '1_2_min';
    if (normalized === '3-5 mins' || normalized === '3-5 min')
        return '3_5_min';
    if (normalized === '5-10 mins' || normalized === '5-10 min') {
        return '5_10_min';
    }
    if (normalized === '> 10 mins' || normalized === '>10 minutes') {
        return 'over_10_min';
    }
    return 'invalid';
}
function buildRowStatus(issues) {
    const errors = issues
        .filter((item) => item.severity === 'error')
        .map((item) => `${item.field}: ${item.message}`);
    const warnings = issues
        .filter((item) => item.severity === 'warning')
        .map((item) => `${item.field}: ${item.message}`);
    const status = errors.length > 0 ? 'error' : warnings.length > 0 ? 'warning' : 'valid';
    return { status, errors, warnings };
}
// ============================================================================
// Content-Type-Specific Validation Engines
// ============================================================================
function validateLessonsImport(parsed, hierarchy) {
    const missingColumns = [];
    if (!hasAnyHeaderAlias(parsed.headers, ['title', 'lessonTitle'])) {
        missingColumns.push('title');
    }
    if (!hasAnyHeaderAlias(parsed.headers, [
        'content',
        'articleContent',
        'videoUrl',
        'pdfUrl',
        'externalUrl',
    ])) {
        missingColumns.push('content');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['status'])) {
        missingColumns.push('status');
    }
    const seenTitles = new Set();
    const existingTitlesInTopic = new Set(adminLessons_1.ADMIN_LESSONS_MOCK_DATA.filter((lesson) => lesson.learningPathId === hierarchy.learningPathId &&
        lesson.subjectId === hierarchy.subjectId &&
        lesson.topicId === hierarchy.topicId).map((lesson) => lesson.title.trim().toLowerCase()));
    const rows = parsed.rows.map((record) => {
        const issues = [];
        const title = asTrimmedString(getFieldValue(record.rawData, ['title', 'lessonTitle']));
        const description = asTrimmedString(getFieldValue(record.rawData, ['description', 'shortDescription']));
        const content = asTrimmedString(getFieldValue(record.rawData, [
            'content',
            'articleContent',
            'videoUrl',
            'pdfUrl',
            'externalUrl',
        ]));
        const rawStatus = getFieldValue(record.rawData, ['status']);
        const parsedStatus = parseContentStatus(rawStatus);
        const rawDuration = asTrimmedString(getFieldValue(record.rawData, [
            'estimatedDuration',
            'durationMinutes',
            'duration',
        ]));
        const rawTags = getFieldValue(record.rawData, ['tags', 'keywords']);
        // Title checks
        if (!title) {
            issues.push({
                field: 'title',
                severity: 'error',
                message: 'Lesson title is required.',
            });
        }
        else if (title.length < adminLessons_1.LESSON_TITLE_MIN_LENGTH) {
            issues.push({
                field: 'title',
                severity: 'error',
                message: `Lesson title must be at least ${adminLessons_1.LESSON_TITLE_MIN_LENGTH} characters.`,
            });
        }
        else if (title.length > adminLessons_1.LESSON_TITLE_MAX_LENGTH) {
            issues.push({
                field: 'title',
                severity: 'error',
                message: `Lesson title cannot exceed ${adminLessons_1.LESSON_TITLE_MAX_LENGTH} characters.`,
            });
        }
        else {
            const normalizedTitle = title.toLowerCase();
            if (seenTitles.has(normalizedTitle)) {
                issues.push({
                    field: 'title',
                    severity: 'warning',
                    message: 'Duplicate lesson title detected earlier in this file.',
                });
            }
            else if (existingTitlesInTopic.has(normalizedTitle)) {
                issues.push({
                    field: 'title',
                    severity: 'warning',
                    message: 'A lesson with this title already exists in the selected topic.',
                });
            }
            seenTitles.add(normalizedTitle);
        }
        // Content checks
        if (!content) {
            issues.push({
                field: 'content',
                severity: 'error',
                message: 'Lesson content or resource URL is required.',
            });
        }
        else if (/^https?:\/\//i.test(content) &&
            !(0, adminLessons_1.isValidHttpUrl)(content)) {
            issues.push({
                field: 'content',
                severity: 'error',
                message: 'Resource URL is not a valid HTTP or HTTPS address.',
            });
        }
        // Status checks
        if (!asTrimmedString(rawStatus)) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: 'status is required (published, draft, in_review, or archived).',
            });
        }
        else if (!parsedStatus) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: `Unsupported status "${asTrimmedString(rawStatus)}".`,
            });
        }
        // Estimated duration checks
        let durationMinutes = 10;
        if (!rawDuration) {
            issues.push({
                field: 'estimatedDuration',
                severity: 'warning',
                message: 'Optional estimatedDuration is missing (will default to 10 min).',
            });
        }
        else if (!/^\d+$/.test(rawDuration) ||
            Number(rawDuration) < adminLessons_1.LESSON_DURATION_MIN ||
            Number(rawDuration) > adminLessons_1.LESSON_DURATION_MAX) {
            issues.push({
                field: 'estimatedDuration',
                severity: 'error',
                message: `estimatedDuration must be a whole number between ${adminLessons_1.LESSON_DURATION_MIN} and ${adminLessons_1.LESSON_DURATION_MAX}.`,
            });
        }
        else {
            durationMinutes = Number(rawDuration);
        }
        // Description checks
        if (!description) {
            issues.push({
                field: 'description',
                severity: 'warning',
                message: 'Optional description is missing.',
            });
        }
        else if (description.length > adminLessons_1.LESSON_DESCRIPTION_MAX_LENGTH) {
            issues.push({
                field: 'description',
                severity: 'warning',
                message: `Description exceeds ${adminLessons_1.LESSON_DESCRIPTION_MAX_LENGTH} characters and may be truncated.`,
            });
        }
        // Tags formatting check
        const tags = parseStringList(rawTags, true);
        if (tags.some((t) => !t)) {
            issues.push({
                field: 'tags',
                severity: 'error',
                message: 'Tags contain an empty value.',
            });
        }
        else if (tags.length > adminInterviewQuestions_1.INTERVIEW_TAGS_MAX_COUNT) {
            issues.push({
                field: 'tags',
                severity: 'warning',
                message: `More than ${adminInterviewQuestions_1.INTERVIEW_TAGS_MAX_COUNT} tags provided.`,
            });
        }
        const { status, errors, warnings } = buildRowStatus(issues);
        return {
            rowNumber: record.rowNumber,
            rawData: record.rawData,
            normalizedData: {
                title: title || '(Missing title)',
                slug: (0, adminLessons_1.slugifyLessonTitle)(title),
                description,
                content,
                status: parsedStatus ?? asTrimmedString(rawStatus) ?? 'invalid',
                durationMinutes,
                tags,
                topicId: hierarchy.topicId,
            },
            status,
            errors,
            warnings,
            issues,
        };
    });
    return finalizeValidationResult(rows, missingColumns);
}
function resolveOptionSelection(token, options) {
    const cleaned = token.trim();
    if (!cleaned)
        return null;
    // Letter index A-F
    if (/^[A-Fa-f]$/.test(cleaned)) {
        const idx = cleaned.toUpperCase().charCodeAt(0) - 65;
        return idx >= 0 && idx < options.length ? idx : null;
    }
    // 1-based numeric index "1".."6"
    if (/^[1-6]$/.test(cleaned)) {
        const idx = Number(cleaned) - 1;
        return idx >= 0 && idx < options.length ? idx : null;
    }
    const exactIdx = options.findIndex((opt) => opt.trim().toLowerCase() === cleaned.toLowerCase());
    return exactIdx >= 0 ? exactIdx : null;
}
function validatePracticeQuestionsImport(parsed, hierarchy) {
    const missingColumns = [];
    if (!hasAnyHeaderAlias(parsed.headers, ['questionText', 'question'])) {
        missingColumns.push('questionText');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['questionType', 'type'])) {
        missingColumns.push('questionType');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['difficulty'])) {
        missingColumns.push('difficulty');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['status'])) {
        missingColumns.push('status');
    }
    const seenQuestions = new Set();
    const existingQuestions = new Set(adminPracticeQuestions_1.ADMIN_PRACTICE_QUESTIONS_MOCK_DATA.map((item) => item.questionText.trim().toLowerCase()));
    const rows = parsed.rows.map((record) => {
        const issues = [];
        const questionText = asTrimmedString(getFieldValue(record.rawData, ['questionText', 'question']));
        const rawType = getFieldValue(record.rawData, ['questionType', 'type']);
        const questionType = parsePracticeQuestionType(rawType);
        const rawDifficulty = getFieldValue(record.rawData, ['difficulty']);
        const difficulty = parseDifficulty(rawDifficulty);
        const rawStatus = getFieldValue(record.rawData, ['status']);
        const statusValue = parseContentStatus(rawStatus);
        const rawOptions = getFieldValue(record.rawData, ['options']);
        const rawCorrect = getFieldValue(record.rawData, [
            'correctAnswer',
            'answer',
        ]);
        const explanation = asTrimmedString(getFieldValue(record.rawData, ['explanation']));
        const rawLanguage = getFieldValue(record.rawData, [
            'programmingLanguage',
            'language',
        ]);
        const starterCode = asTrimmedString(getFieldValue(record.rawData, ['starterCode', 'codeSnippet', 'code']));
        const rawTestCases = getFieldValue(record.rawData, ['testCases']);
        // Question text
        if (!questionText) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: 'questionText is required.',
            });
        }
        else if (questionText.length < adminPracticeQuestions_1.QUESTION_TEXT_MIN_LENGTH) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: `Question text must be at least ${adminPracticeQuestions_1.QUESTION_TEXT_MIN_LENGTH} meaningful characters.`,
            });
        }
        else if (questionText.length > adminPracticeQuestions_1.QUESTION_TEXT_MAX_LENGTH) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: `Question text cannot exceed ${adminPracticeQuestions_1.QUESTION_TEXT_MAX_LENGTH} characters.`,
            });
        }
        else {
            const normalized = questionText.toLowerCase();
            if (seenQuestions.has(normalized) || existingQuestions.has(normalized)) {
                issues.push({
                    field: 'questionText',
                    severity: 'warning',
                    message: 'Duplicate-looking question text detected.',
                });
            }
            seenQuestions.add(normalized);
        }
        // Question Type
        if (!asTrimmedString(rawType)) {
            issues.push({
                field: 'questionType',
                severity: 'error',
                message: 'questionType is required.',
            });
        }
        else if (!questionType) {
            issues.push({
                field: 'questionType',
                severity: 'error',
                message: `Unsupported questionType "${asTrimmedString(rawType)}".`,
            });
        }
        // Difficulty
        if (!asTrimmedString(rawDifficulty)) {
            issues.push({
                field: 'difficulty',
                severity: 'error',
                message: 'difficulty is required (beginner, intermediate, advanced).',
            });
        }
        else if (!difficulty) {
            issues.push({
                field: 'difficulty',
                severity: 'error',
                message: `Invalid difficulty "${asTrimmedString(rawDifficulty)}".`,
            });
        }
        // Status
        if (!asTrimmedString(rawStatus)) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: 'status is required.',
            });
        }
        else if (!statusValue) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: `Unsupported status "${asTrimmedString(rawStatus)}".`,
            });
        }
        const requiresCompleteKey = statusValue === 'published' || statusValue === 'in_review';
        // Type-specific validation matching AdminAddPracticeQuestionForm
        if (questionType === 'mcq') {
            const optionItems = parseStringList(rawOptions, false);
            if (optionItems.length < adminPracticeQuestions_1.MCQ_MIN_OPTIONS ||
                optionItems.length > adminPracticeQuestions_1.MCQ_MAX_OPTIONS) {
                issues.push({
                    field: 'options',
                    severity: 'error',
                    message: `MCQ requires ${adminPracticeQuestions_1.MCQ_MIN_OPTIONS} to ${adminPracticeQuestions_1.MCQ_MAX_OPTIONS} options (separated by | or ; or JSON array).`,
                });
            }
            else if (optionItems.some((opt) => !opt)) {
                issues.push({
                    field: 'options',
                    severity: 'error',
                    message: 'All MCQ answer options must be non-empty.',
                });
            }
            else {
                const answers = parseStringList(rawCorrect, false).filter(Boolean);
                if (answers.length !== 1) {
                    issues.push({
                        field: 'correctAnswer',
                        severity: 'error',
                        message: 'MCQ requires exactly one correctAnswer.',
                    });
                }
                else if (resolveOptionSelection(answers[0], optionItems) === null) {
                    issues.push({
                        field: 'correctAnswer',
                        severity: 'error',
                        message: 'correctAnswer does not match any provided MCQ option.',
                    });
                }
            }
        }
        else if (questionType === 'multiple_select') {
            const optionItems = parseStringList(rawOptions, false);
            if (optionItems.length < adminPracticeQuestions_1.MULTI_SELECT_MIN_OPTIONS ||
                optionItems.length > adminPracticeQuestions_1.MULTI_SELECT_MAX_OPTIONS) {
                issues.push({
                    field: 'options',
                    severity: 'error',
                    message: `Multiple Select requires ${adminPracticeQuestions_1.MULTI_SELECT_MIN_OPTIONS} to ${adminPracticeQuestions_1.MULTI_SELECT_MAX_OPTIONS} options.`,
                });
            }
            else if (optionItems.some((opt) => !opt)) {
                issues.push({
                    field: 'options',
                    severity: 'error',
                    message: 'All Multiple Select options must be non-empty.',
                });
            }
            else {
                const answers = parseStringList(rawCorrect, false).filter(Boolean);
                const resolvedIndices = new Set();
                let invalidRef = false;
                for (const ans of answers) {
                    const idx = resolveOptionSelection(ans, optionItems);
                    if (idx === null) {
                        invalidRef = true;
                    }
                    else {
                        resolvedIndices.add(idx);
                    }
                }
                if (invalidRef) {
                    issues.push({
                        field: 'correctAnswer',
                        severity: 'error',
                        message: 'One or more correctAnswer items do not match the provided options.',
                    });
                }
                else if (resolvedIndices.size < 2) {
                    issues.push({
                        field: 'correctAnswer',
                        severity: 'error',
                        message: 'Multiple Select requires at least two correct answers.',
                    });
                }
                else if (resolvedIndices.size >= optionItems.length) {
                    issues.push({
                        field: 'correctAnswer',
                        severity: 'error',
                        message: 'At least one Multiple Select option must remain incorrect.',
                    });
                }
            }
        }
        else if (questionType === 'true_false') {
            const parsedBool = parseStrictBoolean(rawCorrect);
            if (parsedBool === null || parsedBool === 'invalid') {
                issues.push({
                    field: 'correctAnswer',
                    severity: 'error',
                    message: 'True/False requires a valid boolean correctAnswer (true or false).',
                });
            }
        }
        else if (questionType === 'coding') {
            const lang = parseProgrammingLanguage(rawLanguage);
            if (!lang) {
                issues.push({
                    field: 'programmingLanguage',
                    severity: 'error',
                    message: 'Coding questions require a supported programmingLanguage (javascript, typescript, python, java, cpp, sql).',
                });
            }
            const refSolution = asTrimmedString(rawCorrect);
            if (requiresCompleteKey && !refSolution) {
                issues.push({
                    field: 'correctAnswer',
                    severity: 'error',
                    message: 'Coding questions require a reference solution (correctAnswer) for Published or In Review status.',
                });
            }
            else if (!refSolution) {
                issues.push({
                    field: 'correctAnswer',
                    severity: 'warning',
                    message: 'Reference solution is empty (allowed in Draft).',
                });
            }
            const tcList = parseStringList(rawTestCases, false);
            if (tcList.some((tc) => !tc.includes('=>') && !tc.includes(':'))) {
                issues.push({
                    field: 'testCases',
                    severity: 'error',
                    message: 'Each test case must specify input and expected output (e.g. "[1,2] => 3").',
                });
            }
        }
        else if (questionType === 'output_based') {
            const lang = parseProgrammingLanguage(rawLanguage);
            if (!lang) {
                issues.push({
                    field: 'programmingLanguage',
                    severity: 'error',
                    message: 'Output Based questions require a supported programmingLanguage.',
                });
            }
            if (!starterCode) {
                issues.push({
                    field: 'starterCode',
                    severity: 'error',
                    message: 'Output Based questions require a code snippet (starterCode / codeSnippet).',
                });
            }
            const expectedOut = asTrimmedString(rawCorrect);
            if (requiresCompleteKey && !expectedOut) {
                issues.push({
                    field: 'correctAnswer',
                    severity: 'error',
                    message: 'Output Based questions require expected output (correctAnswer) for Published or In Review status.',
                });
            }
            else if (!expectedOut) {
                issues.push({
                    field: 'correctAnswer',
                    severity: 'warning',
                    message: 'Expected output is empty (allowed in Draft).',
                });
            }
        }
        // Explanation checks
        if (!explanation) {
            issues.push({
                field: 'explanation',
                severity: 'warning',
                message: 'Optional explanation is missing.',
            });
        }
        else if (explanation.length > adminPracticeQuestions_1.QUESTION_EXPLANATION_MAX_LENGTH) {
            issues.push({
                field: 'explanation',
                severity: 'error',
                message: `Explanation cannot exceed ${adminPracticeQuestions_1.QUESTION_EXPLANATION_MAX_LENGTH.toLocaleString('en-US')} characters.`,
            });
        }
        const { status, errors, warnings } = buildRowStatus(issues);
        return {
            rowNumber: record.rowNumber,
            rawData: record.rawData,
            normalizedData: {
                questionText: questionText || '(Missing question)',
                questionType: questionType ?? null,
                rawQuestionType: asTrimmedString(rawType) || 'Unknown',
                difficulty: difficulty ?? null,
                rawDifficulty: asTrimmedString(rawDifficulty) || 'Unknown',
                status: statusValue ?? asTrimmedString(rawStatus) ?? 'draft',
                topicId: hierarchy.topicId,
            },
            status,
            errors,
            warnings,
            issues,
        };
    });
    return finalizeValidationResult(rows, missingColumns);
}
function validateInterviewQuestionsImport(parsed, hierarchy) {
    const missingColumns = [];
    if (!hasAnyHeaderAlias(parsed.headers, ['questionText', 'question'])) {
        missingColumns.push('questionText');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['answer', 'explanation'])) {
        missingColumns.push('answer');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['difficulty'])) {
        missingColumns.push('difficulty');
    }
    if (!hasAnyHeaderAlias(parsed.headers, ['status'])) {
        missingColumns.push('status');
    }
    const seenQuestions = new Set();
    const existingQuestions = new Set(adminInterviewQuestions_1.ADMIN_INTERVIEW_QUESTIONS_MOCK_DATA.map((item) => item.questionText.trim().toLowerCase()));
    const rows = parsed.rows.map((record) => {
        const issues = [];
        const questionText = asTrimmedString(getFieldValue(record.rawData, ['questionText', 'question']));
        const answer = asTrimmedString(getFieldValue(record.rawData, ['answer', 'explanation']));
        const rawDifficulty = getFieldValue(record.rawData, ['difficulty']);
        const difficulty = parseDifficulty(rawDifficulty);
        const rawStatus = getFieldValue(record.rawData, ['status']);
        const statusValue = parseContentStatus(rawStatus);
        const rawTags = getFieldValue(record.rawData, ['tags', 'concepts']);
        const rawTime = getFieldValue(record.rawData, [
            'estimatedAnswerTime',
            'estimatedTime',
        ]);
        const rawIncludePrep = getFieldValue(record.rawData, [
            'includeInInterviewPreparation',
            'includeInPrep',
        ]);
        const rawFeatured = getFieldValue(record.rawData, ['isFeatured', 'featured']);
        // Question text (10-500 meaningful chars)
        if (!questionText) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: 'questionText is required.',
            });
        }
        else if (questionText.length < adminInterviewQuestions_1.INTERVIEW_QUESTION_TEXT_MIN_LENGTH) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: `Question text must contain at least ${adminInterviewQuestions_1.INTERVIEW_QUESTION_TEXT_MIN_LENGTH} meaningful characters.`,
            });
        }
        else if (questionText.length > adminInterviewQuestions_1.INTERVIEW_QUESTION_TEXT_MAX_LENGTH) {
            issues.push({
                field: 'questionText',
                severity: 'error',
                message: `Question text cannot exceed ${adminInterviewQuestions_1.INTERVIEW_QUESTION_TEXT_MAX_LENGTH} characters.`,
            });
        }
        else {
            const normalized = questionText.toLowerCase();
            if (seenQuestions.has(normalized) || existingQuestions.has(normalized)) {
                issues.push({
                    field: 'questionText',
                    severity: 'warning',
                    message: 'Duplicate-looking interview question detected.',
                });
            }
            seenQuestions.add(normalized);
        }
        // Difficulty
        if (!asTrimmedString(rawDifficulty)) {
            issues.push({
                field: 'difficulty',
                severity: 'error',
                message: 'difficulty is required (beginner, intermediate, advanced).',
            });
        }
        else if (!difficulty) {
            issues.push({
                field: 'difficulty',
                severity: 'error',
                message: `Invalid difficulty "${asTrimmedString(rawDifficulty)}".`,
            });
        }
        // Status
        if (!asTrimmedString(rawStatus)) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: 'status is required.',
            });
        }
        else if (!statusValue) {
            issues.push({
                field: 'status',
                severity: 'error',
                message: `Unsupported status "${asTrimmedString(rawStatus)}".`,
            });
        }
        // Answer policy (Published / In Review require >=30 meaningful chars; Draft warns if incomplete)
        const enforceCompleteAnswer = statusValue === 'published' || statusValue === 'in_review';
        const meaningfulLen = (0, adminInterviewQuestions_1.getMeaningfulInterviewAnswerLength)(answer);
        if (answer.length > adminInterviewQuestions_1.INTERVIEW_ANSWER_MAX_LENGTH) {
            issues.push({
                field: 'answer',
                severity: 'error',
                message: 'The answer cannot exceed 5,000 characters.',
            });
        }
        else if (enforceCompleteAnswer) {
            if (meaningfulLen === 0) {
                issues.push({
                    field: 'answer',
                    severity: 'error',
                    message: 'Answer / explanation is required for Published or In Review questions.',
                });
            }
            else if (meaningfulLen < adminInterviewQuestions_1.INTERVIEW_ANSWER_MIN_LENGTH) {
                issues.push({
                    field: 'answer',
                    severity: 'error',
                    message: 'The answer must contain at least 30 meaningful characters.',
                });
            }
        }
        else if (meaningfulLen < adminInterviewQuestions_1.INTERVIEW_ANSWER_MIN_LENGTH) {
            issues.push({
                field: 'answer',
                severity: 'warning',
                message: 'Answer has fewer than 30 meaningful characters (allowed in Draft).',
            });
        }
        // Tags (max 10, no duplicates, no empty segments)
        const tags = parseStringList(rawTags, true);
        if (tags.length > adminInterviewQuestions_1.INTERVIEW_TAGS_MAX_COUNT) {
            issues.push({
                field: 'tags',
                severity: 'error',
                message: `Maximum ${adminInterviewQuestions_1.INTERVIEW_TAGS_MAX_COUNT} tags allowed.`,
            });
        }
        else if (tags.some((t) => !t)) {
            issues.push({
                field: 'tags',
                severity: 'error',
                message: 'Tags cannot contain empty values.',
            });
        }
        else {
            const seenTags = new Set();
            for (const tag of tags) {
                const key = tag.toLowerCase();
                if (seenTags.has(key)) {
                    issues.push({
                        field: 'tags',
                        severity: 'error',
                        message: `Duplicate tag "${tag}" is not allowed.`,
                    });
                    break;
                }
                seenTags.add(key);
            }
        }
        // Estimated Answer Time
        const parsedTime = parseEstimatedAnswerTimeValue(rawTime);
        if (parsedTime === 'invalid') {
            issues.push({
                field: 'estimatedAnswerTime',
                severity: 'error',
                message: `Unsupported estimatedAnswerTime "${asTrimmedString(rawTime)}".`,
            });
        }
        // Boolean flags
        const includePrep = parseStrictBoolean(rawIncludePrep);
        if (includePrep === 'invalid') {
            issues.push({
                field: 'includeInInterviewPreparation',
                severity: 'error',
                message: 'includeInInterviewPreparation must be true or false.',
            });
        }
        const isFeatured = parseStrictBoolean(rawFeatured);
        if (isFeatured === 'invalid') {
            issues.push({
                field: 'isFeatured',
                severity: 'error',
                message: 'isFeatured must be true or false.',
            });
        }
        const { status, errors, warnings } = buildRowStatus(issues);
        return {
            rowNumber: record.rowNumber,
            rawData: record.rawData,
            normalizedData: {
                questionText: questionText || '(Missing question)',
                answer,
                difficulty: difficulty ?? null,
                rawDifficulty: asTrimmedString(rawDifficulty) || 'Unknown',
                status: statusValue ?? null,
                rawStatus: asTrimmedString(rawStatus) || 'Unknown',
                tags,
                estimatedAnswerTime: parsedTime === 'invalid' ? null : parsedTime,
                includeInInterviewPreparation: includePrep === 'invalid' || includePrep === null
                    ? true
                    : includePrep,
                isFeatured: isFeatured === 'invalid' || isFeatured === null ? false : isFeatured,
                topicId: hierarchy.topicId,
            },
            status,
            errors,
            warnings,
            issues,
        };
    });
    return finalizeValidationResult(rows, missingColumns);
}
function finalizeValidationResult(rows, missingColumns) {
    let validRows = 0;
    let warningRows = 0;
    let errorRows = 0;
    for (const row of rows) {
        if (row.status === 'error') {
            errorRows += 1;
        }
        else if (row.status === 'warning') {
            warningRows += 1;
        }
        else {
            validRows += 1;
        }
    }
    let globalError;
    if (missingColumns.length > 0) {
        globalError = `Missing required column(s): ${missingColumns.join(', ')}.`;
    }
    else if (rows.length === 0) {
        globalError = 'No data rows found in the uploaded file.';
    }
    return {
        totalRows: rows.length,
        validRows,
        warningRows,
        errorRows,
        missingColumns,
        globalError,
        rows,
    };
}
function validateParsedImportRecords(options) {
    const { contentType, hierarchy, parsed } = options;
    if (!(0, adminLessons_1.isValidLessonHierarchyCombination)(hierarchy)) {
        return {
            totalRows: parsed.rows.length,
            validRows: 0,
            warningRows: 0,
            errorRows: parsed.rows.length,
            missingColumns: [],
            globalError: 'Selected content hierarchy is incomplete or invalid. Please select all six levels from Category to Topic.',
            rows: [],
        };
    }
    switch (contentType) {
        case 'lessons':
            return validateLessonsImport(parsed, hierarchy);
        case 'practice_questions':
            return validatePracticeQuestionsImport(parsed, hierarchy);
        case 'interview_questions':
            return validateInterviewQuestionsImport(parsed, hierarchy);
    }
}
