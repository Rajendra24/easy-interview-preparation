'use client';

import {useCallback, useEffect, useMemo, useState} from 'react';
import type {
  LearnPathOption,
  LearnSubjectOption,
  LearnUserContext,
  LearningLevelId,
} from '@/types/learn';

export const LEARN_CONTEXT_STORAGE_KEY = 'eip_learn_context_v1';

export interface StoredLearnPreferences {
  enrolledPathIds?: string[];
  activePathId?: string;
  subjectByPath?: Record<string, string>;
  levelBySubject?: Record<string, LearningLevelId>;
}

interface UseSharedLearningContextParams {
  learningPaths: LearnPathOption[];
  subjectCatalog: Record<string, LearnSubjectOption>;
  userContext?: LearnUserContext;
}

export function useSharedLearningContext({
  learningPaths,
  subjectCatalog,
  userContext,
}: UseSharedLearningContextParams) {
  const [enrolledPathIds, setEnrolledPathIds] = useState<string[]>(
    () => userContext?.enrolledPathIds ?? [],
  );
  const [activePathId, setActivePathId] = useState<string>(
    () => userContext?.defaultActivePathId ?? '',
  );
  const [subjectByPath, setSubjectByPath] = useState<Record<string, string>>(
    () => userContext?.defaultSubjectIdByPath ?? {},
  );
  const [levelBySubject, setLevelBySubject] = useState<
    Record<string, LearningLevelId>
  >({});
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  // Hydrate saved non-sensitive learning context preferences from localStorage.
  useEffect(() => {
    if (learningPaths.length === 0) {
      setPrefsLoaded(true);
      return;
    }

    try {
      const raw = window.localStorage.getItem(LEARN_CONTEXT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredLearnPreferences;
        const validPathIds = new Set(learningPaths.map((p) => p.id));

        if (Array.isArray(parsed.enrolledPathIds)) {
          const filtered = parsed.enrolledPathIds.filter((id) =>
            validPathIds.has(id),
          );
          setEnrolledPathIds(filtered);
          if (
            typeof parsed.activePathId === 'string' &&
            filtered.includes(parsed.activePathId)
          ) {
            setActivePathId(parsed.activePathId);
          } else {
            setActivePathId(filtered[0] ?? '');
          }
        }
        if (parsed.subjectByPath && typeof parsed.subjectByPath === 'object') {
          setSubjectByPath(parsed.subjectByPath);
        }
        if (parsed.levelBySubject && typeof parsed.levelBySubject === 'object') {
          setLevelBySubject(parsed.levelBySubject);
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments.
    } finally {
      setPrefsLoaded(true);
    }
  }, [learningPaths]);

  useEffect(() => {
    if (!prefsLoaded || learningPaths.length === 0) return;
    try {
      const payload: StoredLearnPreferences = {
        enrolledPathIds,
        activePathId,
        subjectByPath,
        levelBySubject,
      };
      window.localStorage.setItem(
        LEARN_CONTEXT_STORAGE_KEY,
        JSON.stringify(payload),
      );
    } catch {
      // Ignore storage write errors.
    }
  }, [
    prefsLoaded,
    learningPaths.length,
    enrolledPathIds,
    activePathId,
    subjectByPath,
    levelBySubject,
  ]);

  const enrolledPaths = useMemo(
    () =>
      enrolledPathIds
        .map((id) => learningPaths.find((path) => path.id === id))
        .filter((path): path is LearnPathOption => Boolean(path)),
    [enrolledPathIds, learningPaths],
  );

  const activePath = useMemo(() => {
    if (!activePathId) return enrolledPaths[0] ?? null;
    return (
      enrolledPaths.find((path) => path.id === activePathId) ??
      enrolledPaths[0] ??
      null
    );
  }, [enrolledPaths, activePathId]);

  const mappedSubjects = useMemo<LearnSubjectOption[]>(() => {
    if (!activePath) return [];
    return activePath.subjectIds
      .map((id) => subjectCatalog[id])
      .filter((subject): subject is LearnSubjectOption => Boolean(subject));
  }, [activePath, subjectCatalog]);

  const selectedSubjectAdminId = useMemo(() => {
    if (!activePath || mappedSubjects.length === 0) return '';
    const saved = subjectByPath[activePath.id];
    if (
      saved &&
      mappedSubjects.some((item) => (item.adminSubjectId ?? item.id) === saved)
    ) {
      return saved;
    }
    return mappedSubjects[0].adminSubjectId ?? mappedSubjects[0].id;
  }, [activePath, mappedSubjects, subjectByPath]);

  const selectedSubject = useMemo(() => {
    if (!selectedSubjectAdminId) return null;
    return (
      mappedSubjects.find(
        (item) => (item.adminSubjectId ?? item.id) === selectedSubjectAdminId,
      ) ?? null
    );
  }, [mappedSubjects, selectedSubjectAdminId]);

  const displayCategoryName =
    activePath?.categoryName ??
    userContext?.signupCategoryName ??
    'Working Professional';

  const displaySubcategoryName =
    activePath?.subcategoryName ??
    userContext?.signupSubcategoryName ??
    'Software Development';

  const selectPath = useCallback(
    (nextPathId: string) => {
      const nextPath = learningPaths.find((path) => path.id === nextPathId);
      if (!nextPath) return;

      setActivePathId(nextPathId);

      // Preserve currently selected Subject if it is also mapped to the new Learning Path (reusable Subject Master rule).
      const isCurrentSubjectInNewPath =
        selectedSubjectAdminId &&
        nextPath.subjectIds.includes(selectedSubjectAdminId);

      if (!isCurrentSubjectInNewPath) {
        const savedOrDefaultSubject = subjectByPath[nextPathId];
        const nextSubjectId =
          savedOrDefaultSubject &&
          nextPath.subjectIds.includes(savedOrDefaultSubject)
            ? savedOrDefaultSubject
            : nextPath.subjectIds[0];

        if (nextSubjectId) {
          setSubjectByPath((prev) => ({
            ...prev,
            [nextPathId]: nextSubjectId,
          }));
        }
      }
    },
    [learningPaths, selectedSubjectAdminId, subjectByPath],
  );

  const selectSubject = useCallback(
    (nextSubjectAdminId: string) => {
      if (!activePath) return;
      setSubjectByPath((prev) => ({
        ...prev,
        [activePath.id]: nextSubjectAdminId,
      }));
    },
    [activePath],
  );

  const selectOrEnrollPath = useCallback(
    (pathId: string): {enrolledNow: boolean; path?: LearnPathOption} => {
      const targetPath = learningPaths.find((path) => path.id === pathId);
      if (!targetPath) return {enrolledNow: false};

      const alreadyEnrolled = enrolledPathIds.includes(pathId);
      if (!alreadyEnrolled) {
        setEnrolledPathIds((prev) =>
          prev.includes(pathId) ? prev : [...prev, pathId],
        );
      }

      setActivePathId(pathId);
      const isCurrentSubjectInNewPath =
        selectedSubjectAdminId &&
        targetPath.subjectIds.includes(selectedSubjectAdminId);

      if (!isCurrentSubjectInNewPath && targetPath.subjectIds[0]) {
        setSubjectByPath((prev) => ({
          ...prev,
          [pathId]: prev[pathId] ?? targetPath.subjectIds[0],
        }));
      }

      return {enrolledNow: !alreadyEnrolled, path: targetPath};
    },
    [enrolledPathIds, learningPaths, selectedSubjectAdminId],
  );

  const unenrollPath = useCallback(
    (pathId: string): LearnPathOption | undefined => {
      const remaining = enrolledPathIds.filter((id) => id !== pathId);
      setEnrolledPathIds(remaining);
      if (activePathId === pathId) {
        setActivePathId(remaining[0] ?? '');
      }
      return learningPaths.find((path) => path.id === pathId);
    },
    [activePathId, enrolledPathIds, learningPaths],
  );

  return {
    enrolledPathIds,
    enrolledPaths,
    activePath,
    mappedSubjects,
    selectedSubjectAdminId,
    selectedSubject,
    levelBySubject,
    setLevelBySubject,
    displayCategoryName,
    displaySubcategoryName,
    hasEnrolledPaths: enrolledPaths.length > 0,
    prefsLoaded,
    selectPath,
    selectSubject,
    selectOrEnrollPath,
    unenrollPath,
  };
}
