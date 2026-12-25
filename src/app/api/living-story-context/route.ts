import { NextResponse } from "next/server";
import { Solar } from "lunar-typescript";
import { runUnifiedAnalysis } from "@/lib/engines/multiSystemEngine";
import { sharedAnalysisCache } from "@/lib/engines/analysisCache";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
  validateBirthInput,
} from "@/lib/apiGuard";
import {
  computeBayesianLivingChart,
  extractTenSystemPriorVector,
  fitCosinorRhythm,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import {
  evaluatePsychometricSuite,
  type PsychSuiteAnswers,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import {
  buildPredictiveForecastBundle,
  computeZiWeiDailyTransit,
} from "@/lib/engines/living-chart/predictiveForecastEngine";
import { calculateZiWeiMonthlyHoroscope } from "@/lib/engines/ziweiHoroscopeEngine";
import { taipeiToday } from "@/lib/seasonalGreetings";
import {
  buildProtagonistStoryContext,
  composeRoomOpeningLine,
  getPalaceRoomProgress,
  matchPalaceRoomByName,
  PALACE_STORY_ROOMS,
  STORY_SPIRITS,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";

const SCHEMA_VERSION = "1.0.0";

function sanitizePsychAnswers(raw: unknown): PsychSuiteAnswers {
  const out: PsychSuiteAnswers = { ocean: {}, jung8: {}, decision: {} };
  if (!raw || typeof raw !== "object") return out;
  const obj = raw as Record<string, unknown>;

  if (obj.ocean && typeof obj.ocean === "object") {
    for (const [k, v] of Object.entries(obj.ocean as Record<string, unknown>)) {
      if (v === 1 || v === 2 || v === 3 || v === 4 || v === 5) {
        out.ocean[k] = v;
      }
    }
  }
  if (obj.jung8 && typeof obj.jung8 === "object") {
    for (const [k, v] of Object.entries(obj.jung8 as Record<string, unknown>)) {
      if (v === "A" || v === "B") {
        out.jung8[k] = v;
      }
    }
  }
  if (obj.decision && typeof obj.decision === "object") {
    for (const [k, v] of Object.entries(obj.decision as Record<string, unknown>)) {
      if (v === 1 || v === 2 || v === 3 || v === 4) {
        out.decision[k] = v;
      }
    }
  }
  return out;
}

/**
 * GET /api/living-story-context
 * Self-documenting read-only contract & 12-palace story room catalog for external game engines
 * (Unity, Godot, Unreal, Ren'Py).
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "living-story-context-meta",
    limit: 60,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  return NextResponse.json(
    {
      schemaVersion: SCHEMA_VERSION,
      endpoint: "/api/living-story-context",
      methods: ["GET", "POST"],
      description:
        "Read-only JSON snapshot exporting protagonist natal profile (BaZi, Western Astro, Human Design, ZiWei), 52-question psychometric state, 30-day Star River curve, and 12-palace story rooms for external RPG / game engines.",
      totalPsychQuestions: 52,
      spirits: STORY_SPIRITS,
      rooms: PALACE_STORY_ROOMS.map((r) => ({
        id: r.id,
        palaceLabel: r.palaceLabel,
        plainTitle: r.plainTitle,
        plainSubtitle: r.plainSubtitle,
        spiritId: r.spiritId,
        financePending: Boolean(r.financePending),
        questionCount: r.questionRefs.length,
        questionIds: r.questionRefs.map((q) => q.id),
      })),
      postRequestExample: {
        year: 1991,
        month: 7,
        day: 15,
        hour: 10,
        minute: 30,
        gender: "male",
        psychAnswers: {
          ocean: { o1: 4 },
          jung8: { j9: "A" },
          decision: { d1: 3 },
        },
      },
    },
    {
      headers: {
        ...rl.headers,
        "Cache-Control": "public, max-age=300",
      },
    },
  );
}

/**
 * POST /api/living-story-context
 * Computes a deterministic, JSON-serializable Protagonist Story Context snapshot for external game engines.
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "living-story-context",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const parsed = await parseJsonBody(request, { maxBytes: 32_768 });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const validated = validateBirthInput(parsed.data);
  if (!validated.ok) {
    return apiErrorResponse(400, validated.error, rl.headers);
  }

  const rawBody = parsed.data as Record<string, unknown>;
  const psychAnswers = sanitizePsychAnswers(rawBody.psychAnswers);

  try {
    const { result: analysis, cacheStatus, computeMs } = sharedAnalysisCache.getOrCompute(
      validated.value,
      runUnifiedAnalysis,
    );

    const prior = extractTenSystemPriorVector(analysis);
    const psychEval = evaluatePsychometricSuite(psychAnswers, analysis);
    const living = computeBayesianLivingChart(prior, {
      psychometricSelfScores: psychEval.irt.calibratedVector,
    });
    const cosinor = fitCosinorRhythm([]);
    const forecastBundle = buildPredictiveForecastBundle({
      analysis,
      living,
      cosinor,
      verifications: {},
    });

    const days = forecastBundle.timeline.slice(0, 30);
    const today = days[0];

    const t = taipeiToday();
    const lunar = Solar.fromYmd(t.getFullYear(), t.getMonth() + 1, t.getDate()).getLunar();
    const gender: "male" | "female" =
      analysis.bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）"
        ? "female"
        : "male";
    const ziweiForYear = {
      ...analysis.ziwei,
      targetYearInfo: { ...analysis.ziwei.targetYearInfo, year: lunar.getYear(), yearlyStem: "" },
    };
    const monthlySlot = calculateZiWeiMonthlyHoroscope(ziweiForYear, gender).months[
      Math.abs(lunar.getMonth()) - 1
    ];
    const dayStem = today?.transitDayGanZhi?.slice(0, 1) || "";
    const dailyTransit = monthlySlot
      ? computeZiWeiDailyTransit({
          monthlyPalaceIndex: monthlySlot.palaceIndex,
          lunarDay: lunar.getDay(),
          dayStem,
        })
      : null;

    const monthlyPalace = monthlySlot ? analysis.ziwei.palaces[monthlySlot.palaceIndex] : undefined;
    const dailyPalace = dailyTransit
      ? analysis.ziwei.palaces[dailyTransit.dailyPalaceIndex]
      : undefined;
    const monthlyRoomId = monthlyPalace ? matchPalaceRoomByName(monthlyPalace.name).id : "self";
    const dailyRoomId = dailyPalace ? matchPalaceRoomByName(dailyPalace.name).id : "spouse";

    const palaceMajorStarByRoomId: Record<string, string | undefined> = {};
    for (const p of analysis.ziwei.palaces) {
      const rm = matchPalaceRoomByName(p.name);
      if (!palaceMajorStarByRoomId[rm.id]) {
        palaceMajorStarByRoomId[rm.id] = p.majorStars[0]?.name;
      }
    }

    const protagonist = buildProtagonistStoryContext(analysis, psychEval);

    const rooms = PALACE_STORY_ROOMS.map((room) => {
      const prog = getPalaceRoomProgress(room, psychAnswers);
      const majorStar = palaceMajorStarByRoomId[room.id] ?? null;
      const isTodayRoom = room.id === dailyRoomId;
      const isMonthMain = room.id === monthlyRoomId;
      return {
        id: room.id,
        palaceLabel: room.palaceLabel,
        plainTitle: room.plainTitle,
        plainSubtitle: room.plainSubtitle,
        spirit: STORY_SPIRITS[room.spiritId],
        majorStar,
        isTodayRoom,
        isMonthMain,
        financePending: Boolean(room.financePending),
        openingLine: composeRoomOpeningLine({
          room,
          ctx: protagonist,
          majorStarName: majorStar ?? undefined,
          isTodayRoom,
          isMonthMain,
          answeredCount: prog.answeredCount,
        }),
        answeredCount: prog.answeredCount,
        totalCount: prog.totalCount,
        isComplete: prog.isComplete,
        nextQuestion: prog.nextQuestion,
      };
    });

    return NextResponse.json(
      {
        schemaVersion: SCHEMA_VERSION,
        generatedAt: new Date().toISOString(),
        protagonist,
        livingVector: {
          prior: living.priorVector,
          posterior: living.posteriorVector,
          consensusScore: prior.consensusScore,
          overallConfidencePct: living.overallConfidencePct,
        },
        psychometrics: {
          answeredTotal: psychEval.irt.answeredTotal,
          totalQuestions: psychEval.irt.totalQuestions,
          precisionGainPct: psychEval.irt.precisionGainPct,
          mbtiCode: psychEval.jung8.completedCount >= 4 ? psychEval.jung8.mbtiCode : null,
          dominantFn: psychEval.jung8.dominantFn,
          inferiorGripFn: psychEval.jung8.inferiorGripFn,
          synthesisHeadline: psychEval.synthesisHeadline,
        },
        todayTransit: {
          dateKey: today?.dateKey ?? null,
          dateLabel: today?.dateLabel ?? null,
          weekdayLabel: today?.weekdayLabel ?? null,
          transitDayGanZhi: today?.transitDayGanZhi ?? null,
          mainRiverPct: today?.mainRiverPct ?? 50,
          monthlyRoomId,
          dailyRoomId,
          trackScores: today?.trackScores ?? null,
        },
        starRiver30d: days.map((d) => ({
          dateKey: d.dateKey,
          dateLabel: d.dateLabel,
          weekdayLabel: d.weekdayLabel,
          mainRiverPct: d.mainRiverPct,
          trackScores: d.trackScores,
        })),
        rooms,
        guardrails: {
          financePending: true,
          zeroPenaltyStreak: true,
          honestZeroVerificationNotice: forecastBundle.resetNotice,
        },
      },
      {
        headers: {
          ...rl.headers,
          "Cache-Control": "no-store",
          "X-Genshu-Cache": cacheStatus,
          "X-Genshu-Engine-Ms": String(computeMs),
        },
      },
    );
  } catch {
    return apiErrorResponse(500, "活盤物語狀態計算發生異常，請稍後再試", rl.headers);
  }
}
