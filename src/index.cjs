'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	measureGeometry: { path: "/rest/geo_measure", method: "POST" },
	analyzeGeoJson: { path: "/rest/geo_geojson_analyze", method: "POST" },
	getDistrictBoundary: { path: "/rest/geo_district_boundary", method: "POST" },
};

/** 좌표 거리·면적 측량 */
function measureGeometry(input, options) {
	return request(OPS.measureGeometry, input, options);
}

/** GeoJSON 면적·포함 분석 */
function analyzeGeoJson(input, options) {
	return request(OPS.analyzeGeoJson, input, options);
}

/** 행정구역 경계·면적 분석 */
function getDistrictBoundary(input, options) {
	return request(OPS.getDistrictBoundary, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		measureGeometry: bind(measureGeometry),
		analyzeGeoJson: bind(analyzeGeoJson),
		getDistrictBoundary: bind(getDistrictBoundary),
	};
}

module.exports = measureGeometry;
module.exports.default = measureGeometry;
Object.assign(module.exports, { measureGeometry, analyzeGeoJson, getDistrictBoundary, createClient, ApickError });
