export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface MeasureGeometryInput {
	/** 좌표 목록 (최대 200개). ["127.025,37.504", ...] 또는 [[경도,위도], ...] */
	coordinates: string;
	/** path 길이(기본), polygon 면적·둘레·중심점 (path, polygon) */
	mode?: string;
	/** 거리 단위 (기본 m) (m, km) */
	unit?: string;
	/** 지점 간 거리 행렬 포함 여부 */
	matrix?: boolean;
}
/** 좌표 거리·면적 측량 */
export function measureGeometry(input: MeasureGeometryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AnalyzeGeoJsonInput {
	/** GeoJSON 객체 (Polygon·MultiPolygon·Feature·FeatureCollection, 1MB 이하) */
	geojson: string;
	/** 단순화 허용 오차(m). 0 이면 단순화하지 않습니다. */
	simplify?: number;
	/** 포함 여부를 확인할 점 "경도,위도" */
	point?: string;
	/** 확인점 경도 */
	x?: number;
	/** 확인점 위도 */
	y?: number;
	/** 단순화한 도형 포함 여부 (기본 true) */
	includeGeometry?: boolean;
}
/** GeoJSON 면적·포함 분석 */
export function analyzeGeoJson(input: AnalyzeGeoJsonInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetDistrictBoundaryInput {
	/** 행정구역 이름 또는 코드 (예: 강남구, 11680) */
	query: string;
	/** 행정구역 단계. 생략하면 이름으로 추정합니다. (L1, L2, L3, L4) */
	level?: string;
	/** 단순화 허용 오차(m) */
	simplify?: number;
	/** 단순화한 경계 포함 여부 (기본 true) */
	includeGeometry?: boolean;
}
/** 행정구역 경계·면적 분석 */
export function getDistrictBoundary(input: GetDistrictBoundaryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	measureGeometry(input: MeasureGeometryInput, options?: ApickOptions): Promise<ApickResponse>;
	analyzeGeoJson(input: AnalyzeGeoJsonInput, options?: ApickOptions): Promise<ApickResponse>;
	getDistrictBoundary(input: GetDistrictBoundaryInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof measureGeometry;
export default main;
