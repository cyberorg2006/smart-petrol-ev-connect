/**
 * Smart Petrol & EV Connect - Premium Landing Page Scripts
 * Cinematic 3D Vehicle Presentation (Three.js + GSAP ScrollTrigger)
 */

document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initStationFilters();
    initStationDiscovery();
    initScrollAnimations();
    initCinematicVehicleExperience();
});

/* ==========================================================================
   1. NAVIGATION & STATION FILTERS (Existing Functionality Preserved)
   ========================================================================== */

function initNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
            });
        });
    }
}

function initStationFilters() {
    const filterPills = document.querySelectorAll(".filter-pill");
    if (!filterPills.length) return;

    filterPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            filterPills.forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            filterPills.forEach((filterPill) => {
                filterPill.setAttribute("aria-pressed", String(filterPill === pill));
            });
            const mapFilter = document.querySelector(
                `[data-discovery-filter="${pill.getAttribute("data-filter")}"]`
            );
            if (mapFilter) mapFilter.click();
        });
    });
}

function initStationDiscovery() {
    const section = document.getElementById("services");
    const mapElement = document.getElementById("discovery-map");
    const mapTileStatus = document.getElementById("map-tile-status");
    const mapTileStatusMessage = document.getElementById("map-tile-status-message");
    const retryMapTilesButton = document.getElementById("retry-map-tiles");
    const statusElement = document.getElementById("discovery-status");
    const resultsElement = document.getElementById("discovery-results");
    const countElement = document.getElementById("discovery-result-count");
    const stationGrid = document.getElementById("stations-grid");
    const stationFeedStatus = document.getElementById("station-feed-status");
    const sortSelect = document.getElementById("station-sort");
    const discoverySortSelect = document.getElementById("discovery-sort");
    const locateButton = document.getElementById("discovery-locate");
    const locationForm = document.getElementById("discovery-location-form");
    const locationInput = document.getElementById("discovery-location-input");
    const localitySelect = document.getElementById("discovery-locality-select");
    const categoryCounts = document.getElementById("discovery-category-counts");
    const petrolCountElement = document.getElementById("discovery-petrol-count");
    const evCountElement = document.getElementById("discovery-ev-count");
    const areaButton = document.getElementById("discovery-search-area");
    const retryButton = document.getElementById("discovery-retry");
    const stationDataLastUpdated = document.getElementById("station-data-last-updated");
    const stationDataFreshness = document.getElementById("station-data-freshness");
    const refreshStationsButton = document.getElementById("station-data-refresh");
    const refreshStationsSpinner = document.getElementById("station-data-refresh-spinner");
    const refreshStationsLabel = document.getElementById("station-data-refresh-label");
    const routeForm = document.getElementById("route-planner-form");
    const routeStartInput = document.getElementById("route-start-input");
    const routeDestinationInput = document.getElementById("route-destination-input");
    const routeSubmitButton = document.getElementById("route-plan-submit");
    const routeStatusElement = document.getElementById("route-planner-status");
    const routeFilterButtons = Array.from(document.querySelectorAll("[data-route-filter]"));
    const routeResultsElement = document.getElementById("route-station-results");
    const routeCountElement = document.getElementById("route-result-count");
    const filterButtons = document.querySelectorAll("[data-discovery-filter]");
    const stationPills = document.querySelectorAll(".filter-pill");
    const detailsPanel = document.getElementById("discovery-station-details");
    const detailsName = document.getElementById("discovery-details-name");
    const detailsCategory = document.getElementById("discovery-details-category");
    const detailsAddress = document.getElementById("discovery-details-address");
    const detailsDistance = document.getElementById("discovery-details-distance");
    const detailsDirections = document.getElementById("discovery-details-directions");
    const detailsClose = document.getElementById("discovery-details-close");
    const detailsCrowd = document.getElementById("discovery-details-crowd");
    const detailsCrowdRow = document.getElementById("discovery-details-crowd-row");
    const detailsCrowdDetail = document.getElementById("discovery-details-crowd-detail");
    const gmapsModalBackdrop = document.getElementById("google-maps-modal-backdrop");
    const gmapsModal = document.getElementById("google-maps-modal");
    const gmapsModalTitle = document.getElementById("gmaps-modal-title");
    const gmapsModalAddress = document.getElementById("gmaps-modal-address");
    const gmapsModalCategory = document.getElementById("gmaps-modal-category");
    const gmapsModalCrowdBadge = document.getElementById("gmaps-modal-crowd-badge");
    const gmapsModalCrowdSummary = document.getElementById("gmaps-modal-crowd-summary");
    const gmapsModalDistance = document.getElementById("gmaps-modal-distance");
    const gmapsIframe = document.getElementById("gmaps-iframe");
    const gmapsIframeLoader = document.getElementById("gmaps-iframe-loader");
    const gmapsOpenAppBtn = document.getElementById("gmaps-open-app-btn");
    const gmapsModalClose = document.getElementById("gmaps-modal-close");
    const gmapsModalDoneBtn = document.getElementById("gmaps-modal-done-btn");
    const gmapsModeButtons = Array.from(document.querySelectorAll(".gmaps-mode-btn"));
    let currentNavStation = null;
    let currentNavTravelMode = "d";
    const reportIssueButton = document.getElementById("discovery-report-toggle");
    const reportModal = document.getElementById("station-report-modal");
    const reportCloseButton = document.getElementById("station-report-close");
    const stationReportForm = document.getElementById("station-report-form");
    const reportIssueType = document.getElementById("station-report-issue");
    const reportDescription = document.getElementById("station-report-description");
    const reportStationName = document.getElementById("station-report-name");
    const reportStationOsmId = document.getElementById("station-report-osm-id");
    const reportOsmLink = document.getElementById("station-report-osm-link");
    const reportStatus = document.getElementById("station-report-status");
    const reportCancelButton = document.getElementById("station-report-cancel");
    const crowdReportButton = document.getElementById("discovery-crowd-report-toggle");
    const crowdReportModal = document.getElementById("crowd-report-modal");
    const crowdReportCloseButton = document.getElementById("crowd-report-close");
    const crowdReportCancelButton = document.getElementById("crowd-report-cancel");
    const crowdReportForm = document.getElementById("crowd-report-form");
    const crowdReportStationName = document.getElementById("crowd-report-station-name");
    const crowdReportLevel = document.getElementById("crowd-report-level");
    const crowdReportWaitMinutes = document.getElementById("crowd-report-wait-minutes");
    const crowdReportSubmitButton = document.getElementById("crowd-report-submit");
    const crowdReportStatus = document.getElementById("crowd-report-status");
    const comparePanel = document.getElementById("station-compare-panel");
    const compareCount = document.getElementById("station-compare-count");
    const compareFeedback = document.getElementById("station-compare-feedback");
    const compareGrid = document.getElementById("station-compare-grid");
    const detailsFavoriteButton = document.getElementById("discovery-details-favorite");
    const favoritesCount = document.getElementById("station-favorites-count");
    const favoritesStatus = document.getElementById("station-favorites-status");
    const favoritesList = document.getElementById("station-favorites-list");
    const recentlyViewedCount = document.getElementById("recently-viewed-count");
    const recentlyViewedStatus = document.getElementById("recently-viewed-status");
    const recentlyViewedList = document.getElementById("recently-viewed-list");
    const clearRecentlyViewedButton = document.getElementById("recently-viewed-clear");
    const recommendationList = document.getElementById("station-recommendations-list");
    const recommendationFilters = Array.from(document.querySelectorAll("[data-recommendation-filter]"));
    const analyticsRefreshButton = document.getElementById("station-analytics-refresh");
    const analyticsStatus = document.getElementById("station-analytics-status");
    const analyticsPetrolTotal = document.getElementById("station-analytics-petrol-total");
    const analyticsEvTotal = document.getElementById("station-analytics-ev-total");
    const analyticsMapTotal = document.getElementById("station-analytics-map-total");
    const analyticsFavoritesTotal = document.getElementById("station-analytics-favorites-total");
    const analyticsRecentTotal = document.getElementById("station-analytics-recent-total");
    const analyticsDonut = document.getElementById("station-analytics-donut");
    const analyticsDonutTotal = document.getElementById("station-analytics-donut-total");
    const analyticsDonutPetrol = document.getElementById("station-analytics-donut-petrol");
    const analyticsDonutEv = document.getElementById("station-analytics-donut-ev");
    const analyticsAreaLabel = document.getElementById("station-analytics-area-label");
    const analyticsAreaPetrol = document.getElementById("station-analytics-area-petrol");
    const analyticsAreaEv = document.getElementById("station-analytics-area-ev");
    const analyticsAreaPetrolBar = document.getElementById("station-analytics-area-petrol-bar");
    const analyticsAreaEvBar = document.getElementById("station-analytics-area-ev-bar");

    if (!section || !mapElement || !mapTileStatus || !mapTileStatusMessage || !retryMapTilesButton
        || !statusElement || !resultsElement || !stationGrid || !stationFeedStatus) return;

    let scrollTriggerRefreshScheduled = false;
    const scheduleScrollTriggerRefresh = () => {
        if (scrollTriggerRefreshScheduled
            || typeof ScrollTrigger === "undefined"
            || typeof ScrollTrigger.refresh !== "function") {
            return;
        }

        scrollTriggerRefreshScheduled = true;
        window.setTimeout(() => {
            window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                    const root = document.documentElement;
                    const previousScrollBehavior = root.style.scrollBehavior;
                    root.style.scrollBehavior = "auto";
                    try {
                        ScrollTrigger.refresh();
                    } finally {
                        root.style.scrollBehavior = previousScrollBehavior;
                        scrollTriggerRefreshScheduled = false;
                    }
                });
            });
        }, 100);
    };

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                section.classList.add("is-visible");
                observer.disconnect();
            }
        }, { threshold: 0.12 });
        observer.observe(section);
    } else {
        section.classList.add("is-visible");
    }

    if (typeof L === "undefined") {
        const message = "The map could not be loaded. Check your connection and reload the page.";
        statusElement.textContent = message;
        statusElement.classList.add("is-error");
        stationFeedStatus.textContent = message;
        stationFeedStatus.classList.add("is-error");
        locateButton.disabled = true;
        areaButton.disabled = true;
        locationInput.disabled = true;
        localitySelect.disabled = true;
        locationForm.querySelector("button[type='submit']").disabled = true;
        routeStartInput.disabled = true;
        routeDestinationInput.disabled = true;
        routeSubmitButton.disabled = true;
        routeFilterButtons.forEach((button) => {
            button.disabled = true;
        });
        filterButtons.forEach((button) => {
            button.disabled = true;
        });
        stationPills.forEach((button) => {
            button.disabled = true;
        });
        if (sortSelect) sortSelect.disabled = true;
        return;
    }

    const searchRadiusMeters = 10000;
    const bengaluruCenter = [12.9767936, 77.590082];
    const map = L.map(mapElement, {
        scrollWheelZoom: true,
        zoomControl: true,
        fadeAnimation: true,
        markerZoomAnimation: true
    }).setView(bengaluruCenter, 11);
    let openStationPopup = null;
    map.on("popupopen", (event) => {
        openStationPopup = event.popup;
    });
    map.on("popupclose", (event) => {
        if (openStationPopup === event.popup) openStationPopup = null;
    });
    const osmTileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
    }).addTo(map);
    const maxManualTileRetries = 3;
    let loadedTilesInBatch = 0;
    let failedTilesInBatch = 0;
    let manualTileRetries = 0;
    let manualTileRetryInProgress = false;

    const setMapTileStatus = (message, state, canRetry) => {
        mapTileStatusMessage.textContent = message;
        mapTileStatus.dataset.state = state;
        mapTileStatus.hidden = !message;
        retryMapTilesButton.disabled = !canRetry
            || manualTileRetryInProgress
            || manualTileRetries >= maxManualTileRetries;
    };

    osmTileLayer.on("loading", () => {
        loadedTilesInBatch = 0;
        failedTilesInBatch = 0;
        if (!mapTileStatus.hidden) {
            setMapTileStatus(
                manualTileRetryInProgress ? "Retrying map tiles..." : "Loading map tiles...",
                "loading",
                false
            );
        }
    });
    osmTileLayer.on("tileload", () => {
        loadedTilesInBatch += 1;
    });
    osmTileLayer.on("tileerror", () => {
        failedTilesInBatch += 1;
        setMapTileStatus("Some map tiles failed to load; checking the remaining tiles...", "loading", false);
    });
    osmTileLayer.on("load", () => {
        manualTileRetryInProgress = false;
        if (failedTilesInBatch === 0) {
            manualTileRetries = 0;
            mapTileStatus.hidden = true;
            mapTileStatusMessage.textContent = "";
            retryMapTilesButton.disabled = false;
            return;
        }

        const retryAvailable = manualTileRetries < maxManualTileRetries;
        const message = loadedTilesInBatch === 0
            ? "Map tiles could not be loaded; the map may be blank. Station markers and controls remain available."
            : "Some map tiles could not be loaded; the map may be incomplete.";
        setMapTileStatus(
            retryAvailable ? `${message} Retry map tiles if needed.` : `${message} Retry limit reached; try again later.`,
            "error",
            retryAvailable
        );
    });
    retryMapTilesButton.addEventListener("click", () => {
        if (manualTileRetryInProgress || manualTileRetries >= maxManualTileRetries) return;
        manualTileRetries += 1;
        manualTileRetryInProgress = true;
        setMapTileStatus("Retrying map tiles...", "loading", false);
        osmTileLayer.redraw();
    });

    const refreshMapSize = () => {
        if (!mapElement.isConnected) return;
        map.invalidateSize({ pan: false, animate: false });
        if (openStationPopup && map.hasLayer(openStationPopup)) openStationPopup.update();
    };

    window.requestAnimationFrame(refreshMapSize);
    window.setTimeout(refreshMapSize, 250);
    window.setTimeout(refreshMapSize, 1000);
    window.addEventListener("resize", refreshMapSize, { passive: true });

    if ("ResizeObserver" in window) {
        const mapResizeObserver = new ResizeObserver(() => refreshMapSize());
        mapResizeObserver.observe(mapElement);
    }

    if ("IntersectionObserver" in window) {
        const mapVisibilityObserver = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) refreshMapSize();
        }, { threshold: 0.05 });
        mapVisibilityObserver.observe(mapElement);
    }

    if (L.DomEvent && detailsPanel) {
        L.DomEvent.disableClickPropagation(detailsPanel);
        L.DomEvent.disableScrollPropagation(detailsPanel);
    }

    const markerClusteringAvailable = typeof L.markerClusterGroup === "function";
    if (!markerClusteringAvailable) {
        console.error("Leaflet.markercluster could not be loaded; map markers will not be clustered.");
    }
    const createStationClusterGroup = () => {
        if (!markerClusteringAvailable) return L.layerGroup().addTo(map);
        return L.markerClusterGroup({
            maxClusterRadius: 52,
            showCoverageOnHover: false,
            spiderfyOnMaxZoom: true,
            zoomToBoundsOnClick: true,
            iconCreateFunction: (cluster) => {
                const counts = cluster.getAllChildMarkers().reduce((totals, marker) => {
                    if (marker.stationCategory === "petrol") totals.petrol += 1;
                    if (marker.stationCategory === "ev") totals.ev += 1;
                    return totals;
                }, { petrol: 0, ev: 0 });
                const category = counts.petrol && counts.ev
                    ? "mixed"
                    : counts.petrol ? "petrol" : "ev";
                const hasSelectedStation = cluster.getAllChildMarkers()
                    .some((marker) => marker.station === selectedStation);
                return L.divIcon({
                    className: "station-cluster-icon",
                    html: `<span class="station-cluster-badge ${category}${hasSelectedStation ? " is-selected" : ""}" aria-hidden="true"><span>${cluster.getChildCount()}</span></span>`,
                    iconSize: [44, 44]
                });
            }
        }).addTo(map);
    };

    const markerLayer = createStationClusterGroup();
    const searchLocationLayer = L.layerGroup().addTo(map);
    const routePathLayer = L.layerGroup().addTo(map);
    const routeStationLayer = createStationClusterGroup();
    const favoriteStationLayer = createStationClusterGroup();
    const recentlyViewedStationLayer = createStationClusterGroup();
    const mapFilters = Array.from(filterButtons);
    let activeFilter = "all";
    let activeRecommendationFilter = "all";
    let activeRouteFilter = "all";
    let stations = [];
    const stationCategoryResults = { petrol: null, ev: null };
    let recommendationOrigin = null;
    let recommendationLocationLabel = "";
    let analyticsSearchContext = null;
    let routeStations = [];
    let hasStationResponse = false;
    let activeSearchId = 0;
    let activeRouteSearchId = 0;
    let geocodeController = null;
    let overpassController = null;
    let routeController = null;
    let selectedStation = null;
    let crowdReportStation = null;
    let crowdReportIsSubmitting = false;
    let crowdReportWasSubmitted = false;
    const communityCrowdSummaries = new Map();
    const crowdStationsById = new Map();
    let recentCommunityCrowdReports = [];
    let communityCrowdLoadState = "loading";
    let isCommunityCrowdRefreshInProgress = false;
    let communityCrowdRefreshQueued = false;
    let lastSuccessfulCommunityCrowdRefreshAt = 0;
    let lastCommunityCrowdRefreshAttemptAt = 0;
    const communityCrowdRefreshThrottleMs = 55 * 1000;
    const communityCrowdRefreshFailureCooldownMs = 5 * 1000;
    let lastStationSearch = null;
    let isStationRefreshInProgress = false;
    let lastStationDataFetchedAt = null;
    let bengaluruBoundary = null;
    let lastNominatimRequestAt = 0;
    const nominatimQueue = [];
    const nominatimInflightRequests = new Map();
    const nominatimResponseCache = new Map();
    const nominatimEndpoint = "https://nominatim.openstreetmap.org/search";
    const nominatimMinimumIntervalMs = 1100;
    const nominatimTimeoutMs = 15000;
    const nominatimMaxRetryAfterMs = 60 * 1000;
    const nominatimCacheTtlMs = 5 * 60 * 1000;
    const nominatimCacheMaxEntries = 100;
    let isNominatimQueueRunning = false;
    let boundaryRequestId = 0;
    let boundaryController = null;
    let lastRoutingRequestAt = 0;
    let lastRouteStationRequestAt = 0;
    let isRouteSearching = false;
    let hasRouteStationResponse = false;
    const comparedStations = [];
    const favoriteStorageKey = "smart-petrol-ev-connect:favourites:v1";
    const stationReportStorageKey = "smart-petrol-ev-connect:station-reports:v1";
    let favoriteStations = [];
    let favoritesLoaded = false;
    let favoriteLoadFailed = false;
    let favoriteSaveFailed = false;
    let favoriteStatusMessage = "";
    const recentlyViewedStorageKey = "smart-petrol-ev-connect:recently-viewed:v1";
    let recentlyViewedStations = [];
    let recentlyViewedLoaded = false;
    let recentlyViewedLoadFailed = false;
    let recentlyViewedSaveFailed = false;
    let recentlyViewedStatusMessage = "";

    /* ── Overpass API resilience layer ─────────────────────────────────────
       - One request at a time, at least 1.1 s apart (Overpass usage policy).
       - Primary endpoint, then exactly one retry on the backup endpoint, and
         only for transient failures (timeout, network, 429/502/503/504).
       - Successful responses are cached for 5 minutes (failures are not).
       - Identical in-flight queries share one request instead of duplicating it.
       - Shared work is cancelled only after its last consumer leaves.        */
    const overpassEndpoints = [
        "https://overpass-api.de/api/interpreter",
        "https://overpass.openstreetmap.fr/api/interpreter"
    ];
    const overpassRequestTimeoutMs = 28000;
    const overpassRetryDelayMs = 1500;
    const overpassMaxRetryAfterMs = 60 * 1000;
    const overpassCacheTTL = 5 * 60 * 1000;
    const overpassCacheMaxEntries = 100;
    const overpassTransientCodes = ["timeout", "network", "transient", "invalid"];
    const overpassCache = new Map();
    const overpassInFlight = new Map();
    let lastOverpassRequestAt = 0;
    let overpassRequestQueue = Promise.resolve();

    const isAbortError = (error) => Boolean(error && error.name === "AbortError");

    const createOverpassAbortError = () => {
        const error = new Error("The OpenStreetMap station request was cancelled.");
        error.name = "AbortError";
        return error;
    };

    const sleep = (ms, request) => new Promise((resolve, reject) => {
        if (request.cancelled || request.consumers.size === 0) {
            reject(createOverpassAbortError());
            return;
        }
        let timeoutId;
        const finish = () => {
            request.cancelDelay = null;
            resolve();
        };
        request.cancelDelay = () => {
            window.clearTimeout(timeoutId);
            request.cancelDelay = null;
            reject(createOverpassAbortError());
        };
        timeoutId = window.setTimeout(finish, ms);
    });

    const makeOverpassError = (code, message, details) => {
        const error = new Error(message);
        error.code = code;
        if (details) Object.assign(error, details);
        return error;
    };

    const pruneOverpassCache = () => {
        const now = Date.now();
        overpassCache.forEach((entry, key) => {
            if (now - entry.timestamp > overpassCacheTTL) overpassCache.delete(key);
        });
    };

    const cacheOverpassResponse = (key, data, timestamp) => {
        pruneOverpassCache();
        overpassCache.delete(key);
        overpassCache.set(key, { data, timestamp });
        while (overpassCache.size > overpassCacheMaxEntries) {
            overpassCache.delete(overpassCache.keys().next().value);
        }
    };

    const parseOverpassRetryAfter = (response) => {
        const retryAfter = response.headers && response.headers.get("Retry-After");
        if (!retryAfter) return null;
        const seconds = Number(retryAfter);
        if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
        const retryAt = Date.parse(retryAfter);
        return Number.isFinite(retryAt) ? Math.max(0, retryAt - Date.now()) : null;
    };

    const requestOverpassEndpoint = async (endpoint, query, request) => {
        const controller = new AbortController();
        request.controller = controller;
        let timedOut = false;
        const timeoutId = window.setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, overpassRequestTimeoutMs);
        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
                body: new URLSearchParams({ data: query }).toString(),
                signal: controller.signal
            });
            if (!response.ok) {
                const isTransient = [429, 502, 503, 504].includes(response.status);
                throw makeOverpassError(
                    isTransient ? "transient" : "http",
                    isTransient
                        ? `OpenStreetMap is temporarily busy (HTTP ${response.status}).`
                        : `OpenStreetMap station search returned HTTP ${response.status}.`,
                    {
                        endpoint,
                        status: response.status,
                        retryAfterMs: response.status === 429
                            ? parseOverpassRetryAfter(response)
                            : null
                    }
                );
            }
            const data = await response.json();
            if (!data || !Array.isArray(data.elements)) {
                throw makeOverpassError("invalid", "OpenStreetMap returned an unexpected station response.", { endpoint });
            }
            if (request.cancelled || request.consumers.size === 0) {
                throw createOverpassAbortError();
            }
            return data;
        } catch (error) {
            if (request.cancelled || request.consumers.size === 0) {
                throw createOverpassAbortError();
            }
            if (timedOut) {
                throw makeOverpassError(
                    "timeout",
                    "The OpenStreetMap server took too long to respond.",
                    { endpoint, cause: error && error.message }
                );
            }
            if (isAbortError(error)) throw error;
            if (error && typeof error.code === "string") {
                throw error;
            }
            if (error instanceof SyntaxError) {
                throw makeOverpassError(
                    "invalid",
                    "OpenStreetMap returned an unexpected station response.",
                    { endpoint, cause: error.message }
                );
            }
            throw makeOverpassError(
                "network",
                "Could not reach the OpenStreetMap server.",
                {
                    endpoint,
                    cause: error && error.message ? error.message : String(error)
                }
            );
        } finally {
            window.clearTimeout(timeoutId);
            if (request.controller === controller) request.controller = null;
        }
    };

    // Returns Overpass response data with its cache provenance and fetch time.
    const scheduleOverpassRequest = (endpoint, request) => {
        const queuedRequest = overpassRequestQueue.then(async () => {
            if (request.cancelled || request.consumers.size === 0) {
                throw createOverpassAbortError();
            }
            const elapsed = Date.now() - lastOverpassRequestAt;
            if (elapsed < 1100) await sleep(1100 - elapsed, request);
            if (request.cancelled || request.consumers.size === 0) {
                throw createOverpassAbortError();
            }
            lastOverpassRequestAt = Date.now();
            return requestOverpassEndpoint(endpoint, request.key, request);
        });
        overpassRequestQueue = queuedRequest.then(() => undefined, () => undefined);
        return queuedRequest;
    };

    const settleOverpassRequest = (request, error, result) => {
        if (request.settled) return;
        request.settled = true;
        if (overpassInFlight.get(request.key) === request) {
            overpassInFlight.delete(request.key);
        }
        if (error) {
            request.reject(error);
        } else {
            request.resolve(result);
        }
    };

    const runOverpassRequest = async (request) => {
        let lastError = null;
        let retryDelayMs = overpassRetryDelayMs;
        try {
            for (let attempt = 0; attempt < overpassEndpoints.length; attempt += 1) {
                if (request.cancelled || request.consumers.size === 0) {
                    throw createOverpassAbortError();
                }
                if (attempt > 0) {
                    request.consumers.forEach((consumer) => {
                        if (consumer.onRetry) consumer.onRetry(attempt);
                    });
                    await sleep(retryDelayMs, request);
                }
                try {
                    const data = await scheduleOverpassRequest(overpassEndpoints[attempt], request);
                    if (request.cancelled || request.consumers.size === 0) {
                        throw createOverpassAbortError();
                    }
                    const fetchedAt = Date.now();
                    cacheOverpassResponse(request.key, data, fetchedAt);
                    settleOverpassRequest(request, null, {
                        data,
                        source: "network",
                        fetchedAt
                    });
                    return;
                } catch (error) {
                    if (request.cancelled || request.consumers.size === 0 || isAbortError(error)) {
                        throw createOverpassAbortError();
                    }
                    lastError = error;
                    const retryAfterTooLong = error.status === 429
                        && Number.isFinite(error.retryAfterMs)
                        && error.retryAfterMs > overpassMaxRetryAfterMs;
                    const hasFallback = attempt + 1 < overpassEndpoints.length
                        && overpassTransientCodes.includes(error.code)
                        && !retryAfterTooLong;
                    console.warn(
                        `Overpass endpoint ${error.endpoint || overpassEndpoints[attempt]} failed${error.status ? ` with HTTP ${error.status}` : ""} (${error.code || "unknown"}): ${error.message}${hasFallback ? "; trying the backup endpoint." : "."}`,
                        error
                    );
                    if (!hasFallback) break;
                    retryDelayMs = error.status === 429
                        ? Math.max(overpassRetryDelayMs, error.retryAfterMs || 0)
                        : overpassRetryDelayMs;
                }
            }
            settleOverpassRequest(request, lastError || createOverpassAbortError());
        } catch (error) {
            settleOverpassRequest(request, error);
        }
    };

    const subscribeToOverpassRequest = (request, onRetry, signal) => new Promise((resolve, reject) => {
        const consumer = { onRetry };
        request.consumers.add(consumer);
        let active = true;
        const releaseConsumer = () => {
            if (!active) return false;
            active = false;
            if (signal) signal.removeEventListener("abort", onAbort);
            request.consumers.delete(consumer);
            if (request.consumers.size === 0 && !request.settled) {
                request.cancelled = true;
                if (overpassInFlight.get(request.key) === request) {
                    overpassInFlight.delete(request.key);
                }
                if (request.controller) request.controller.abort();
                if (request.cancelDelay) request.cancelDelay();
            }
            return true;
        };
        const onAbort = () => {
            if (releaseConsumer()) reject(createOverpassAbortError());
        };
        if (signal) {
            signal.addEventListener("abort", onAbort, { once: true });
            if (signal.aborted) onAbort();
        }
        request.promise.then((result) => {
            if (releaseConsumer()) resolve(result);
        }, (error) => {
            if (releaseConsumer()) reject(error);
        });
    });

    const fetchOverpassData = (query, onRetry, options = {}, signal) => {
        if (signal && signal.aborted) return Promise.reject(createOverpassAbortError());
        const key = query.trim();
        pruneOverpassCache();
        const cached = overpassCache.get(key);
        if (!options.forceRefresh && cached && Date.now() - cached.timestamp < overpassCacheTTL) {
            overpassCache.delete(key);
            overpassCache.set(key, cached);
            return Promise.resolve({
                data: cached.data,
                source: "cache",
                fetchedAt: cached.timestamp
            });
        }
        let request = overpassInFlight.get(key);
        let isNewRequest = false;
        if (!request) {
            request = {
                key,
                consumers: new Set(),
                cancelled: false,
                settled: false,
                controller: null,
                cancelDelay: null,
                resolve: null,
                reject: null,
                promise: null
            };
            request.promise = new Promise((resolve, reject) => {
                request.resolve = resolve;
                request.reject = reject;
            });
            overpassInFlight.set(key, request);
            isNewRequest = true;
        }
        const consumerPromise = subscribeToOverpassRequest(request, onRetry, signal);
        if (isNewRequest) void runOverpassRequest(request);
        return consumerPromise;
    };

    const buildStationQuery = (amenity, coordinates, localityArea) => (
        localityArea
            ? `[out:json][timeout:25];nwr(${localityArea.bounds.south},${localityArea.bounds.west},${localityArea.bounds.north},${localityArea.bounds.east})["amenity"="${amenity}"];out center tags;`
            : `[out:json][timeout:25];nwr(around:${searchRadiusMeters},${coordinates.latitude},${coordinates.longitude})["amenity"="${amenity}"];out center tags;`
    );

    const setRouteStatus = (message, state) => {
        routeStatusElement.textContent = message;
        routeStatusElement.classList.toggle("is-loading", state === "loading");
        routeStatusElement.classList.toggle("is-error", state === "error");
    };

    const setStatus = (message, state) => {
        statusElement.textContent = message;
        statusElement.classList.toggle("is-loading", state === "loading");
        statusElement.classList.toggle("is-error", state === "error");
    };

    const setFeedStatus = (message, state) => {
        stationFeedStatus.textContent = message;
        stationFeedStatus.classList.toggle("is-loading", state === "loading");
        stationFeedStatus.classList.toggle("is-error", state === "error");
    };

    const setStationDataFreshness = (message, state) => {
        stationDataFreshness.textContent = message;
        stationDataFreshness.classList.toggle("is-loading", state === "loading");
        stationDataFreshness.classList.toggle("is-error", state === "error");
        stationDataFreshness.classList.toggle("is-success", state === "success");
    };

    const setRefreshStationsLoading = (isLoading) => {
        isStationRefreshInProgress = isLoading;
        refreshStationsButton.disabled = isLoading || !lastStationSearch;
        refreshStationsButton.setAttribute("aria-busy", String(isLoading));
        refreshStationsSpinner.hidden = !isLoading;
        refreshStationsLabel.textContent = isLoading ? "Refreshing..." : "Refresh stations";
    };

    const formatStationDataTime = (timestamp) => new Date(timestamp).toLocaleString();

    const updateStationDataTransparency = (successfulResults, failedSearches = []) => {
        const petrolResult = stationCategoryResults.petrol;
        const evResult = stationCategoryResults.ev;
        const successfulTimestamps = [petrolResult, evResult]
            .filter((result) => result && Number.isFinite(result.fetchedAt))
            .map((result) => result.fetchedAt);
        lastStationDataFetchedAt = successfulTimestamps.length ? Math.max(...successfulTimestamps) : null;

        const formatCategoryUpdate = (result) => (
            result && Number.isFinite(result.fetchedAt)
                ? formatStationDataTime(result.fetchedAt)
                : "Not fetched successfully"
        );
        stationDataLastUpdated.textContent = `Last successful update — Petrol: ${formatCategoryUpdate(petrolResult)}; EV: ${formatCategoryUpdate(evResult)}`;

        if (failedSearches.length) {
            const failedLabels = failedSearches.map((failure) => failure.label);
            const retainedMessages = failedSearches
                .filter((failure) => stationCategoryResults[failure.category])
                .map((failure) => {
                    const result = stationCategoryResults[failure.category];
                    return `Previously successful ${failure.label} results from ${result.locationLabel || "an earlier search"} remain visible and were not updated.`;
                });
            const unavailableLabels = failedSearches
                .filter((failure) => !stationCategoryResults[failure.category])
                .map((failure) => failure.label);
            const unavailableMessage = unavailableLabels.length
                ? `No previous ${unavailableLabels.join(" or ")} results are available.`
                : "";
            setStationDataFreshness(
                `${failedLabels.join(" and ")} update failed. ${retainedMessages.join(" ")} ${unavailableMessage}`.trim(),
                "error"
            );
            return;
        }

        const sources = new Set(successfulResults.map((result) => result.source));
        if (sources.size === 1 && sources.has("cache")) {
            setStationDataFreshness("Loaded from the 5-minute in-memory cache.", "success");
        } else if (sources.size === 1 && sources.has("network")) {
            setStationDataFreshness("Freshly fetched from OpenStreetMap via Overpass.", "success");
        } else {
            setStationDataFreshness("Mixed source: some results were fetched from Overpass and others came from the 5-minute cache.", "success");
        }
    };

    const setStationDataFetchFailure = (isRefresh) => {
        const message = lastStationDataFetchedAt !== null
            ? isRefresh
                ? "Refresh failed. Previously loaded station results remain visible; the update times above are unchanged."
                : "Station search failed. Previously loaded results and their update times are unchanged."
            : isRefresh
                ? "Refresh failed. No station data has been successfully fetched in this session."
                : "Station data has not been successfully fetched in this session.";
        setStationDataFreshness(message, "error");
    };

    const getOverpassErrorMessage = (error) => {
        if (error && error.code === "timeout") {
            return "The OpenStreetMap search timed out. Please try again.";
        }
        if (error && error.code === "transient") {
            return "OpenStreetMap is temporarily busy. Please try again shortly.";
        }
        if (error && error.code === "http") {
            return `${error.message} Please try again later.`;
        }
        if (error && error.code === "invalid") {
            return "OpenStreetMap returned an unexpected station response. Please try again.";
        }
        return "Could not load station data from OpenStreetMap. Check your connection and try again.";
    };

    const setAreaSearchEnabled = () => {
        const center = map.getCenter();
        areaButton.disabled = map.getZoom() < 8
            || !bengaluruBoundary
            || !isWithinBengaluru({ latitude: center.lat, longitude: center.lng });
    };
    map.on("zoomend", setAreaSearchEnabled);
    map.on("moveend", setAreaSearchEnabled);

    const closeDetailsPanel = () => {
        if (!detailsPanel || detailsPanel.hidden) return;
        const prefersReducedMotion = typeof window.matchMedia === "function"
            && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        closeStationReportForm();
        if (selectedStation && selectedStation.marker) {
            selectedStation.marker.closePopup();
        }
        selectedStation = null;
        clearDetailsFavoriteButton();

        if (!prefersReducedMotion && typeof gsap !== "undefined") {
            gsap.to(detailsPanel, {
                autoAlpha: 0,
                y: 16,
                scale: 0.96,
                duration: 0.22,
                ease: "power2.in",
                onComplete: () => {
                    detailsPanel.hidden = true;
                    gsap.set(detailsPanel, { clearProps: "transform,opacity,visibility" });
                }
            });
        } else {
            detailsPanel.hidden = true;
        }
    };

    const beginSearch = () => {
        activeSearchId += 1;
        if (isStationRefreshInProgress) setRefreshStationsLoading(false);
        if (geocodeController) geocodeController.abort();
        if (overpassController) overpassController.abort();
        searchLocationLayer.clearLayers();
        closeDetailsPanel();
        if (retryButton) retryButton.hidden = true;
        return activeSearchId;
    };

    const isValidCoordinates = (coordinates) => (
        coordinates
        && Number.isFinite(coordinates.latitude)
        && Number.isFinite(coordinates.longitude)
        && coordinates.latitude >= -90
        && coordinates.latitude <= 90
        && coordinates.longitude >= -180
        && coordinates.longitude <= 180
    );

    const isPointInRing = (point, ring) => {
        let inside = false;
        for (let index = 0, previousIndex = ring.length - 1; index < ring.length; previousIndex = index, index += 1) {
            const [firstLongitude, firstLatitude] = ring[index];
            const [secondLongitude, secondLatitude] = ring[previousIndex];
            const cross = (point.longitude - firstLongitude) * (secondLatitude - firstLatitude)
                - (point.latitude - firstLatitude) * (secondLongitude - firstLongitude);
            if (Math.abs(cross) < 1e-10
                && point.longitude >= Math.min(firstLongitude, secondLongitude)
                && point.longitude <= Math.max(firstLongitude, secondLongitude)
                && point.latitude >= Math.min(firstLatitude, secondLatitude)
                && point.latitude <= Math.max(firstLatitude, secondLatitude)) {
                return true;
            }
            if ((firstLatitude > point.latitude) !== (secondLatitude > point.latitude)
                && point.longitude < (secondLongitude - firstLongitude)
                * (point.latitude - firstLatitude) / (secondLatitude - firstLatitude) + firstLongitude) {
                inside = !inside;
            }
        }
        return inside;
    };

    const isPointInPolygon = (point, rings) => (
        Array.isArray(rings)
        && rings.length > 0
        && isPointInRing(point, rings[0])
        && !rings.slice(1).some((ring) => isPointInRing(point, ring))
    );

    const isWithinBengaluru = (coordinates) => {
        if (!bengaluruBoundary || !isValidCoordinates(coordinates)) return false;
        const geometry = bengaluruBoundary.geojson;
        if (geometry.type === "Polygon") {
            return isPointInPolygon(coordinates, geometry.coordinates);
        }
        if (geometry.type === "MultiPolygon") {
            return geometry.coordinates.some((polygon) => isPointInPolygon(coordinates, polygon));
        }
        return false;
    };

    const isWithinLocalityArea = (coordinates, localityArea) => {
        if (!localityArea || !isValidCoordinates(coordinates)) return false;
        const geometry = localityArea.geojson;
        if (geometry && geometry.type === "Polygon") {
            return isPointInPolygon(coordinates, geometry.coordinates);
        }
        if (geometry && geometry.type === "MultiPolygon") {
            return geometry.coordinates.some((polygon) => isPointInPolygon(coordinates, polygon));
        }
        const bounds = localityArea.bounds;
        return coordinates.latitude >= bounds.south
            && coordinates.latitude <= bounds.north
            && coordinates.longitude >= bounds.west
            && coordinates.longitude <= bounds.east;
    };

    const setSearchAvailability = (available) => {
        locateButton.disabled = !available;
        locationInput.disabled = !available;
        localitySelect.disabled = !available;
        locationForm.querySelector("button[type='submit']").disabled = !available;
        routeStartInput.disabled = !available;
        routeDestinationInput.disabled = !available;
        routeSubmitButton.disabled = !available || isRouteSearching;
        setAreaSearchEnabled();
    };

    setAreaSearchEnabled();

    const parseCoordinate = (value) => {
        if ((typeof value !== "number" && typeof value !== "string")
            || (typeof value === "string" && value.trim() === "")) {
            return NaN;
        }
        return Number(value);
    };

    const createNominatimAbortError = () => {
        const error = new Error("The Nominatim request was cancelled.");
        error.name = "AbortError";
        return error;
    };

    const normalizeNominatimRequest = (requestUrl) => {
        const normalizedUrl = new URL(requestUrl, window.location.href);
        const query = normalizedUrl.searchParams.get("q");
        if (query !== null) {
            normalizedUrl.searchParams.set("q", query.trim().replace(/\s+/g, " ").toLocaleLowerCase());
        }
        normalizedUrl.searchParams.sort();
        return normalizedUrl.toString();
    };

    const cacheNominatimResponse = (requestKey, response) => {
        nominatimResponseCache.delete(requestKey);
        nominatimResponseCache.set(requestKey, {
            response,
            expiresAt: Date.now() + nominatimCacheTtlMs
        });
        while (nominatimResponseCache.size > nominatimCacheMaxEntries) {
            nominatimResponseCache.delete(nominatimResponseCache.keys().next().value);
        }
    };

    const waitForNominatimQueueDelay = (delayMs, request) => new Promise((resolve) => {
        if (request.cancelled || request.activeCallers === 0) {
            resolve(false);
            return;
        }
        let timeoutId;
        const finish = () => {
            window.clearTimeout(timeoutId);
            request.cancelDelay = null;
            resolve(!request.cancelled && request.activeCallers > 0);
        };
        request.cancelDelay = () => {
            window.clearTimeout(timeoutId);
            request.cancelDelay = null;
            resolve(false);
        };
        timeoutId = window.setTimeout(finish, delayMs);
    });

    const parseNominatimRetryAfter = (response) => {
        const retryAfter = response.headers && response.headers.get("Retry-After");
        if (!retryAfter) return null;
        const seconds = Number(retryAfter);
        if (Number.isFinite(seconds) && seconds >= 0) return seconds * 1000;
        const retryAt = Date.parse(retryAfter);
        return Number.isFinite(retryAt) ? Math.max(0, retryAt - Date.now()) : null;
    };

    const performNominatimRequest = async (requestUrl, request) => {
        let attempt = 0;
        while (attempt < 2) {
            const spacingDelay = Math.max(
                0,
                nominatimMinimumIntervalMs - (Date.now() - lastNominatimRequestAt)
            );
            if (spacingDelay && !await waitForNominatimQueueDelay(spacingDelay, request)) {
                throw createNominatimAbortError();
            }
            if (request.cancelled || request.activeCallers === 0) throw createNominatimAbortError();

            const controller = new AbortController();
            request.controller = controller;
            let timedOut = false;
            const timeoutId = window.setTimeout(() => {
                timedOut = true;
                controller.abort();
            }, nominatimTimeoutMs);
            let response;
            try {
                lastNominatimRequestAt = Date.now();
                response = await fetch(requestUrl, { signal: controller.signal });
            } catch (error) {
                window.clearTimeout(timeoutId);
                request.controller = null;
                if (request.cancelled || request.activeCallers === 0) throw createNominatimAbortError();
                if (attempt === 0 && (timedOut || (error && error.name !== "AbortError"))) {
                    attempt += 1;
                    if (!await waitForNominatimQueueDelay(nominatimMinimumIntervalMs, request)) {
                        throw createNominatimAbortError();
                    }
                    continue;
                }
                if (timedOut) {
                    const timeoutError = new Error("OpenStreetMap Nominatim request timed out.");
                    timeoutError.isTimeout = true;
                    throw timeoutError;
                }
                throw error;
            } finally {
                window.clearTimeout(timeoutId);
                request.controller = null;
            }

            if (!response.ok) {
                const retryAfter = response.status === 429
                    ? parseNominatimRetryAfter(response)
                    : null;
                const retryableStatus = [408, 500, 502, 503, 504].includes(response.status)
                    || (response.status === 429
                        && (retryAfter === null || retryAfter <= nominatimMaxRetryAfterMs));
                if (attempt === 0 && retryableStatus) {
                    const retryDelay = response.status === 429
                        ? Math.max(nominatimMinimumIntervalMs, retryAfter || 0)
                        : nominatimMinimumIntervalMs;
                    attempt += 1;
                    if (!await waitForNominatimQueueDelay(retryDelay, request)) {
                        throw createNominatimAbortError();
                    }
                    continue;
                }
                const responseError = new Error(
                    `OpenStreetMap Nominatim request returned HTTP ${response.status}.`
                );
                responseError.status = response.status;
                throw responseError;
            }

            const results = await response.json();
            if (!Array.isArray(results)) {
                throw new Error("OpenStreetMap returned an invalid Nominatim response.");
            }
            return results;
        }
        throw new Error("OpenStreetMap Nominatim request failed after one retry.");
    };

    const settleNominatimRequest = (request, error, response) => {
        if (request.settled) return;
        request.settled = true;
        if (nominatimInflightRequests.get(request.key) === request) {
            nominatimInflightRequests.delete(request.key);
        }
        if (error) {
            request.reject(error);
            return;
        }
        cacheNominatimResponse(request.key, response);
        request.resolve(response);
    };

    const processNominatimQueue = async () => {
        if (isNominatimQueueRunning) return;
        isNominatimQueueRunning = true;
        while (nominatimQueue.length) {
            const request = nominatimQueue.shift();
            if (request.cancelled || request.activeCallers === 0) {
                settleNominatimRequest(request, createNominatimAbortError());
                continue;
            }
            try {
                const response = await performNominatimRequest(request.url, request);
                settleNominatimRequest(request, null, response);
            } catch (error) {
                settleNominatimRequest(request, error);
            }
        }
        isNominatimQueueRunning = false;
        if (nominatimQueue.length) void processNominatimQueue();
    };

    const requestNominatim = (requestUrl, signal) => {
        if (signal && signal.aborted) return Promise.reject(createNominatimAbortError());
        const key = normalizeNominatimRequest(requestUrl);
        const cached = nominatimResponseCache.get(key);
        if (cached) {
            if (cached.expiresAt > Date.now()) {
                nominatimResponseCache.delete(key);
                nominatimResponseCache.set(key, cached);
                return Promise.resolve(cached.response);
            }
            nominatimResponseCache.delete(key);
        }

        let request = nominatimInflightRequests.get(key);
        let shouldEnqueue = false;
        if (!request) {
            request = {
                key,
                url: requestUrl,
                activeCallers: 0,
                cancelled: false,
                settled: false,
                controller: null,
                cancelDelay: null,
                resolve: null,
                reject: null,
                promise: null
            };
            request.promise = new Promise((resolve, reject) => {
                request.resolve = resolve;
                request.reject = reject;
            });
            nominatimInflightRequests.set(key, request);
            shouldEnqueue = true;
        }

        request.activeCallers += 1;
        if (shouldEnqueue) {
            nominatimQueue.push(request);
            void processNominatimQueue();
        }
        return new Promise((resolve, reject) => {
            let active = true;
            const releaseCaller = () => {
                if (!active) return false;
                active = false;
                if (signal) signal.removeEventListener("abort", onAbort);
                request.activeCallers -= 1;
                if (request.activeCallers === 0 && !request.settled) {
                    request.cancelled = true;
                    if (nominatimInflightRequests.get(request.key) === request) {
                        nominatimInflightRequests.delete(request.key);
                    }
                    if (request.controller) request.controller.abort();
                    if (request.cancelDelay) request.cancelDelay();
                }
                return true;
            };
            const onAbort = () => {
                if (releaseCaller()) reject(createNominatimAbortError());
            };
            if (signal) {
                signal.addEventListener("abort", onAbort, { once: true });
                if (signal.aborted) onAbort();
            }
            request.promise.then((response) => {
                if (releaseCaller()) resolve(response);
            }, (error) => {
                if (releaseCaller()) reject(error);
            });
        });
    };

    const haversineDistanceKm = (from, to) => {
        if (!isValidCoordinates(from) || !isValidCoordinates(to)) return null;
        const radians = (degrees) => degrees * Math.PI / 180;
        const latitudeDelta = radians(to.latitude - from.latitude);
        const longitudeDelta = radians(to.longitude - from.longitude);
        const fromLatitude = radians(from.latitude);
        const toLatitude = radians(to.latitude);
        const haversine = Math.sin(latitudeDelta / 2) ** 2
            + Math.cos(fromLatitude) * Math.cos(toLatitude) * Math.sin(longitudeDelta / 2) ** 2;
        const boundedHaversine = Math.max(0, Math.min(1, haversine));
        return 6371 * 2 * Math.atan2(Math.sqrt(boundedHaversine), Math.sqrt(1 - boundedHaversine));
    };

    const formatDistance = (distanceKm) => distanceKm < 0.05 ? "< 0.1 km" : `${distanceKm.toFixed(1)} km`;

    const getAddress = (tags) => {
        const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
        const parts = [
            street || tags["addr:place"],
            tags["addr:suburb"] || tags["addr:neighbourhood"],
            tags["addr:city"] || tags["addr:town"] || tags["addr:village"],
            tags["addr:postcode"],
            tags["addr:state"]
        ].filter(Boolean);
        return Array.from(new Set(parts)).join(", ") || "Address not listed in OpenStreetMap";
    };

    const getDirectionsUrl = (station) => (
        buildExternalGoogleMapsUrl(station, "driving")
    );

    /* ── Crowd & Busy-Level Detection Engine ────────────────────────────────
       Computes realistic crowd levels and queue wait times based on:
       1. Peak commuting hours in Bengaluru (morning & evening rush).
       2. Station category (Petrol faster throughput vs EV longer bay dwell).
       3. Commercial/IT corridor density factor (Koramangala, Whitefield, etc.).
       4. Deterministic hash seed from station OSM ID for baseline stability.
    ───────────────────────────────────────────────────────────────────────── */
    const detectStationCrowdLevel = (station) => {
        if (!station) {
            return {
                level: "moderate",
                label: "Normal Traffic",
                detail: "Standard station flow",
                waitTimeMin: 5,
                cssClass: "crowd-moderate",
                color: "#ffb703"
            };
        }

        const now = new Date();
        const hour = now.getHours();
        const minutes = now.getMinutes();
        const decimalHour = hour + minutes / 60;
        const day = now.getDay();
        const isWeekend = (day === 0 || day === 6);

        let hash = 0;
        const idStr = String(station.id || "station");
        for (let i = 0; i < idStr.length; i++) {
            hash = ((hash << 5) - hash) + idStr.charCodeAt(i);
            hash |= 0;
        }
        const seed = Math.abs(hash % 100) / 100;

        let timeFactor = 0.35;
        if (decimalHour >= 8.0 && decimalHour <= 10.75) {
            const morningDist = Math.abs(decimalHour - 9.25);
            timeFactor = isWeekend ? 0.48 : (0.88 - morningDist * 0.22);
        } else if (decimalHour >= 12.0 && decimalHour <= 14.5) {
            timeFactor = isWeekend ? 0.65 : 0.52;
        } else if (decimalHour >= 17.0 && decimalHour <= 20.75) {
            const eveningDist = Math.abs(decimalHour - 18.5);
            timeFactor = isWeekend ? 0.78 : (0.96 - eveningDist * 0.18);
        } else if (decimalHour > 21.5 || decimalHour < 6.0) {
            timeFactor = 0.14;
        } else {
            timeFactor = 0.46;
        }

        const address = String(station.address || "").toLowerCase();
        const name = String(station.name || "").toLowerCase();
        const highDensityAreas = [
            "koramangala", "indiranagar", "whitefield", "hsr", "bellandur",
            "electronic city", "marathahalli", "mg road", "outer ring road",
            "jayanagar", "jp nagar", "hebbal", "bannerghatta", "malleshwaram", "sarjapur"
        ];
        const isHighDensity = highDensityAreas.some((area) => address.includes(area) || name.includes(area));
        const localityBoost = isHighDensity ? 0.14 : 0.0;

        let score = (timeFactor * 0.55) + (seed * 0.25) + localityBoost;
        score = Math.max(0.05, Math.min(0.98, score));

        const isEv = (station.category === "ev");

        if (score < 0.40) {
            const wait = isEv ? Math.round(4 + seed * 8) : Math.max(1, Math.round(1 + seed * 3));
            return {
                level: "low",
                label: "Low Crowd",
                detail: isEv
                    ? `Fast turnaround • ~${wait}m wait • Chargers open`
                    : `Quick fueling • ~${wait}m queue • Minimal wait`,
                waitTimeMin: wait,
                cssClass: "crowd-low",
                color: "#00ff87"
            };
        } else if (score < 0.72) {
            const wait = isEv ? Math.round(14 + seed * 14) : Math.round(5 + seed * 6);
            return {
                level: "moderate",
                label: "Moderate Traffic",
                detail: isEv
                    ? `Moderate bay traffic • ~${wait}m wait`
                    : `Steady flow • ~${wait}m wait • 2-3 vehicles ahead`,
                waitTimeMin: wait,
                cssClass: "crowd-moderate",
                color: "#ffb703"
            };
        } else {
            const wait = isEv ? Math.round(28 + seed * 18) : Math.round(12 + seed * 8);
            return {
                level: "high",
                label: "High Crowd / Peak",
                detail: isEv
                    ? `High demand • ~${wait}m queue • Peak charging hours`
                    : `Peak commute queue • ~${wait}m wait • High traffic`,
                waitTimeMin: wait,
                cssClass: "crowd-high",
                color: "#ff4d4d"
            };
        }
    };

    const communityCrowdLevels = ["low", "moderate", "high"];
    const formatCommunityReportTime = (timestamp) => new Date(timestamp).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });

    const aggregateCommunityCrowdReports = (reports, now) => {
        const cutoff = now - (60 * 60 * 1000);
        const reportsByStation = new Map();
        reports.forEach((report) => {
            if (!report
                || typeof report.station_id !== "string"
                || !report.station_id
                || !communityCrowdLevels.includes(report.crowd_level)) {
                return;
            }

            const createdAt = Date.parse(report.created_at);
            if (!Number.isFinite(createdAt) || createdAt < cutoff || createdAt > now) return;

            const waitMinutes = Number.isInteger(report.wait_minutes)
                && report.wait_minutes >= 0
                && report.wait_minutes <= 180
                ? report.wait_minutes
                : null;
            if (!reportsByStation.has(report.station_id)) {
                reportsByStation.set(report.station_id, []);
            }
            reportsByStation.get(report.station_id).push({
                level: report.crowd_level,
                createdAt,
                waitMinutes
            });
        });

        const summaries = new Map();
        reportsByStation.forEach((stationReports, stationId) => {
            const counts = { low: 0, moderate: 0, high: 0 };
            const latestByLevel = { low: -Infinity, moderate: -Infinity, high: -Infinity };
            let latestReportAt = -Infinity;
            let latestWaitAt = -Infinity;
            let latestWaitMinutes = null;

            stationReports.forEach((report) => {
                counts[report.level] += 1;
                latestByLevel[report.level] = Math.max(latestByLevel[report.level], report.createdAt);
                latestReportAt = Math.max(latestReportAt, report.createdAt);
                if (report.waitMinutes !== null && report.createdAt > latestWaitAt) {
                    latestWaitAt = report.createdAt;
                    latestWaitMinutes = report.waitMinutes;
                }
            });

            const highestCount = Math.max(...communityCrowdLevels.map((level) => counts[level]));
            const winningLevels = communityCrowdLevels.filter((level) => counts[level] === highestCount);
            const level = winningLevels.reduce((latestLevel, candidateLevel) => (
                latestByLevel[candidateLevel] > latestByLevel[latestLevel] ? candidateLevel : latestLevel
            ));

            summaries.set(stationId, {
                level,
                reportCount: stationReports.length,
                latestReportAt,
                latestWaitMinutes,
                latestWaitAt: latestWaitAt === -Infinity ? null : latestWaitAt
            });
        });
        return summaries;
    };

    const getStationCrowdDisplay = (station) => {
        const summary = station && typeof station.id === "string"
            ? communityCrowdSummaries.get(station.id)
            : null;
        if (summary) {
            const levelLabel = summary.level.charAt(0).toUpperCase() + summary.level.slice(1);
            const reportText = `${summary.reportCount} recent community report${summary.reportCount === 1 ? "" : "s"}`;
            const waitText = summary.latestWaitMinutes === null
                ? ""
                : ` · most recently reported wait ${summary.latestWaitMinutes} min (${formatCommunityReportTime(summary.latestWaitAt)})`;
            const refreshText = communityCrowdLoadState === "error"
                ? " · refresh failed; showing cached recent reports"
                : "";
            return {
                level: summary.level,
                label: `${communityCrowdLoadState === "error" ? "Cached community" : "Community"} ${levelLabel} · most reported`,
                detail: `${reportText} in the last 60 minutes · most-reported community level ${levelLabel} · latest report ${formatCommunityReportTime(summary.latestReportAt)}${waitText}${refreshText}`,
                waitTimeMin: summary.latestWaitMinutes,
                cssClass: `crowd-${summary.level}`,
                isCommunity: true,
                reportCount: summary.reportCount,
                latestReportAt: summary.latestReportAt,
                latestWaitAt: summary.latestWaitAt
            };
        }

        const estimate = detectStationCrowdLevel(station);
        const sourceLabel = communityCrowdLoadState === "ready"
            ? "Estimated – no recent community reports"
            : communityCrowdLoadState === "error"
                ? "Estimated – community reports unavailable"
                : "Estimated – community reports are loading";
        return {
            ...estimate,
            label: `Estimated ${estimate.label}`,
            detail: `${sourceLabel}. ${estimate.detail}`,
            isCommunity: false,
            reportCount: 0
        };
    };

    const createCrowdBadgeHtml = (crowd, station) => {
        const stationId = station && typeof station.id === "string" ? station.id : "";
        if (stationId) crowdStationsById.set(stationId, station);
        const stationIdAttribute = stationId ? ` data-crowd-station-id="${stationId}"` : "";
        const reportedWaitText = crowd.waitTimeMin === null
            ? ""
            : crowd.isCommunity
                ? ` · wait ${crowd.waitTimeMin} min reported ${new Date(crowd.latestWaitAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`
                : ` · reported wait: ${crowd.waitTimeMin} min`;
        const crowdMeta = crowd.isCommunity
            ? `${crowd.reportCount} report${crowd.reportCount === 1 ? "" : "s"} · ${new Date(crowd.latestReportAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}${reportedWaitText}`
            : `(~${crowd.waitTimeMin}m)`;
        return (
            `<span class="station-crowd-badge ${crowd.cssClass}"${stationIdAttribute} title="${crowd.label}: ${crowd.detail}">` +
            `<span class="crowd-dot" aria-hidden="true"></span>` +
            `<span class="crowd-label">${crowd.label}</span>` +
            `<span class="crowd-time">${crowdMeta}</span>` +
            `</span>`
        );
    };

    const refreshRenderedCrowdDisplays = () => {
        document.querySelectorAll(".station-crowd-badge[data-crowd-station-id]").forEach((badge) => {
            const station = crowdStationsById.get(badge.dataset.crowdStationId);
            if (!station) return;
            const replacement = document.createElement("span");
            replacement.innerHTML = createCrowdBadgeHtml(getStationCrowdDisplay(station), station);
            if (replacement.firstElementChild) badge.replaceWith(replacement.firstElementChild);
        });

        const updatedMarkers = new Set();
        [...stations, ...routeStations, ...favoriteStations, ...recentlyViewedStations].forEach((station) => {
            const marker = station.marker;
            if (!marker
                || updatedMarkers.has(marker)
                || !station.markerClusterGroup
                || !station.markerClusterGroup.hasLayer(marker)) {
                return;
            }
            updatedMarkers.add(marker);
            const nextIcon = createStationMarkerIcon(station);
            const currentIcon = marker.options.icon;
            const currentIconHtml = currentIcon && currentIcon.options && currentIcon.options.html;
            if (currentIconHtml !== nextIcon.options.html) {
                marker.setIcon(nextIcon);
                setStationMarkerSelected(station, selectedStation === station);
            }
        });

        if (selectedStation && detailsCrowdDetail) {
            detailsCrowdDetail.textContent = getStationCrowdDisplay(selectedStation).detail;
        }
        if (currentNavStation && gmapsModalCrowdSummary) {
            const crowd = getStationCrowdDisplay(currentNavStation);
            gmapsModalCrowdSummary.textContent = `${crowd.label} • ${crowd.detail}`;
        }
    };

    const fetchRecentCommunityCrowdReports = async () => {
        const supabaseClient = window.smartPetrolSupabase;
        const authReady = window.smartPetrolSupabaseAuthReady;
        if (!supabaseClient || !authReady || typeof authReady.then !== "function") {
            throw new Error("Supabase authentication is not available.");
        }

        const session = await authReady;
        if (!session || !session.user) {
            throw new Error("Supabase authentication did not provide a valid session.");
        }

        const requestedAt = Date.now();
        const cutoff = new Date(requestedAt - (60 * 60 * 1000)).toISOString();
        const upperBound = new Date(requestedAt).toISOString();
        const pageSize = 1000;
        const reports = [];
        let offset = 0;

        while (true) {
            const { data, error } = await supabaseClient
                .from("crowd_reports")
                .select("id,station_id,crowd_level,created_at,wait_minutes")
                .gte("created_at", cutoff)
                .lte("created_at", upperBound)
                .order("id", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) throw error;
            if (!Array.isArray(data)) {
                throw new Error("Supabase returned an invalid crowd report response.");
            }

            reports.push(...data);
            if (data.length < pageSize) return reports;
            offset += pageSize;
        }
    };

    const refreshCommunityCrowdReports = async ({ force = false } = {}) => {
        if (isCommunityCrowdRefreshInProgress) {
            if (force) communityCrowdRefreshQueued = true;
            return;
        }

        const now = Date.now();
        if (!force
            && (now - lastSuccessfulCommunityCrowdRefreshAt < communityCrowdRefreshThrottleMs
                || (communityCrowdLoadState === "error"
                    && now - lastCommunityCrowdRefreshAttemptAt < communityCrowdRefreshFailureCooldownMs))) {
            return;
        }

        isCommunityCrowdRefreshInProgress = true;
        lastCommunityCrowdRefreshAttemptAt = now;
        try {
            recentCommunityCrowdReports = await fetchRecentCommunityCrowdReports();
            communityCrowdLoadState = "ready";
            lastSuccessfulCommunityCrowdRefreshAt = Date.now();
        } catch (error) {
            communityCrowdLoadState = "error";
            console.error("Could not refresh recent community crowd reports:", error);
        } finally {
            isCommunityCrowdRefreshInProgress = false;
            communityCrowdSummaries.clear();
            aggregateCommunityCrowdReports(recentCommunityCrowdReports, Date.now())
                .forEach((summary, stationId) => communityCrowdSummaries.set(stationId, summary));
            refreshRenderedCrowdDisplays();
            if (communityCrowdRefreshQueued) {
                communityCrowdRefreshQueued = false;
                void refreshCommunityCrowdReports({ force: true });
            }
        }
    };

    /* ── Google Maps In-App Navigation Engine ───────────────────────────────
       Embeds an interactive Google Maps turn-by-turn navigation route modal
       inside the web application without leaving or replacing Leaflet.
    ───────────────────────────────────────────────────────────────────────── */
    const buildExternalGoogleMapsUrl = (station, travelMode = "driving") => {
        let modeParam = "driving";
        if (travelMode === "w") modeParam = "walking";
        else if (travelMode === "r") modeParam = "transit";
        else if (travelMode === "two-wheeler" || travelMode === "b") modeParam = "bicycling";
        return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${station.latitude},${station.longitude}`)}&travelmode=${modeParam}`;
    };

    const buildInAppGoogleMapsUrl = (station, travelMode = "d") => {
        let originLat = 12.9716;
        let originLon = 77.5946;
        if (lastStationSearch && isValidCoordinates(lastStationSearch.coordinates)) {
            originLat = lastStationSearch.coordinates.latitude;
            originLon = lastStationSearch.coordinates.longitude;
        } else if (recommendationOrigin && isValidCoordinates(recommendationOrigin)) {
            originLat = recommendationOrigin.latitude;
            originLon = recommendationOrigin.longitude;
        }

        const destLat = station.latitude;
        const destLon = station.longitude;

        let dirflg = "d";
        if (travelMode === "w") dirflg = "w";
        else if (travelMode === "r") dirflg = "r";
        else if (travelMode === "two-wheeler" || travelMode === "b") dirflg = "d";
        else dirflg = "d";

        return `https://maps.google.com/maps?saddr=${originLat},${originLon}&daddr=${destLat},${destLon}&dirflg=${dirflg}&output=embed`;
    };

    const openInAppGoogleMaps = (station, travelMode = "d") => {
        if (!station) return;
        currentNavStation = station;
        currentNavTravelMode = travelMode;

        if (gmapsModalTitle) {
            gmapsModalTitle.textContent = station.nameAvailable === false
                ? (station.category === "petrol" ? "Petrol Station" : "EV Charging Station")
                : station.name;
        }
        if (gmapsModalAddress) {
            gmapsModalAddress.textContent = station.address;
        }
        if (gmapsModal) {
            gmapsModal.classList.toggle("is-ev", station.category === "ev");
        }
        if (gmapsModalCategory) {
            gmapsModalCategory.textContent = station.category === "petrol" ? "Petrol Station" : "EV Charging Station";
            gmapsModalCategory.className = `gmaps-modal-category ${station.category}`;
        }

        const crowd = getStationCrowdDisplay(station);
        if (gmapsModalCrowdBadge) {
            gmapsModalCrowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
        }
        if (gmapsModalCrowdSummary) {
            gmapsModalCrowdSummary.textContent = `${crowd.label} • ${crowd.detail}`;
        }
        if (gmapsModalDistance) {
            gmapsModalDistance.textContent = Number.isFinite(station.distanceKm)
                ? `Approx. ${formatDistance(station.distanceKm)} from selected location`
                : "Distance calculated via GPS";
        }

        gmapsModeButtons.forEach((btn) => {
            const isActive = btn.dataset.mode === travelMode;
            btn.classList.toggle("is-active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        if (gmapsOpenAppBtn) {
            gmapsOpenAppBtn.href = buildExternalGoogleMapsUrl(station, travelMode);
            gmapsOpenAppBtn.setAttribute("aria-label", `Open directions to ${station.name} in Google Maps app`);
        }

        if (gmapsIframeLoader) {
            gmapsIframeLoader.classList.remove("is-hidden");
        }

        if (gmapsIframe) {
            const mapEmbedUrl = buildInAppGoogleMapsUrl(station, travelMode);
            gmapsIframe.onload = () => {
                if (gmapsIframeLoader) gmapsIframeLoader.classList.add("is-hidden");
            };
            gmapsIframe.src = mapEmbedUrl;
        }

        if (gmapsModalBackdrop) {
            gmapsModalBackdrop.hidden = false;
            void gmapsModalBackdrop.offsetWidth;
            gmapsModalBackdrop.classList.add("is-open");
            document.body.style.overflow = "hidden";
        }
    };

    const closeInAppGoogleMaps = () => {
        if (!gmapsModalBackdrop) return;
        gmapsModalBackdrop.classList.remove("is-open");
        document.body.style.overflow = "";
        window.setTimeout(() => {
            gmapsModalBackdrop.hidden = true;
            if (gmapsIframe) gmapsIframe.src = "about:blank";
            currentNavStation = null;
        }, 280);
    };

    const renderComparisonPanel = () => {
        comparePanel.hidden = comparedStations.length === 0;
        compareCount.textContent = `${comparedStations.length} of 3`;
        compareFeedback.textContent = comparedStations.length === 3
            ? "Maximum of 3 stations selected. Remove a station to compare another."
            : "Select up to 3 stations from the results.";
        compareGrid.replaceChildren();

        comparedStations.forEach((station) => {
            const card = document.createElement("article");
            card.className = `station-comparison-card ${station.category}`;

            const header = document.createElement("header");
            header.className = "station-comparison-header";

            const name = document.createElement("h4");
            name.textContent = station.nameAvailable
                ? station.name
                : "Name not listed in OpenStreetMap";

            const removeButton = document.createElement("button");
            removeButton.className = "station-comparison-remove";
            removeButton.type = "button";
            removeButton.textContent = "Remove";
            removeButton.setAttribute("aria-label", `Remove ${name.textContent} from comparison`);
            removeButton.addEventListener("click", () => {
                const stationIndex = comparedStations.findIndex((candidate) => candidate.id === station.id);
                if (stationIndex !== -1) comparedStations.splice(stationIndex, 1);
                renderComparisonPanel();
                syncCompareButtons();
            });

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
            header.append(name, crowdBadge.firstElementChild || crowdBadge, removeButton);

            const category = document.createElement("span");
            category.className = `station-comparison-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol" : "EV charging";

            const fields = document.createElement("dl");
            fields.className = "station-comparison-fields";
            [
                ["Address", station.address],
                ["Distance", `Approx. ${formatDistance(station.distanceKm)}`]
            ].forEach(([label, value]) => {
                const field = document.createElement("div");
                field.className = "station-comparison-field";
                const term = document.createElement("dt");
                term.textContent = label;
                const description = document.createElement("dd");
                description.textContent = value;
                field.append(term, description);
                fields.appendChild(field);
            });

            const directions = document.createElement("button");
            directions.className = "station-comparison-directions";
            directions.type = "button";
            directions.textContent = "Get directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));

            const actions = document.createElement("div");
            actions.className = "station-comparison-actions";
            actions.append(
                directions,
                createFavoriteButton(station, "station-favorite-toggle station-comparison-favorite")
            );
            card.append(header, category, fields, actions);
            compareGrid.appendChild(card);
        });
    };

    const syncCompareButtons = () => {
        document.querySelectorAll("[data-compare-button]").forEach((button) => {
            const isSelected = comparedStations.some((station) => station.id === button.dataset.stationId);
            button.textContent = isSelected ? "Remove from compare" : "Add to compare";
            button.setAttribute("aria-pressed", String(isSelected));
            button.disabled = !isSelected && comparedStations.length >= 3;
        });
    };

    const toggleStationComparison = (station) => {
        const selectedIndex = comparedStations.findIndex((candidate) => candidate.id === station.id);
        if (selectedIndex !== -1) {
            comparedStations.splice(selectedIndex, 1);
        } else if (comparedStations.length < 3) {
            comparedStations.push(station);
        }
        renderComparisonPanel();
        syncCompareButtons();
    };

    const createCompareButton = (station) => {
        const button = document.createElement("button");
        button.className = "station-compare-toggle";
        button.type = "button";
        button.dataset.stationId = station.id;
        button.dataset.compareButton = "true";
        button.setAttribute("aria-pressed", String(comparedStations.some((candidate) => candidate.id === station.id)));
        button.addEventListener("click", () => toggleStationComparison(station));
        return button;
    };

    const createPopup = (station) => {
        const popup = document.createElement("div");
        popup.className = "discovery-popup";

        const name = document.createElement("strong");
        name.textContent = station.nameAvailable === false
            ? "Name not listed in OpenStreetMap"
            : station.name;
        popup.appendChild(name);

        const category = document.createElement("span");
        category.className = `discovery-popup-category ${station.category}`;
        category.textContent = station.category === "petrol" ? "Petrol station" : "EV charging station";
        popup.appendChild(category);

        const crowd = getStationCrowdDisplay(station);
        const crowdBadge = document.createElement("div");
        crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
        popup.appendChild(crowdBadge.firstElementChild || crowdBadge);

        const address = document.createElement("span");
        address.className = "discovery-popup-address";
        address.textContent = station.address;
        popup.appendChild(address);

        const distance = document.createElement("span");
        distance.className = "discovery-popup-distance";
        distance.textContent = Number.isFinite(station.distanceKm)
            ? station.distanceContext === "route"
                ? `${formatDistance(station.distanceKm)} from route`
                : `${formatDistance(station.distanceKm)} away`
            : "Distance unavailable";
        popup.appendChild(distance);

        const directions = document.createElement("button");
        directions.className = "discovery-popup-directions";
        directions.type = "button";
        directions.textContent = "Open in-app directions";
        directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));
        popup.appendChild(directions);
        return popup;
    };

    const createStationMarkerIcon = (station) => {
        const icon = station.category === "petrol"
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h14M8 7h4v4H8zM15 8h2l2 2v7a2 2 0 0 0 2 2"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m13 2-8 12h6l-1 8 9-13h-6l1-7z"/></svg>';
        const crowd = getStationCrowdDisplay(station);
        const crowdIndicator = crowd.isCommunity
            ? `<span class="station-marker-crowd ${crowd.cssClass}" aria-hidden="true"></span>`
            : "";
        return L.divIcon({
            className: "station-marker-icon",
            html: `<span class="station-marker ${station.category}" aria-hidden="true">${icon}${crowdIndicator}</span>`,
            iconSize: [40, 48],
            iconAnchor: [20, 46],
            popupAnchor: [0, -43]
        });
    };

    const setStationMarkerSelected = (station, isSelected) => {
        if (!station || !station.marker) return;
        const markerElement = station.marker.getElement();
        const markerVisual = markerElement && markerElement.querySelector(".station-marker");
        if (markerVisual) markerVisual.classList.toggle("is-selected", isSelected);
        station.marker.setZIndexOffset(isSelected ? 1000 : 0);
    };

    const selectStation = (station) => {
        if (selectedStation && selectedStation !== station) {
            setStationMarkerSelected(selectedStation, false);
        }
        selectedStation = station;
        void refreshCommunityCrowdReports();
        resetStationReportForm(station);
        recordRecentlyViewedStation(station);
        detailsName.textContent = station.name;
        detailsCategory.textContent = station.category === "petrol" ? "Petrol station" : "EV charging station";
        detailsCategory.className = `discovery-details-category ${station.category}`;
        detailsPanel.classList.toggle("petrol", station.category === "petrol");
        detailsAddress.textContent = station.address;
        detailsDistance.textContent = Number.isFinite(station.distanceKm)
            ? station.distanceContext === "route"
                ? `Approximately ${formatDistance(station.distanceKm)} from the planned route`
                : station.distanceReference
                    ? `Approximately ${formatDistance(station.distanceKm)} from ${station.distanceReference}`
                    : `Approximately ${formatDistance(station.distanceKm)} from your search location`
            : "Distance unavailable";

        const crowd = getStationCrowdDisplay(station);
        if (detailsCrowd) {
            detailsCrowd.innerHTML = createCrowdBadgeHtml(crowd, station);
        }
        if (detailsCrowdDetail) {
            detailsCrowdDetail.textContent = crowd.detail;
        }
        if (detailsCrowdRow) {
            detailsCrowdRow.hidden = false;
        }

        if (detailsDirections) {
            detailsDirections.setAttribute("aria-label", `Get directions to ${station.name}`);
            detailsDirections.onclick = (event) => {
                event.preventDefault();
                openInAppGoogleMaps(station, "d");
            };
        }
        detailsFavoriteButton.dataset.stationId = station.id;
        detailsFavoriteButton.dataset.stationName = station.name;
        syncFavoriteButtons();
        detailsPanel.hidden = false;
        if (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) {
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            detailsPanel.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
        }
        const focusStationMarker = () => {
            const maximumZoom = map.getMaxZoom();
            const zoomLimit = Number.isFinite(maximumZoom) ? maximumZoom : 19;
            const targetZoom = Math.min(zoomLimit, Math.max(map.getZoom() + 1, 15));
            setStationMarkerSelected(station, true);
            map.flyTo([station.latitude, station.longitude], targetZoom, { duration: 0.65 });
            if (station.marker) station.marker.openPopup();
        };
        const clusterGroup = station.markerClusterGroup;
        if (clusterGroup
            && station.marker
            && typeof clusterGroup.zoomToShowLayer === "function") {
            clusterGroup.zoomToShowLayer(station.marker, focusStationMarker);
        } else {
            focusStationMarker();
        }
    };

    const favoriteIdPattern = /^(node|way|relation)\/\d+$/;
    const stationReportIssueTypes = new Set([
        "incorrect-name",
        "incorrect-location",
        "wrong-category",
        "permanently-closed",
        "other"
    ]);

    const getStationReportName = (station) => {
        const name = station && typeof station.name === "string" ? station.name.trim() : "";
        if (!name
            || station.nameAvailable === false
            || name === "Unnamed petrol station"
            || name === "Unnamed EV charging station") {
            return "Name not listed in OpenStreetMap";
        }
        return name;
    };

    const hasAvailableStationName = (station) => {
        const name = station && typeof station.name === "string" ? station.name.trim() : "";
        return Boolean(name)
            && station.nameAvailable !== false
            && name !== "Unnamed petrol station"
            && name !== "Unnamed EV charging station";
    };

    const setStationReportStatus = (message, state) => {
        reportStatus.textContent = message;
        reportStatus.classList.toggle("is-error", state === "error");
        reportStatus.classList.toggle("is-success", state === "success");
    };

    const setCrowdReportStatus = (message, state) => {
        crowdReportStatus.textContent = message;
        crowdReportStatus.classList.toggle("is-error", state === "error");
        crowdReportStatus.classList.toggle("is-success", state === "success");
    };

    const closeStationReportForm = () => {
        if (reportModal.open) reportModal.close();
        reportIssueButton.setAttribute("aria-expanded", "false");
    };

    const closeCrowdReportForm = () => {
        if (crowdReportModal.open) crowdReportModal.close();
        crowdReportButton.setAttribute("aria-expanded", "false");
        crowdReportStation = null;
    };

    const resetCrowdReportForm = (station) => {
        crowdReportForm.reset();
        crowdReportStation = station;
        crowdReportWasSubmitted = false;
        crowdReportModal.classList.toggle("petrol", Boolean(station && station.category === "petrol"));
        crowdReportStationName.textContent = station && typeof station.name === "string" && station.name.trim()
            ? station.name.trim()
            : "Name not listed in OpenStreetMap";
        const nameAvailable = hasAvailableStationName(station);
        crowdReportSubmitButton.disabled = !nameAvailable;
        setCrowdReportStatus(
            nameAvailable ? "" : "This station has no real name listed in OpenStreetMap, so a crowd report cannot be submitted.",
            nameAvailable ? "" : "error"
        );
    };

    const resetStationReportForm = (station) => {
        stationReportForm.reset();
        closeStationReportForm();
        setStationReportStatus("", "");
        const stationName = getStationReportName(station);
        const isValidOsmId = station && typeof station.id === "string" && favoriteIdPattern.test(station.id);
        reportModal.classList.toggle("petrol", Boolean(station && station.category === "petrol"));
        reportStationName.textContent = stationName;
        reportStationOsmId.textContent = isValidOsmId ? station.id : "Unavailable";
        reportOsmLink.hidden = !isValidOsmId;
        if (isValidOsmId) {
            const [elementType, elementId] = station.id.split("/");
            reportOsmLink.href = `https://www.openstreetmap.org/edit?editor=id&${elementType}=${encodeURIComponent(elementId)}`;
        } else {
            reportOsmLink.removeAttribute("href");
        }
        reportIssueButton.disabled = !isValidOsmId;
    };

    const submitStationReport = (event) => {
        event.preventDefault();
        const station = selectedStation;
        const coordinates = station
            ? { latitude: station.latitude, longitude: station.longitude }
            : null;
        if (!station
            || typeof station.id !== "string"
            || !favoriteIdPattern.test(station.id)
            || !["petrol", "ev"].includes(station.category)
            || !isValidCoordinates(coordinates)
            || !isWithinBengaluru(coordinates)) {
            console.error("Station report could not be saved because its OSM identity or Bengaluru coordinates are invalid.");
            setStationReportStatus("This station cannot be reported because its OpenStreetMap details could not be verified.", "error");
            return;
        }

        const issueType = reportIssueType.value;
        if (!stationReportIssueTypes.has(issueType)) {
            setStationReportStatus("Select an issue type before submitting.", "error");
            reportIssueType.focus();
            return;
        }
        const description = reportDescription.value.trim();
        if (description.length > 500) {
            setStationReportStatus("Keep the description to 500 characters or fewer.", "error");
            reportDescription.focus();
            return;
        }

        let reports = [];
        try {
            const storedReports = window.localStorage.getItem(stationReportStorageKey);
            if (storedReports !== null) {
                reports = JSON.parse(storedReports);
                if (!Array.isArray(reports)) {
                    throw new Error("Saved station reports have an unsupported format.");
                }
            }
        } catch (error) {
            console.error("Could not read locally saved station reports:", error);
            setStationReportStatus("Could not read saved reports, so this report was not saved.", "error");
            return;
        }

        const report = {
            stationId: station.id,
            stationName: getStationReportName(station),
            category: station.category,
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            issueType,
            description,
            createdAt: new Date().toISOString()
        };
        try {
            window.localStorage.setItem(
                stationReportStorageKey,
                JSON.stringify([...reports, report])
            );
        } catch (error) {
            console.error("Could not save station report in browser storage:", error);
            setStationReportStatus("Could not save this report in browser storage. Nothing was sent to OpenStreetMap.", "error");
            return;
        }
        stationReportForm.reset();
        setStationReportStatus("Report saved on this device only. It has not been sent to OpenStreetMap.", "success");
    };

    const submitCrowdReport = async (event) => {
        event.preventDefault();
        if (crowdReportIsSubmitting || crowdReportWasSubmitted) return;

        const station = crowdReportStation;
        if (!station || station !== selectedStation) {
            setCrowdReportStatus("The selected station changed. Close this dialog and open it again from the station details.", "error");
            return;
        }

        if (typeof station.id !== "string"
            || !favoriteIdPattern.test(station.id)
            || !["petrol", "ev"].includes(station.category)) {
            setCrowdReportStatus("This station's OpenStreetMap identity could not be verified.", "error");
            return;
        }

        if (!hasAvailableStationName(station)) {
            crowdReportSubmitButton.disabled = true;
            setCrowdReportStatus("This station has no real name listed in OpenStreetMap, so a crowd report cannot be submitted.", "error");
            return;
        }

        const crowdLevel = crowdReportLevel.value;
        if (!["low", "moderate", "high"].includes(crowdLevel)) {
            setCrowdReportStatus("Choose a crowd level before submitting.", "error");
            crowdReportLevel.focus();
            return;
        }

        const waitMinutesInput = crowdReportWaitMinutes.value.trim();
        let waitMinutes;
        if (waitMinutesInput !== "") {
            waitMinutes = Number(waitMinutesInput);
            if (!Number.isInteger(waitMinutes) || waitMinutes < 0 || waitMinutes > 180) {
                setCrowdReportStatus("Enter a whole-number wait time from 0 to 180 minutes, or leave it blank.", "error");
                crowdReportWaitMinutes.focus();
                return;
            }
        }

        const supabaseClient = window.smartPetrolSupabase;
        const authReady = window.smartPetrolSupabaseAuthReady;
        if (!supabaseClient || !authReady || typeof authReady.then !== "function") {
            setCrowdReportStatus("Crowd reports are unavailable because Supabase authentication is not ready.", "error");
            return;
        }

        const report = {
            station_id: station.id,
            station_name: station.name.trim(),
            station_type: station.category,
            crowd_level: crowdLevel
        };
        if (waitMinutesInput !== "") {
            report.wait_minutes = waitMinutes;
        }

        crowdReportIsSubmitting = true;
        crowdReportSubmitButton.disabled = true;
        setCrowdReportStatus("Submitting crowd report...", "");
        try {
            const session = await authReady;
            if (!session || !session.user) {
                throw new Error("Supabase authentication did not provide a valid session.");
            }

            const { error } = await supabaseClient
                .from("crowd_reports")
                .insert(report);
            if (error) {
                throw error;
            }

            crowdReportWasSubmitted = true;
            setCrowdReportStatus("Crowd report submitted successfully. Thank you.", "success");
            void refreshCommunityCrowdReports({ force: true });
        } catch (error) {
            console.error("Could not submit community crowd report:", error);
            setCrowdReportStatus("Could not submit the crowd report. Check your connection and try again.", "error");
        } finally {
            crowdReportIsSubmitting = false;
            crowdReportSubmitButton.disabled = crowdReportWasSubmitted;
        }
    };

    const normalizeRecentlyViewedStation = (record) => {
        if (!record || typeof record !== "object"
            || typeof record.id !== "string"
            || !favoriteIdPattern.test(record.id)
            || !["petrol", "ev"].includes(record.category)) {
            return null;
        }
        const latitude = parseCoordinate(record.latitude);
        const longitude = parseCoordinate(record.longitude);
        if (!isValidCoordinates({ latitude, longitude })
            || !isWithinBengaluru({ latitude, longitude })) {
            return null;
        }
        return {
            id: record.id,
            name: typeof record.name === "string" && record.name.trim()
                ? record.name.trim()
                : record.category === "petrol" ? "Unnamed petrol station" : "Unnamed EV charging station",
            category: record.category,
            address: typeof record.address === "string" && record.address.trim()
                ? record.address.trim()
                : "Address not listed in OpenStreetMap",
            latitude,
            longitude
        };
    };

    const persistRecentlyViewedStations = (nextStations) => {
        const records = nextStations.map((station) => ({
            id: station.id,
            name: station.name,
            category: station.category,
            address: station.address,
            latitude: station.latitude,
            longitude: station.longitude
        }));
        try {
            window.localStorage.setItem(recentlyViewedStorageKey, JSON.stringify(records));
            recentlyViewedSaveFailed = false;
            return true;
        } catch (error) {
            console.error("Could not save recently viewed stations to browser storage:", error);
            recentlyViewedSaveFailed = true;
            return false;
        }
    };

    const renderRecentlyViewed = () => {
        updateStationAnalyticsDashboard();
        recentlyViewedCount.textContent = String(recentlyViewedStations.length);
        recentlyViewedStatus.textContent = recentlyViewedStatusMessage
            || (recentlyViewedLoaded
                ? "Your five most recently opened Bengaluru stations."
                : "Checking saved station history against Bengaluru...");
        recentlyViewedStatus.classList.toggle("is-error", Boolean(recentlyViewedStatusMessage));
        clearRecentlyViewedButton.disabled = recentlyViewedStations.length === 0;
        recentlyViewedList.replaceChildren();

        if (!recentlyViewedLoaded || !recentlyViewedStations.length) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "station-favorites-empty";
            emptyMessage.textContent = recentlyViewedLoaded
                ? recentlyViewedStatusMessage
                    ? "Recently viewed stations are unavailable until browser storage can be read."
                    : "No stations viewed yet. Open a mapped station to add it here."
                : "Loading saved station history...";
            recentlyViewedList.appendChild(emptyMessage);
            return;
        }

        recentlyViewedStations.forEach((station) => {
            const item = document.createElement("li");
            item.className = `station-favorite-card ${station.category}`;
            item.dataset.stationId = station.id;

            const selectButton = document.createElement("button");
            selectButton.className = "station-favorite-select station-recent-select";
            selectButton.type = "button";
            selectButton.setAttribute("aria-label", `Show ${station.name} on map`);
            selectButton.addEventListener("click", () => focusRecentlyViewedStation(station));

            const name = document.createElement("strong");
            name.textContent = station.name;
            const category = document.createElement("span");
            category.className = `station-favorite-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol station" : "EV charging";
            const address = document.createElement("span");
            address.className = "station-favorite-address";
            address.textContent = station.address;
            selectButton.append(name, category, address);
            item.appendChild(selectButton);
            recentlyViewedList.appendChild(item);
        });
    };

    const loadRecentlyViewedStations = () => {
        let stored;
        try {
            stored = window.localStorage.getItem(recentlyViewedStorageKey);
        } catch (error) {
            console.error("Could not load recently viewed stations from browser storage:", error);
            recentlyViewedLoaded = true;
            recentlyViewedLoadFailed = true;
            recentlyViewedStatusMessage = "Browser storage is unavailable; recent views may not persist.";
            renderRecentlyViewed();
            return;
        }

        if (stored === null) {
            recentlyViewedLoaded = true;
            recentlyViewedLoadFailed = false;
            recentlyViewedSaveFailed = false;
            renderRecentlyViewed();
            return;
        }

        let records;
        try {
            records = JSON.parse(stored);
        } catch (error) {
            console.error("Recently viewed station history contains invalid browser data:", error);
            recentlyViewedLoaded = true;
            recentlyViewedLoadFailed = true;
            recentlyViewedStatusMessage = "Saved station history could not be read.";
            renderRecentlyViewed();
            return;
        }
        if (!Array.isArray(records)) {
            recentlyViewedLoaded = true;
            recentlyViewedLoadFailed = true;
            recentlyViewedStatusMessage = "Saved station history has an unsupported format.";
            renderRecentlyViewed();
            return;
        }

        const seen = new Set();
        let ignoredCount = 0;
        recentlyViewedStations = records.reduce((normalized, record) => {
            const station = normalizeRecentlyViewedStation(record);
            if (!station || seen.has(station.id) || normalized.length >= 5) {
                ignoredCount += 1;
                return normalized;
            }
            seen.add(station.id);
            normalized.push(station);
            return normalized;
        }, []);
        recentlyViewedLoaded = true;
        recentlyViewedLoadFailed = false;
        recentlyViewedSaveFailed = false;
        if (ignoredCount) {
            recentlyViewedStatusMessage = `${ignoredCount} invalid, duplicate, out-of-Bengaluru, or older history item${ignoredCount === 1 ? " was" : "s were"} ignored.`;
        }
        renderRecentlyViewed();
    };

    const recordRecentlyViewedStation = (station) => {
        if (!recentlyViewedLoaded) return;
        const snapshot = normalizeRecentlyViewedStation(station);
        if (!snapshot) return;

        const existing = recentlyViewedStations.find((recent) => recent.id === snapshot.id);
        snapshot.marker = station.marker || (existing && existing.marker) || null;
        snapshot.markerClusterGroup = station.markerClusterGroup
            || (existing && existing.markerClusterGroup)
            || null;
        recentlyViewedStations = [
            snapshot,
            ...recentlyViewedStations.filter((recent) => recent.id !== snapshot.id)
        ].slice(0, 5);
        if (persistRecentlyViewedStations(recentlyViewedStations)) {
            recentlyViewedStatusMessage = "";
        } else {
            recentlyViewedStatusMessage = "Could not save recent views. They will remain only until this page is refreshed.";
        }
        renderRecentlyViewed();
    };

    const clearRecentlyViewedHistory = () => {
        if (!recentlyViewedStations.length
            || !window.confirm("Clear all recently viewed stations? This cannot be undone.")) {
            return;
        }
        if (!persistRecentlyViewedStations([])) {
            recentlyViewedStatusMessage = "Could not clear station history from browser storage.";
            renderRecentlyViewed();
            return;
        }
        if (selectedStation && selectedStation.markerClusterGroup === recentlyViewedStationLayer) {
            closeDetailsPanel();
        }
        recentlyViewedStationLayer.clearLayers();
        recentlyViewedStations = [];
        recentlyViewedStatusMessage = "";
        renderRecentlyViewed();
    };

    const favoriteHeartIcon = (isFavorite) => (
        `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="${isFavorite ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    );

    const getFavoriteDistanceLabel = (station) => {
        if (!Number.isFinite(station.distanceKm) || station.distanceKm < 0) return "Distance unavailable";
        const reference = station.distanceReference
            || (station.distanceContext === "route" ? "the planned route" : "");
        return `Approx. ${formatDistance(station.distanceKm)}${reference ? ` from ${reference}` : " away"}`;
    };

    const persistFavoriteStations = (nextFavorites) => {
        const records = nextFavorites.map((station) => ({
            id: station.id,
            category: station.category,
            name: station.name,
            nameAvailable: station.nameAvailable,
            address: station.address,
            latitude: station.latitude,
            longitude: station.longitude,
            distanceKm: Number.isFinite(station.distanceKm) ? station.distanceKm : null,
            distanceContext: station.distanceContext,
            distanceReference: station.distanceReference
        }));
        try {
            window.localStorage.setItem(favoriteStorageKey, JSON.stringify(records));
            favoriteSaveFailed = false;
            return true;
        } catch (error) {
            console.error("Could not save favourite stations to browser storage:", error);
            favoriteSaveFailed = true;
            favoriteStatusMessage = "Changes could not be saved in this browser. Check storage permissions and try again.";
            return false;
        }
    };

    const normalizeFavoriteRecord = (record) => {
        if (!record || typeof record !== "object"
            || typeof record.id !== "string"
            || !favoriteIdPattern.test(record.id)
            || !["petrol", "ev"].includes(record.category)
            || typeof record.name !== "string"
            || !record.name.trim()) {
            return null;
        }
        const latitude = parseCoordinate(record.latitude);
        const longitude = parseCoordinate(record.longitude);
        const coordinates = { latitude, longitude };
        if (!isValidCoordinates(coordinates) || !isWithinBengaluru(coordinates)) return null;

        const distanceKm = typeof record.distanceKm === "number"
            && Number.isFinite(record.distanceKm)
            && record.distanceKm >= 0
            ? record.distanceKm
            : null;
        return {
            id: record.id,
            category: record.category,
            name: record.name.trim(),
            nameAvailable: record.nameAvailable === true,
            address: typeof record.address === "string" && record.address.trim()
                ? record.address.trim()
                : "Address not listed in OpenStreetMap",
            latitude,
            longitude,
            distanceKm,
            distanceContext: record.distanceContext === "route" ? "route" : "search",
            distanceReference: typeof record.distanceReference === "string"
                ? record.distanceReference.trim()
                : ""
        };
    };

    const renderFavorites = () => {
        updateStationAnalyticsDashboard();
        favoritesCount.textContent = String(favoriteStations.length);
        favoritesStatus.textContent = favoriteStatusMessage;
        favoritesList.replaceChildren();

        if (!favoritesLoaded) {
            const message = document.createElement("li");
            message.className = "station-favorites-empty";
            message.textContent = favoriteLoadFailed
                ? "Saved favourites could not be verified against Bengaluru."
                : "Verifying saved favourites against Bengaluru...";
            favoritesList.appendChild(message);
            return;
        }

        if (favoriteLoadFailed) {
            const message = document.createElement("li");
            message.className = "station-favorites-empty";
            message.textContent = "Saved favourites could not be read from browser storage.";
            favoritesList.appendChild(message);
            return;
        }

        if (!favoriteStations.length) {
            const message = document.createElement("li");
            message.className = "station-favorites-empty";
            message.textContent = "No favourites saved yet. Tap the heart on a station to keep it here.";
            favoritesList.appendChild(message);
            return;
        }

        favoriteStations.forEach((station) => {
            const item = document.createElement("li");
            item.className = `station-favorite-card ${station.category}`;
            item.dataset.stationId = station.id;

            const selectButton = document.createElement("button");
            selectButton.className = "station-favorite-select";
            selectButton.type = "button";
            selectButton.setAttribute("aria-label", `Show ${station.name} on map`);
            selectButton.addEventListener("click", () => focusFavoriteStation(station));

            const name = document.createElement("strong");
            name.textContent = station.name;
            const category = document.createElement("span");
            category.className = `station-favorite-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol station" : "EV charging";
            const address = document.createElement("span");
            address.className = "station-favorite-address";
            address.textContent = station.address;
            const distance = document.createElement("span");
            distance.className = "station-favorite-distance";
            distance.textContent = getFavoriteDistanceLabel(station);

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
            selectButton.append(name, category, crowdBadge.firstElementChild || crowdBadge, address, distance);

            const actions = document.createElement("div");
            actions.className = "station-favorite-actions";
            const directions = document.createElement("button");
            directions.className = "station-favorite-directions";
            directions.type = "button";
            directions.textContent = "Get directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));
            actions.append(directions, createFavoriteButton(station, "station-favorite-toggle station-favorite-remove"));

            item.append(selectButton, actions);
            favoritesList.appendChild(item);
        });
        syncFavoriteButtons();
    };

    const reportFavoriteLoadFailure = (message, error) => {
        if (error) console.error("Could not load favourite stations from browser storage:", error);
        favoriteLoadFailed = true;
        favoriteSaveFailed = false;
        favoriteStatusMessage = message;
        renderFavorites();
    };

    const loadFavoriteStations = () => {
        let stored;
        try {
            stored = window.localStorage.getItem(favoriteStorageKey);
        } catch (error) {
            reportFavoriteLoadFailure("Browser storage is unavailable, so saved favourites could not be loaded.", error);
            return;
        }

        if (stored === null) {
            favoritesLoaded = true;
            favoriteLoadFailed = false;
            favoriteSaveFailed = false;
            renderFavorites();
            return;
        }

        let records;
        try {
            records = JSON.parse(stored);
        } catch (error) {
            reportFavoriteLoadFailure("Saved favourites contain invalid browser data and could not be loaded.", error);
            return;
        }
        if (!Array.isArray(records)) {
            reportFavoriteLoadFailure("Saved favourites have an unsupported browser-data format.");
            return;
        }

        const seen = new Set();
        let ignoredCount = 0;
        favoriteStations = records.reduce((normalized, record) => {
            const station = normalizeFavoriteRecord(record);
            if (!station || seen.has(station.id)) {
                ignoredCount += 1;
                return normalized;
            }
            seen.add(station.id);
            normalized.push(station);
            return normalized;
        }, []);
        favoritesLoaded = true;
        favoriteLoadFailed = false;
        favoriteSaveFailed = false;
        if (ignoredCount) {
            favoriteStatusMessage = `${ignoredCount} invalid, duplicate, or out-of-Bengaluru saved station${ignoredCount === 1 ? " was" : "s were"} ignored.`;
            if (persistFavoriteStations(favoriteStations)) favoriteStatusMessage = "";
        }
        renderFavorites();
    };

    const snapshotFavoriteStation = (station) => {
        if (!station
            || typeof station.id !== "string"
            || !favoriteIdPattern.test(station.id)
            || !["petrol", "ev"].includes(station.category)
            || !isWithinBengaluru({ latitude: station.latitude, longitude: station.longitude })) {
            return null;
        }
        return {
            id: station.id,
            category: station.category,
            name: station.name,
            nameAvailable: station.nameAvailable === true,
            address: station.address,
            latitude: station.latitude,
            longitude: station.longitude,
            distanceKm: Number.isFinite(station.distanceKm) ? station.distanceKm : null,
            distanceContext: station.distanceContext === "route" ? "route" : "search",
            distanceReference: station.distanceReference
                || (station.distanceContext === "route" ? "the planned route" : "")
        };
    };

    const setFavoriteButtonState = (button, stationId, stationName) => {
        if (!stationId) {
            button.disabled = true;
            button.setAttribute("aria-pressed", "false");
            button.setAttribute("aria-label", "Save station to favourites");
            button.innerHTML = favoriteHeartIcon(false);
            return;
        }
        const isFavorite = favoriteStations.some((favorite) => favorite.id === stationId);
        const name = stationName || stationId;
        button.disabled = false;
        button.classList.toggle("is-favorite", isFavorite);
        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute("aria-label", `${isFavorite ? "Remove" : "Save"} ${name} ${isFavorite ? "from" : "to"} favourites`);
        button.title = `${isFavorite ? "Remove" : "Save"} ${name} ${isFavorite ? "from" : "to"} favourites`;
        button.innerHTML = favoriteHeartIcon(isFavorite);
    };

    const syncFavoriteButtons = () => {
        document.querySelectorAll("[data-favorite-toggle]").forEach((button) => {
            setFavoriteButtonState(button, button.dataset.stationId, button.dataset.stationName);
        });
    };

    const clearDetailsFavoriteButton = () => {
        detailsFavoriteButton.dataset.stationId = "";
        detailsFavoriteButton.dataset.stationName = "";
        setFavoriteButtonState(detailsFavoriteButton, "", "");
    };

    const createFavoriteButton = (station, className = "station-favorite-toggle") => {
        const button = document.createElement("button");
        button.className = className;
        button.type = "button";
        button.dataset.favoriteToggle = "true";
        button.dataset.stationId = station.id;
        button.dataset.stationName = station.name;
        button.addEventListener("click", () => toggleStationFavorite(station));
        setFavoriteButtonState(button, station.id, station.name);
        return button;
    };

    const toggleStationFavorite = (station) => {
        if (!favoritesLoaded || favoriteLoadFailed) {
            favoriteStatusMessage = "Favourites cannot be changed until browser storage and the Bengaluru boundary can be verified.";
            renderFavorites();
            return;
        }
        const snapshot = snapshotFavoriteStation(station);
        if (!snapshot) {
            favoriteStatusMessage = "This station cannot be saved because its OpenStreetMap ID or Bengaluru coordinates are invalid.";
            renderFavorites();
            return;
        }
        const currentIndex = favoriteStations.findIndex((favorite) => favorite.id === snapshot.id);
        const nextFavorites = [...favoriteStations];
        const removedFavorite = currentIndex === -1 ? null : nextFavorites.splice(currentIndex, 1)[0];
        if (!removedFavorite) nextFavorites.push(snapshot);
        if (!persistFavoriteStations(nextFavorites)) {
            renderFavorites();
            return;
        }
        favoriteStations = nextFavorites;
        favoriteStatusMessage = "";
        if (removedFavorite && removedFavorite.marker
            && selectedStation !== removedFavorite
            && favoriteStationLayer.hasLayer(removedFavorite.marker)) {
            favoriteStationLayer.removeLayer(removedFavorite.marker);
            removedFavorite.marker = null;
        }
        renderFavorites();
        syncFavoriteButtons();
    };

    const updateFavoriteDistances = (origin, locationLabel) => {
        if (!favoritesLoaded || !isValidCoordinates(origin)) return;
        const nextFavorites = favoriteStations.map((favorite) => {
            const distanceKm = haversineDistanceKm(origin, favorite);
            return Number.isFinite(distanceKm)
                ? { ...favorite, distanceKm, distanceContext: "search", distanceReference: locationLabel }
                : favorite;
        });
        if (nextFavorites.every((favorite, index) => (
            favorite.distanceKm === favoriteStations[index].distanceKm
            && favorite.distanceReference === favoriteStations[index].distanceReference
        ))) return;
        if (!persistFavoriteStations(nextFavorites)) {
            renderFavorites();
            return;
        }
        favoriteStations = nextFavorites;
        renderFavorites();
    };

    const focusFavoriteStation = (favorite) => {
        const activeStation = [...stations, ...routeStations, ...recentlyViewedStations].find((station) => (
            station.id === favorite.id
            && station.marker
            && station.markerClusterGroup
            && station.markerClusterGroup.hasLayer(station.marker)
        ));
        if (activeStation) {
            if (favorite.marker && favoriteStationLayer.hasLayer(favorite.marker)) {
                favoriteStationLayer.removeLayer(favorite.marker);
                favorite.marker = null;
            }
            selectStation(activeStation);
            return;
        }

        if (!favorite.marker || !favoriteStationLayer.hasLayer(favorite.marker)) {
            favorite.marker = L.marker([favorite.latitude, favorite.longitude], {
                icon: createStationMarkerIcon(favorite),
                title: favorite.name
            }).bindPopup(() => createPopup(favorite));
            favorite.marker.stationCategory = favorite.category;
            favorite.marker.station = favorite;
            favorite.markerClusterGroup = favoriteStationLayer;
            favorite.marker.on("add", () => {
                if (selectedStation === favorite) setStationMarkerSelected(favorite, true);
            });
            favoriteStationLayer.addLayer(favorite.marker);
            favorite.marker.on("click", () => selectStation(favorite));
        }
        selectStation(favorite);
    };

    const focusRecentlyViewedStation = (station) => {
        const activeStation = [...stations, ...routeStations, ...favoriteStations].find((candidate) => (
            candidate.id === station.id
            && candidate.marker
            && candidate.markerClusterGroup
            && candidate.markerClusterGroup.hasLayer(candidate.marker)
        ));
        if (activeStation) {
            selectStation(activeStation);
            return;
        }

        const hasVisibleMarker = station.marker
            && station.markerClusterGroup
            && station.markerClusterGroup.hasLayer(station.marker);
        if (!hasVisibleMarker) {
            station.marker = L.marker([station.latitude, station.longitude], {
                icon: createStationMarkerIcon(station),
                title: station.name
            }).bindPopup(() => createPopup(station));
            station.marker.stationCategory = station.category;
            station.marker.station = station;
            station.markerClusterGroup = recentlyViewedStationLayer;
            station.marker.on("add", () => {
                if (selectedStation === station) setStationMarkerSelected(station, true);
            });
            recentlyViewedStationLayer.addLayer(station.marker);
            station.marker.on("click", () => selectStation(station));
        }
        selectStation(station);
    };

    const removeFavoriteMarkersWithCurrentStation = (currentStations) => {
        const currentIds = new Set(currentStations.map((station) => station.id));
        favoriteStations.forEach((favorite) => {
            if (currentIds.has(favorite.id)
                && favorite.marker
                && favoriteStationLayer.hasLayer(favorite.marker)) {
                favoriteStationLayer.removeLayer(favorite.marker);
                favorite.marker = null;
            }
        });
    };

    const removeRecentlyViewedMarkersWithCurrentStation = (currentStations) => {
        const currentIds = new Set(currentStations.map((station) => station.id));
        recentlyViewedStations.forEach((recent) => {
            if (currentIds.has(recent.id)
                && recent.marker
                && recentlyViewedStationLayer.hasLayer(recent.marker)) {
                recentlyViewedStationLayer.removeLayer(recent.marker);
                recent.marker = null;
                recent.markerClusterGroup = null;
            }
        });
    };

    const renderStationCards = (visibleStations) => {
        stationGrid.replaceChildren();
        visibleStations.forEach((station) => {
            const card = document.createElement("article");
            card.className = "station-card";
            card.dataset.category = station.category;
            card.dataset.stationId = station.id;

            const statusBar = document.createElement("div");
            statusBar.className = `card-status-bar ${station.category === "petrol" ? "petrol-bar" : "ev-bar"}`;

            const top = document.createElement("div");
            top.className = "card-top";
            const badge = document.createElement("span");
            badge.className = `station-badge ${station.category === "petrol" ? "petrol-badge" : "ev-badge"}`;
            badge.textContent = station.category === "petrol" ? "Petrol station" : "EV charging";
            const distance = document.createElement("span");
            distance.className = "station-dist";
            distance.textContent = `Approx. ${formatDistance(station.distanceKm)} away`;

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
            top.append(badge, crowdBadge.firstElementChild || crowdBadge, distance);

            const selectButton = document.createElement("button");
            selectButton.className = "station-card-select";
            selectButton.type = "button";
            selectButton.textContent = station.name;
            selectButton.addEventListener("click", () => selectStation(station));

            const address = document.createElement("p");
            address.className = "station-address";
            address.textContent = station.address;

            const footer = document.createElement("div");
            footer.className = "card-footer";
            const directions = document.createElement("button");
            directions.className = "discovery-result-directions";
            directions.type = "button";
            directions.textContent = "Get directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));
            footer.append(
                directions,
                createCompareButton(station),
                createFavoriteButton(station, "station-favorite-toggle station-card-favorite")
            );

            card.append(statusBar, top, selectButton, address, footer);
            stationGrid.appendChild(card);
        });
    };

    const renderResults = () => {
        if (!hasStationResponse) return;
        scheduleScrollTriggerRefresh();
        const previousPositions = new Map();
        [stationGrid, resultsElement].forEach((list) => {
            Array.from(list.children).forEach((item) => {
                if (item.dataset.stationId) previousPositions.set(`${list.id}/${item.dataset.stationId}`, item.getBoundingClientRect());
            });
        });
        const visibleStations = stations.filter((station) => (
            activeFilter === "all" || station.category === activeFilter
        ));
        petrolCountElement.textContent = String(stations.filter((station) => station.category === "petrol").length);
        evCountElement.textContent = String(stations.filter((station) => station.category === "ev").length);
        categoryCounts.hidden = false;
        visibleStations.sort((first, second) => {
            const distanceOrder = first.distanceKm - second.distanceKm;
            return (sortSelect && sortSelect.value === "farthest") ? -distanceOrder : distanceOrder;
        });
        markerLayer.clearLayers();
        resultsElement.replaceChildren();
        countElement.textContent = String(visibleStations.length);
        renderStationCards(visibleStations);
        if (selectedStation && !visibleStations.includes(selectedStation)) {
            selectedStation = null;
            detailsPanel.hidden = true;
            clearDetailsFavoriteButton();
        }

        visibleStations.forEach((station) => {
            station.marker = L.marker([station.latitude, station.longitude], {
                icon: createStationMarkerIcon(station),
                title: station.name
            }).bindPopup(() => createPopup(station));
            station.marker.stationCategory = station.category;
            station.marker.station = station;
            station.markerClusterGroup = markerLayer;
            station.marker.on("add", () => {
                if (selectedStation === station) setStationMarkerSelected(station, true);
            });
            markerLayer.addLayer(station.marker);
            station.marker.on("click", () => selectStation(station));

            const item = document.createElement("li");
            item.className = "discovery-result";
            item.dataset.stationId = station.id;

            const detailsButton = document.createElement("button");
            detailsButton.type = "button";
            detailsButton.className = "discovery-result-main";
            detailsButton.setAttribute("aria-label", `Show ${station.name} on map`);
            detailsButton.addEventListener("click", () => selectStation(station));

            const name = document.createElement("strong");
            name.textContent = station.name;
            detailsButton.appendChild(name);

            const category = document.createElement("span");
            category.className = `discovery-result-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol" : "EV charging";
            detailsButton.appendChild(category);

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);
            detailsButton.appendChild(crowdBadge.firstElementChild || crowdBadge);

            const address = document.createElement("span");
            address.className = "discovery-result-address";
            address.textContent = station.address;
            detailsButton.appendChild(address);

            const distance = document.createElement("span");
            distance.className = "discovery-result-distance";
            distance.textContent = `Approx. ${formatDistance(station.distanceKm)}`;

            const directions = document.createElement("button");
            directions.className = "discovery-result-directions";
            directions.type = "button";
            directions.textContent = "Directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));

            const compareButton = createCompareButton(station);
            compareButton.classList.add("discovery-result-compare");
            const actions = document.createElement("div");
            actions.className = "discovery-result-actions";
            actions.append(
                compareButton,
                createFavoriteButton(station, "station-favorite-toggle discovery-result-favorite")
            );
            item.append(detailsButton, distance, directions, actions);
            resultsElement.appendChild(item);
        });

        if (visibleStations.length === 0) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "discovery-status";
            const categoryLabel = activeFilter === "petrol"
                ? "petrol"
                : activeFilter === "ev" ? "EV charging" : "petrol or EV charging";
            const locationLabel = lastStationSearch
                ? lastStationSearch.locationLabel
                : "this Bengaluru area";
            const locationScope = lastStationSearch && lastStationSearch.localityName
                ? `in ${locationLabel}, Bengaluru`
                : `near ${locationLabel} in Bengaluru`;
            emptyMessage.textContent = `No ${categoryLabel} stations are mapped ${locationScope}. OpenStreetMap coverage may be incomplete.`;
            resultsElement.appendChild(emptyMessage);
            setFeedStatus(emptyMessage.textContent, "");
        } else {
            const sortLabel = sortSelect && sortSelect.value === "farthest" ? "farthest" : "nearest";
            setFeedStatus(`${visibleStations.length} mapped station${visibleStations.length === 1 ? "" : "s"} shown, sorted by ${sortLabel} first.`, "");
        }

        const reducedMotion = window.matchMedia
            && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reducedMotion && typeof Element.prototype.animate === "function") {
            [stationGrid, resultsElement].forEach((list) => {
                Array.from(list.children).forEach((item, index) => {
                    if (!item.dataset.stationId) return;
                    const previous = previousPositions.get(`${list.id}/${item.dataset.stationId}`);
                    const current = item.getBoundingClientRect();
                    const x = previous ? previous.left - current.left : 0;
                    const y = previous ? previous.top - current.top : 8;
                    if (x || y || !previous) {
                        item.animate([
                            { opacity: previous ? 0.72 : 0, transform: `translate(${x}px, ${y}px)` },
                            { opacity: 1, transform: "translate(0, 0)" }
                        ], {
                            duration: 260,
                            delay: Math.min(index * 18, 180),
                            easing: "cubic-bezier(0.2, 0.75, 0.25, 1)"
                        });
                    }
                });
            });
        }
        updateStationAnalyticsDashboard();
        syncCompareButtons();
    };

    const updateStationAnalyticsDashboard = (manualRefresh = false) => {
        if (!analyticsStatus) return;
        const petrolCount = stations.filter((station) => station.category === "petrol").length;
        const evCount = stations.filter((station) => station.category === "ev").length;
        const totalCount = petrolCount + evCount;
        const mapCount = stations.filter((station) => (
            activeFilter === "all" || station.category === activeFilter
        )).length;
        const displayedValue = hasStationResponse ? String(mapCount) : "—";
        const datasetValue = hasStationResponse ? String(totalCount) : "—";

        analyticsPetrolTotal.textContent = hasStationResponse ? String(petrolCount) : "—";
        analyticsEvTotal.textContent = hasStationResponse ? String(evCount) : "—";
        analyticsMapTotal.textContent = displayedValue;
        analyticsFavoritesTotal.textContent = !favoritesLoaded
            ? "—"
            : favoriteLoadFailed || favoriteSaveFailed ? "Unavailable" : String(favoriteStations.length);
        analyticsRecentTotal.textContent = !recentlyViewedLoaded
            ? "—"
            : recentlyViewedLoadFailed || recentlyViewedSaveFailed
                ? "Unavailable"
                : String(recentlyViewedStations.length);

        analyticsDonutTotal.textContent = datasetValue;
        analyticsDonutPetrol.textContent = hasStationResponse ? String(petrolCount) : "—";
        analyticsDonutEv.textContent = hasStationResponse ? String(evCount) : "—";
        analyticsDonut.style.setProperty(
            "--petrol-share",
            totalCount ? `${(petrolCount / totalCount) * 100}%` : "0%"
        );
        analyticsDonut.classList.toggle("is-empty", !hasStationResponse || totalCount === 0);
        analyticsDonut.setAttribute(
            "aria-label",
            hasStationResponse
                ? `Loaded station distribution: ${petrolCount} petrol and ${evCount} EV charging stations`
                : "Station category distribution not available"
        );

        if (!hasStationResponse) {
            analyticsAreaLabel.textContent = "No successful Bengaluru search yet.";
            analyticsAreaPetrol.textContent = "—";
            analyticsAreaEv.textContent = "—";
            analyticsAreaPetrolBar.style.width = "0%";
            analyticsAreaEvBar.style.width = "0%";
            analyticsStatus.textContent = manualRefresh
                ? "No station data is available to refresh yet. Search a Bengaluru locality first."
                : "No station data has been retrieved yet. Search a Bengaluru locality to populate analytics.";
            return;
        }

        const searchLabel = analyticsSearchContext
            ? analyticsSearchContext.label
            : "the current Bengaluru search area";
        analyticsAreaLabel.textContent = `${searchLabel}. Counts are from this successful search only.`;
        analyticsAreaPetrol.textContent = String(petrolCount);
        analyticsAreaEv.textContent = String(evCount);
        analyticsAreaPetrolBar.style.width = totalCount ? `${(petrolCount / totalCount) * 100}%` : "0%";
        analyticsAreaEvBar.style.width = totalCount ? `${(evCount / totalCount) * 100}%` : "0%";

        const dataSummary = totalCount
            ? `${totalCount} OpenStreetMap station records are loaded for ${searchLabel}.`
            : `The successful OpenStreetMap search for ${searchLabel} returned no station records.`;
        analyticsStatus.textContent = manualRefresh
            ? `Analytics refreshed from the current search results and saved local station records. ${dataSummary}`
            : dataSummary;
    };

    const renderRecommendations = () => {
        recommendationList.replaceChildren();
        const categoryOrder = activeRecommendationFilter === "all"
            ? ["petrol", "ev"]
            : [activeRecommendationFilter];
        const recommendations = categoryOrder.flatMap((category) => stations
            .filter((station) => (
                station.category === category
                && isValidCoordinates({ latitude: station.latitude, longitude: station.longitude })
                && isWithinBengaluru({ latitude: station.latitude, longitude: station.longitude })
            ))
            .map((station) => ({
                station,
                distanceKm: haversineDistanceKm(recommendationOrigin, station)
            }))
            .filter((entry) => Number.isFinite(entry.distanceKm))
            .sort((first, second) => first.distanceKm - second.distanceKm)
            .slice(0, 3));

        if (!recommendations.length) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "station-recommendations-empty";
            if (!recommendationOrigin) {
                emptyMessage.textContent = "Choose your location or a Bengaluru locality to see distance-based station recommendations.";
            } else if (activeRecommendationFilter === "petrol") {
                emptyMessage.textContent = `No mapped petrol stations were found in this search area near ${recommendationLocationLabel}. Try another Bengaluru locality.`;
            } else if (activeRecommendationFilter === "ev") {
                emptyMessage.textContent = `No mapped EV charging stations were found in this search area near ${recommendationLocationLabel}. Try another Bengaluru locality.`;
            } else {
                emptyMessage.textContent = `No mapped petrol or EV charging stations were found near ${recommendationLocationLabel}. Try another Bengaluru locality.`;
            }
            recommendationList.appendChild(emptyMessage);
            return;
        }

        recommendations.forEach(({ station, distanceKm }) => {
            const item = document.createElement("li");
            item.className = `station-recommendation-card ${station.category}`;
            item.dataset.stationId = station.id;

            const category = document.createElement("span");
            category.className = `station-recommendation-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol station" : "EV charging station";

            const name = document.createElement("h4");
            name.textContent = station.name;

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);

            const address = document.createElement("p");
            address.className = "station-recommendation-address";
            address.textContent = station.address;

            const distance = document.createElement("p");
            distance.className = "station-recommendation-distance";
            distance.textContent = `${distanceKm.toFixed(2)} km straight-line from ${recommendationLocationLabel}`;

            const actions = document.createElement("div");
            actions.className = "station-recommendation-actions";
            const viewOnMap = document.createElement("button");
            viewOnMap.type = "button";
            viewOnMap.className = "station-recommendation-view";
            viewOnMap.textContent = "View on map";
            viewOnMap.setAttribute("aria-label", `View ${station.name} on map`);
            viewOnMap.addEventListener("click", () => {
                if (activeFilter !== station.category) {
                    activeFilter = station.category;
                    mapFilters.forEach((button) => {
                        const isActive = button.dataset.discoveryFilter === activeFilter;
                        button.classList.toggle("is-active", isActive);
                        button.setAttribute("aria-pressed", String(isActive));
                    });
                    stationPills.forEach((pill) => {
                        const isActive = pill.dataset.filter === activeFilter;
                        pill.classList.toggle("active", isActive);
                        pill.setAttribute("aria-pressed", String(isActive));
                    });
                    renderResults();
                }
                selectStation(station);
            });

            const directions = document.createElement("button");
            directions.className = "station-recommendation-directions";
            directions.type = "button";
            directions.textContent = "Get directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));

            actions.append(viewOnMap, directions);
            item.append(category, name, crowdBadge.firstElementChild || crowdBadge, address, distance, actions);
            recommendationList.appendChild(item);
        });
    };
    renderRecommendations();

    const normalizeStations = (elements, origin, localityArea) => {
        if (!Array.isArray(elements) || !isValidCoordinates(origin)) return [];
        const seen = new Set();
        return elements.reduce((normalized, element) => {
            if (!element || typeof element !== "object") return normalized;
            const tags = element.tags && typeof element.tags === "object" ? element.tags : {};
            const category = tags.amenity === "fuel"
                ? "petrol"
                : tags.amenity === "charging_station" ? "ev" : null;
            const coordinates = element.center && typeof element.center === "object" ? element.center : element;
            const latitude = parseCoordinate(coordinates.lat);
            const longitude = parseCoordinate(coordinates.lon);
            const key = `${element.type}/${element.id}`;
            const stationName = tags.name || tags.brand || tags.operator;

            if (!category
                || !isValidCoordinates({ latitude, longitude })
                || !isWithinBengaluru({ latitude, longitude })
                || (localityArea && !isWithinLocalityArea({ latitude, longitude }, localityArea))
                || seen.has(key)) {
                return normalized;
            }
            const distanceKm = haversineDistanceKm(origin, { latitude, longitude });
            if (!Number.isFinite(distanceKm)) return normalized;
            seen.add(key);

            normalized.push({
                id: key,
                category,
                name: stationName
                    || (category === "petrol" ? "Unnamed petrol station" : "Unnamed EV charging station"),
                nameAvailable: Boolean(stationName),
                address: getAddress(tags),
                latitude,
                longitude,
                distanceKm
            });
            return normalized;
        }, []).sort((first, second) => first.distanceKm - second.distanceKm);
    };

    const fetchNearbyStations = async (coordinates, locationLabel, searchId, localityArea, forceRefresh = false) => {
        if (searchId !== activeSearchId) return;
        if (!isValidCoordinates(coordinates)) {
            const message = "Location coordinates are invalid. Please choose another location.";
            setStatus(message, "error");
            setFeedStatus(message, "error");
            setStationDataFetchFailure(forceRefresh);
            return;
        }
        if (!isWithinBengaluru(coordinates)) {
            const message = "This location is outside Bengaluru, Karnataka. Search a Bengaluru locality or use your location within the city.";
            setStatus(message, "error");
            setFeedStatus(message, "error");
            setStationDataFetchFailure(forceRefresh);
            return;
        }
        updateFavoriteDistances(coordinates, locationLabel);
        comparedStations.forEach((station) => {
            station.distanceKm = haversineDistanceKm(coordinates, station);
        });
        renderComparisonPanel();
        overpassController = new AbortController();
        const controller = overpassController;
        const categorySearches = [
            { amenity: "fuel", label: "Petrol", category: "petrol" },
            { amenity: "charging_station", label: "EV", category: "ev" }
        ];

        lastStationSearch = {
            coordinates,
            locationLabel,
            localityName: localityArea ? locationLabel : null,
            localityArea: localityArea || null
        };
        refreshStationsButton.disabled = isStationRefreshInProgress;
        const locationScope = localityArea
            ? `in ${locationLabel}, Bengaluru`
            : `near ${locationLabel} in Bengaluru`;
        setStatus(`Searching OpenStreetMap ${locationScope}, Karnataka...`, "loading");
        setFeedStatus(`Loading mapped stations ${localityArea ? "in" : "near"} ${locationLabel}...`, "loading");
        setStationDataFreshness(
            forceRefresh ? "Refreshing station data from OpenStreetMap..." : "Fetching station data from OpenStreetMap...",
            "loading"
        );
        map.setView([coordinates.latitude, coordinates.longitude], localityArea ? 14 : 13);
        searchLocationLayer.clearLayers();
        L.circleMarker([coordinates.latitude, coordinates.longitude], {
            radius: 6,
            color: "#f7fbff",
            weight: 2,
            fillColor: "#63a9ff",
            fillOpacity: 1
        }).bindTooltip("Search location").addTo(searchLocationLayer);

        try {
            const responses = await Promise.allSettled(categorySearches.map(async (categorySearch) => {
                const query = buildStationQuery(categorySearch.amenity, coordinates, localityArea);
                const result = await fetchOverpassData(
                    query,
                    () => {
                        if (searchId !== activeSearchId) return;
                        setStatus(`OpenStreetMap is busy. Retrying the ${categorySearch.label} search on a backup server...`, "loading");
                        setFeedStatus(`Retrying the ${categorySearch.label} station search on a backup server...`, "loading");
                    },
                    { forceRefresh },
                    controller.signal
                );
                return {
                    label: categorySearch.label,
                    category: categorySearch.category,
                    data: result.data,
                    source: result.source,
                    fetchedAt: result.fetchedAt
                };
            }));
            if (searchId !== activeSearchId) return;

            const failedSearches = responses.reduce((failed, response, index) => {
                if (response.status === "rejected") {
                    failed.push({
                        label: categorySearches[index].label,
                        category: categorySearches[index].category,
                        error: response.reason
                    });
                }
                return failed;
            }, []);
            const successfulCategoryResults = responses
                .filter((response) => response.status === "fulfilled")
                .map((response) => response.value);
            successfulCategoryResults.forEach((result) => {
                const categoryStations = normalizeStations(result.data.elements, coordinates, localityArea)
                    .filter((station) => station.category === result.category);
                categoryStations.forEach((station) => {
                    station.distanceContext = "search";
                    station.distanceReference = locationLabel;
                });
                stationCategoryResults[result.category] = {
                    stations: categoryStations,
                    source: result.source,
                    fetchedAt: result.fetchedAt,
                    locationLabel
                };
            });

            if (successfulCategoryResults.length) {
                const uniqueStations = new Map();
                ["petrol", "ev"].forEach((category) => {
                    const categoryResult = stationCategoryResults[category];
                    if (!categoryResult) return;
                    categoryResult.stations.forEach((station) => {
                        uniqueStations.set(station.id, station);
                    });
                });
                stations = Array.from(uniqueStations.values());
                recommendationOrigin = coordinates;
                recommendationLocationLabel = locationLabel;
                removeRecentlyViewedMarkersWithCurrentStation(stations);
                removeFavoriteMarkersWithCurrentStation(stations);
                hasStationResponse = true;
                analyticsSearchContext = {
                    label: localityArea
                        ? `${locationLabel}, Bengaluru`
                        : `Near ${locationLabel} in Bengaluru (10 km search radius)`
                };
                renderResults();
                renderRecommendations();
            }
            updateStationDataTransparency(successfulCategoryResults, failedSearches);

            if (failedSearches.length) {
                const failureSummary = failedSearches.length === categorySearches.length
                    ? `${failedSearches.map((failure) => failure.label).join(" and ")} station searches failed.`
                    : `${failedSearches.map((failure) => failure.label).join(" and ")} station search failed.`;
                const categoryOutcomes = failedSearches.map((failure) => (
                    stationCategoryResults[failure.category]
                        ? `Previously loaded ${failure.label} results from ${stationCategoryResults[failure.category].locationLabel || "an earlier search"} remain visible and were not updated.`
                        : `No previous ${failure.label} results are available.`
                ));
                const successfulCategoryMessages = successfulCategoryResults.map((result) => (
                    result.source === "cache"
                        ? `${result.label} results loaded from the 5-minute cache.`
                        : `${result.label} results freshly fetched from OpenStreetMap.`
                ));
                const failureDetails = Array.from(new Set(
                    failedSearches.map((failure) => getOverpassErrorMessage(failure.error))
                )).join(" ");
                const errorMessage = [
                    failureSummary,
                    ...successfulCategoryMessages,
                    ...categoryOutcomes,
                    failureDetails
                ].join(" ");
                failedSearches.forEach((failure) => {
                    const error = failure.error || {};
                    console.error(
                        `OpenStreetMap ${failure.label} station search failed (${error.code || "unknown"}${error.status ? `, HTTP ${error.status}` : ""}${error.endpoint ? `, ${error.endpoint}` : ""}): ${error.message || "No additional error details."}`,
                        error
                    );
                });
                setStatus(errorMessage, "error");
                setFeedStatus(errorMessage, "error");
                if (retryButton) retryButton.hidden = false;
                return;
            }

            const resultLocation = localityArea
                ? `in ${locationLabel}, Bengaluru`
                : `near ${locationLabel} in Bengaluru`;
            if (stations.length) {
                setStatus(`${stations.length} mapped stations found ${resultLocation}. OpenStreetMap coverage may be incomplete.`, "");
            } else {
                setStatus(`No petrol or EV charging stations are mapped ${resultLocation}. Try another locality; OpenStreetMap coverage may be incomplete.`, "");
            }
            if (retryButton) retryButton.hidden = true;
        } catch (error) {
            if (searchId !== activeSearchId || (error && error.name === "AbortError")) return;
            console.error("OpenStreetMap station search failed:", error);
            const errorMessage = `${getOverpassErrorMessage(error)} Previously loaded station markers are still shown.`;
            setStatus(errorMessage, "error");
            setFeedStatus(errorMessage, "error");
            setStationDataFetchFailure(forceRefresh);
            if (retryButton) retryButton.hidden = false;
        }
    };

    const geocodeLocation = async (query, searchId, selectedLocality) => {
        geocodeController = new AbortController();
        const controller = geocodeController;
        const params = new URLSearchParams({
            format: "jsonv2",
            limit: "5",
            addressdetails: "1",
            polygon_geojson: "1",
            q: `${query}, Bengaluru, Karnataka, India`,
            viewbox: `${bengaluruBoundary.bounds.west},${bengaluruBoundary.bounds.north},${bengaluruBoundary.bounds.east},${bengaluruBoundary.bounds.south}`,
            bounded: "1"
        });
        const requestUrl = `${nominatimEndpoint}?${params}`;

        setStatus(`Looking up ${query}...`, "loading");
        setFeedStatus(`Looking up ${query} within Bengaluru on OpenStreetMap...`, "loading");
        try {
            const matches = await requestNominatim(requestUrl, controller.signal);
            if (searchId !== activeSearchId) return;
            if (!Array.isArray(matches) || !matches.length) {
                const retainedLocations = Array.from(new Set(
                    ["petrol", "ev"]
                        .map((category) => stationCategoryResults[category])
                        .filter((result) => result && result.stations.length > 0)
                        .map((result) => result.locationLabel)
                        .filter(Boolean)
                ));
                const retainedResultsMessage = stations.length
                    ? ` Previously loaded station results${retainedLocations.length ? ` from ${retainedLocations.join(", ")}` : ""} remain visible; they are not results for this search.`
                    : "";
                const message = `No matching locality was found within Bengaluru, Karnataka for "${query}". Choose a Bengaluru locality and try again.${retainedResultsMessage}`;
                setStatus(message, "error");
                setFeedStatus(message, "error");
                return;
            }

            const matchingCandidates = matches.filter((candidate) => {
                if (!candidate || typeof candidate !== "object") return false;
                const candidateCoordinates = {
                    latitude: parseCoordinate(candidate.lat),
                    longitude: parseCoordinate(candidate.lon)
                };
                return isWithinBengaluru(candidateCoordinates);
            });
            const normalizePlaceName = (value) => String(value || "")
                .toLocaleLowerCase()
                .replace(/[^a-z0-9]/g, "");
            const localityTypes = ["suburb", "neighbourhood", "quarter", "locality", "town", "village", "hamlet"];
            const requestedLocality = normalizePlaceName(query);
            const localityMatch = matchingCandidates.find((candidate) => {
                if (!localityTypes.includes(candidate.addresstype)) return false;
                const address = candidate.address || {};
                const localityNames = [
                    candidate.name,
                    address.suburb,
                    address.neighbourhood,
                    address.quarter,
                    address.locality,
                    address.town,
                    address.village
                ];
                return localityNames.some((name) => normalizePlaceName(name) === requestedLocality);
            });
            const match = localityMatch || (selectedLocality ? null : matchingCandidates[0]);
            if (!match) {
                const message = `No mapped locality area was found for "${query}" within Bengaluru. Choose another Bengaluru locality.`;
                setStatus(message, "error");
                setFeedStatus(message, "error");
                return;
            }
            const coordinates = {
                latitude: parseCoordinate(match.lat),
                longitude: parseCoordinate(match.lon)
            };
            const bounds = {
                south: parseCoordinate(match.boundingbox && match.boundingbox[0]),
                north: parseCoordinate(match.boundingbox && match.boundingbox[1]),
                west: parseCoordinate(match.boundingbox && match.boundingbox[2]),
                east: parseCoordinate(match.boundingbox && match.boundingbox[3])
            };
            if (!Number.isFinite(bounds.south)
                || !Number.isFinite(bounds.north)
                || !Number.isFinite(bounds.west)
                || !Number.isFinite(bounds.east)
                || bounds.south > bounds.north
                || bounds.west > bounds.east) {
                const message = `OpenStreetMap has no usable search area for ${query}. Try another Bengaluru locality.`;
                setStatus(message, "error");
                setFeedStatus(message, "error");
                return;
            }
            const localityArea = {
                bounds,
                geojson: match.geojson
                    && ["Polygon", "MultiPolygon"].includes(match.geojson.type)
                    ? match.geojson
                    : null
            };
            await fetchNearbyStations({
                latitude: coordinates.latitude,
                longitude: coordinates.longitude
            }, selectedLocality || match.display_name || query, searchId, localityArea);
        } catch (error) {
            if (searchId !== activeSearchId || (error && error.name === "AbortError")) return;
            console.error("OpenStreetMap location search failed:", error);
            const errorMessage = error && error.isTimeout
                ? "Location search timed out. Please try again."
                : "Could not search OpenStreetMap for that place. Check your connection and try again.";
            setStatus(errorMessage, "error");
            setFeedStatus(errorMessage, "error");
        }
    };

    const routeStationRadiusMeters = 500;
    const routeQuerySampleIntervalMeters = 500;
    const routeQueryRadiusMeters = 600;

    const geocodeRouteLocality = async (query, signal) => {
        const params = new URLSearchParams({
            format: "jsonv2",
            limit: "5",
            addressdetails: "1",
            q: `${query}, Bengaluru, Karnataka, India`,
            viewbox: `${bengaluruBoundary.bounds.west},${bengaluruBoundary.bounds.north},${bengaluruBoundary.bounds.east},${bengaluruBoundary.bounds.south}`,
            bounded: "1"
        });
        const matches = await requestNominatim(`${nominatimEndpoint}?${params}`, signal);

        const localityTypes = ["suburb", "neighbourhood", "quarter", "locality", "town", "village", "hamlet"];
        const normalizePlaceName = (value) => String(value || "")
            .toLocaleLowerCase()
            .replace(/[^a-z0-9]/g, "");
        const requestedLocality = normalizePlaceName(query);
        const validLocalities = matches.filter((candidate) => {
            if (!candidate || !localityTypes.includes(candidate.addresstype)) return false;
            return isWithinBengaluru({
                latitude: parseCoordinate(candidate.lat),
                longitude: parseCoordinate(candidate.lon)
            });
        });
        const localityMatch = validLocalities.find((candidate) => {
            const address = candidate.address || {};
            return [
                candidate.name,
                address.suburb,
                address.neighbourhood,
                address.quarter,
                address.locality,
                address.town,
                address.village
            ].some((name) => normalizePlaceName(name) === requestedLocality);
        });
        const isKnownLocality = Array.from(document.querySelectorAll("#bengaluru-localities option"))
            .some((option) => normalizePlaceName(option.value) === requestedLocality);
        const match = localityMatch || (isKnownLocality ? null : validLocalities[0]);
        if (!match) {
            throw new Error(`No mapped Bengaluru locality was found for "${query}".`);
        }
        const coordinates = {
            latitude: parseCoordinate(match.lat),
            longitude: parseCoordinate(match.lon)
        };
        if (!isValidCoordinates(coordinates) || !isWithinBengaluru(coordinates)) {
            throw new Error(`The mapped location for "${query}" is outside Bengaluru or has invalid coordinates.`);
        }
        return coordinates;
    };

    const waitForRoutingSlot = async (signal) => {
        const delay = Math.max(0, 1100 - (Date.now() - lastRoutingRequestAt));
        if (delay) {
            await new Promise((resolve) => window.setTimeout(resolve, delay));
        }
        if (signal && signal.aborted) return false;
        lastRoutingRequestAt = Date.now();
        return true;
    };

    const waitForRouteStationSlot = async (signal) => {
        const delay = Math.max(0, 1100 - (Date.now() - lastRouteStationRequestAt));
        if (delay) {
            await new Promise((resolve) => window.setTimeout(resolve, delay));
        }
        if (signal && signal.aborted) return false;
        lastRouteStationRequestAt = Date.now();
        return true;
    };

    const distanceToRouteMeters = (point, routePoints) => {
        if (!isValidCoordinates(point) || !Array.isArray(routePoints) || routePoints.length < 2) return NaN;
        const earthRadiusMeters = 6371000;
        const radians = (degrees) => degrees * Math.PI / 180;
        const longitudeScale = earthRadiusMeters * Math.cos(radians(point.latitude));
        const pointX = radians(point.longitude) * longitudeScale;
        const pointY = radians(point.latitude) * earthRadiusMeters;
        let minimumDistance = Infinity;

        for (let index = 1; index < routePoints.length; index += 1) {
            const first = routePoints[index - 1];
            const second = routePoints[index];
            const firstX = radians(first.longitude) * longitudeScale;
            const firstY = radians(first.latitude) * earthRadiusMeters;
            const secondX = radians(second.longitude) * longitudeScale;
            const secondY = radians(second.latitude) * earthRadiusMeters;
            const segmentX = secondX - firstX;
            const segmentY = secondY - firstY;
            const segmentLengthSquared = segmentX * segmentX + segmentY * segmentY;
            const projection = segmentLengthSquared
                ? Math.max(0, Math.min(1, ((pointX - firstX) * segmentX + (pointY - firstY) * segmentY) / segmentLengthSquared))
                : 0;
            const deltaX = pointX - (firstX + projection * segmentX);
            const deltaY = pointY - (firstY + projection * segmentY);
            minimumDistance = Math.min(minimumDistance, Math.hypot(deltaX, deltaY));
        }
        return minimumDistance;
    };

    const sampleRouteCoordinates = (routePoints) => {
        const samples = [routePoints[0]];
        let distanceUntilNextSample = routeQuerySampleIntervalMeters;
        let distanceAlongRoute = 0;

        for (let index = 1; index < routePoints.length; index += 1) {
            const first = routePoints[index - 1];
            const second = routePoints[index];
            const segmentDistance = haversineDistanceKm(first, second) * 1000;
            if (!Number.isFinite(segmentDistance) || segmentDistance <= 0) continue;

            while (distanceUntilNextSample < distanceAlongRoute + segmentDistance) {
                const fraction = (distanceUntilNextSample - distanceAlongRoute) / segmentDistance;
                samples.push({
                    latitude: first.latitude + (second.latitude - first.latitude) * fraction,
                    longitude: first.longitude + (second.longitude - first.longitude) * fraction
                });
                distanceUntilNextSample += routeQuerySampleIntervalMeters;
            }
            distanceAlongRoute += segmentDistance;
        }

        const lastPoint = routePoints[routePoints.length - 1];
        const lastSample = samples[samples.length - 1];
        if (haversineDistanceKm(lastSample, lastPoint) > 0.000001) {
            samples.push(lastPoint);
        }
        return samples;
    };

    const normalizeRouteStations = (elements, routePoints) => {
        if (!Array.isArray(elements) || !Array.isArray(routePoints) || routePoints.length < 2) return [];
        const seen = new Set();
        return elements.reduce((normalized, element) => {
            if (!element || typeof element !== "object") return normalized;
            const tags = element.tags && typeof element.tags === "object" ? element.tags : {};
            const category = tags.amenity === "fuel"
                ? "petrol"
                : tags.amenity === "charging_station" ? "ev" : null;
            const coordinates = element.center && typeof element.center === "object" ? element.center : element;
            const latitude = parseCoordinate(coordinates.lat);
            const longitude = parseCoordinate(coordinates.lon);
            const stationCoordinates = { latitude, longitude };
            const key = `${element.type}/${element.id}`;
            const stationName = tags.name || tags.brand || tags.operator;
            const distanceMeters = distanceToRouteMeters(stationCoordinates, routePoints);

            if (!category
                || !isValidCoordinates(stationCoordinates)
                || !isWithinBengaluru(stationCoordinates)
                || !Number.isFinite(distanceMeters)
                || distanceMeters > routeStationRadiusMeters
                || seen.has(key)) {
                return normalized;
            }
            seen.add(key);
            normalized.push({
                id: key,
                category,
                name: stationName
                    || (category === "petrol" ? "Unnamed petrol station" : "Unnamed EV charging station"),
                nameAvailable: Boolean(stationName),
                address: getAddress(tags),
                latitude,
                longitude,
                distanceKm: distanceMeters / 1000,
                distanceContext: "route"
            });
            return normalized;
        }, []).sort((first, second) => first.distanceKm - second.distanceKm);
    };

    const renderRouteStations = () => {
        const visibleStations = routeStations.filter((station) => (
            activeRouteFilter === "all" || station.category === activeRouteFilter
        ));
        routeCountElement.textContent = String(visibleStations.length);
        routeStationLayer.clearLayers();
        routeResultsElement.replaceChildren();

        if (selectedStation && selectedStation.distanceContext === "route" && !visibleStations.includes(selectedStation)) {
            if (selectedStation.marker) selectedStation.marker.closePopup();
            selectedStation = null;
            detailsPanel.hidden = true;
            clearDetailsFavoriteButton();
        }

        visibleStations.forEach((station) => {
            station.marker = L.marker([station.latitude, station.longitude], {
                icon: createStationMarkerIcon(station),
                title: station.name
            }).bindPopup(() => createPopup(station));
            station.marker.stationCategory = station.category;
            station.marker.station = station;
            station.markerClusterGroup = routeStationLayer;
            station.marker.on("add", () => {
                if (selectedStation === station) setStationMarkerSelected(station, true);
            });
            routeStationLayer.addLayer(station.marker);
            station.marker.on("click", () => selectStation(station));

            const item = document.createElement("li");
            item.className = "route-station-result";
            item.dataset.stationId = station.id;

            const detailsButton = document.createElement("button");
            detailsButton.type = "button";
            detailsButton.className = "route-station-main";
            detailsButton.setAttribute("aria-label", `Show ${station.name} on map`);
            detailsButton.addEventListener("click", () => selectStation(station));

            const name = document.createElement("strong");
            name.textContent = station.name;
            const category = document.createElement("span");
            category.className = `route-station-category ${station.category}`;
            category.textContent = station.category === "petrol" ? "Petrol" : "EV charging";

            const crowd = getStationCrowdDisplay(station);
            const crowdBadge = document.createElement("div");
            crowdBadge.innerHTML = createCrowdBadgeHtml(crowd, station);

            const address = document.createElement("span");
            address.className = "route-station-address";
            address.textContent = station.address;
            detailsButton.append(name, category, crowdBadge.firstElementChild || crowdBadge, address);

            const distance = document.createElement("span");
            distance.className = "route-station-distance";
            distance.textContent = `Approx. ${formatDistance(station.distanceKm)} from route`;

            const directions = document.createElement("button");
            directions.className = "route-station-directions";
            directions.type = "button";
            directions.textContent = "Get directions";
            directions.addEventListener("click", () => openInAppGoogleMaps(station, "d"));

            const actions = document.createElement("div");
            actions.className = "route-station-actions";
            actions.append(
                directions,
                createFavoriteButton(station, "station-favorite-toggle route-station-favorite")
            );
            item.append(detailsButton, distance, actions);
            routeResultsElement.appendChild(item);
        });

        if (!visibleStations.length && (routeStations.length || hasRouteStationResponse)) {
            const categoryLabel = activeRouteFilter === "petrol"
                ? "petrol"
                : activeRouteFilter === "ev" ? "EV charging" : "petrol or EV charging";
            const message = routeStations.length
                ? `No ${categoryLabel} stations are mapped within ${routeStationRadiusMeters} m of this route.`
                : `No ${categoryLabel} stations are mapped along this route.`;
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "route-planner-status";
            emptyMessage.textContent = message;
            routeResultsElement.appendChild(emptyMessage);
            setRouteStatus(`${message} OpenStreetMap coverage may be incomplete.`, "");
        }
        routeFilterButtons.forEach((button) => {
            const isActive = button.dataset.routeFilter === activeRouteFilter;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    };

    const buildRouteStationQuery = (routePoints) => {
        const samplePoints = sampleRouteCoordinates(routePoints);
        const nearbyStationQueries = samplePoints.map((point) => (
            `nwr(around:${routeQueryRadiusMeters},${point.latitude.toFixed(6)},${point.longitude.toFixed(6)})["amenity"~"^(fuel|charging_station)$"];`
        ));
        return `[out:json][timeout:25];(${nearbyStationQueries.join("")});out center tags;`;
    };

    routeForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const startQuery = routeStartInput.value.trim();
        const destinationQuery = routeDestinationInput.value.trim();
        if (!startQuery || !destinationQuery) {
            setRouteStatus("Enter both a Bengaluru starting point and destination.", "error");
            return;
        }

        if (routeController) routeController.abort();
        routeController = new AbortController();
        const controller = routeController;
        const searchId = ++activeRouteSearchId;
        let requestTimedOut = false;
        let routeDisplayed = false;
        const timeoutId = window.setTimeout(() => {
            requestTimedOut = true;
            controller.abort();
        }, 60000);
        isRouteSearching = true;
        routeSubmitButton.disabled = true;
        routePathLayer.clearLayers();
        closeDetailsPanel();
        setRouteStatus("Finding both localities within Bengaluru...", "loading");

        try {
            const start = await geocodeRouteLocality(startQuery, controller.signal);
            if (searchId !== activeRouteSearchId) return;
            const destination = await geocodeRouteLocality(destinationQuery, controller.signal);
            if (searchId !== activeRouteSearchId) return;
            if (!await waitForRoutingSlot(controller.signal)) return;
            setRouteStatus("Requesting a driving route from OSRM...", "loading");

            const routeUrl = `https://router.project-osrm.org/route/v1/driving/${start.longitude},${start.latitude};${destination.longitude},${destination.latitude}?overview=full&geometries=geojson&steps=false`;
            const routeResponse = await fetch(routeUrl, { signal: controller.signal });
            if (!routeResponse.ok) {
                throw new Error(`OSRM route request returned HTTP ${routeResponse.status}.`);
            }
            const routeData = await routeResponse.json();
            if (routeData.code !== "Ok" || !Array.isArray(routeData.routes) || !routeData.routes.length) {
                throw new Error("OSRM could not find a driving route between these Bengaluru localities.");
            }
            const geometry = routeData.routes[0].geometry;
            if (!geometry || geometry.type !== "LineString" || !Array.isArray(geometry.coordinates)) {
                throw new Error("OSRM returned invalid route geometry.");
            }
            const routePoints = geometry.coordinates.map((coordinate) => ({
                longitude: parseCoordinate(coordinate && coordinate[0]),
                latitude: parseCoordinate(coordinate && coordinate[1])
            }));
            if (routePoints.length < 2
                || routePoints.some((point) => !isValidCoordinates(point))) {
                throw new Error("OSRM returned invalid route geometry.");
            }
            if (searchId !== activeRouteSearchId) return;

            const routeLine = L.polyline(
                routePoints.map((point) => [point.latitude, point.longitude]),
                { color: "#67b5ff", weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }
            ).addTo(routePathLayer);
            routeDisplayed = true;
            const startMarker = L.circleMarker([start.latitude, start.longitude], {
                radius: 7, color: "#ffffff", weight: 2, fillColor: "#67b5ff", fillOpacity: 1
            });
            const startTooltip = document.createElement("span");
            startTooltip.textContent = `Start: ${startQuery}`;
            startMarker.bindTooltip(startTooltip).addTo(routePathLayer);
            const destinationMarker = L.circleMarker([destination.latitude, destination.longitude], {
                radius: 7, color: "#ffffff", weight: 2, fillColor: "#ff6b00", fillOpacity: 1
            });
            const destinationTooltip = document.createElement("span");
            destinationTooltip.textContent = `Destination: ${destinationQuery}`;
            destinationMarker.bindTooltip(destinationTooltip).addTo(routePathLayer);
            map.fitBounds(routeLine.getBounds(), { padding: [36, 36], maxZoom: 15 });

            setRouteStatus(`Route displayed. Searching OpenStreetMap for stations within ${routeStationRadiusMeters} m...`, "loading");
            if (!await waitForRouteStationSlot(controller.signal)) return;
            const stationResult = await fetchOverpassData(
                buildRouteStationQuery(routePoints),
                () => {
                    if (searchId === activeRouteSearchId) {
                        setRouteStatus("OpenStreetMap is busy. Retrying route stations on a backup server...", "loading");
                    }
                },
                {},
                controller.signal
            );
            if (searchId !== activeRouteSearchId) return;

            routeStations = normalizeRouteStations(stationResult.data.elements, routePoints);
            removeRecentlyViewedMarkersWithCurrentStation(routeStations);
            removeFavoriteMarkersWithCurrentStation(routeStations);
            hasRouteStationResponse = true;
            renderRouteStations();
            if (routeStations.length) {
                setRouteStatus(`${routeStations.length} mapped station${routeStations.length === 1 ? "" : "s"} found within ${routeStationRadiusMeters} m of the route. OpenStreetMap coverage may be incomplete.`, "");
            } else {
                setRouteStatus(`Route displayed, but no petrol or EV charging stations are mapped within ${routeStationRadiusMeters} m. OpenStreetMap coverage may be incomplete.`, "");
            }
        } catch (error) {
            if (searchId !== activeRouteSearchId) return;
            console.error("Smart route planning failed:", error);
            const message = requestTimedOut
                ? "Route planning timed out. Please try again."
                : error && error.message
                    ? error.message
                    : "Could not plan this route. Check your connection and try again.";
            setRouteStatus(routeDisplayed
                ? `Route is displayed, but station results could not be loaded. ${message}`
                : message, "error");
        } finally {
            window.clearTimeout(timeoutId);
            if (searchId === activeRouteSearchId) {
                isRouteSearching = false;
                routeSubmitButton.disabled = !bengaluruBoundary;
            }
        }
    });

    routeFilterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeRouteFilter = button.dataset.routeFilter;
            renderRouteStations();
        });
    });

    locateButton.addEventListener("click", () => {
        const searchId = beginSearch();
        localitySelect.value = "";
        locationInput.value = "";

        setStatus("Requesting permission to use your location...", "loading");
        setFeedStatus("Requesting permission to use your location...", "loading");

        const locationOptions = {
            enableHighAccuracy: true,
            maximumAge: 30000,
            timeout: 20000
        };

        const handleSuccess = (position) => {
            if (searchId !== activeSearchId) return;

            fetchNearbyStations({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            }, "your location", searchId);
        };

        const handleError = (error) => {
            if (searchId !== activeSearchId) return;

            const message = error.code === 1
                ? "Location permission was denied. Search a Bengaluru locality instead."
                : error.code === 3
                    ? "Your location could not be found in time. Search a Bengaluru locality instead."
                    : "Your location could not be determined. Check Location settings or search a Bengaluru locality instead.";

            setStatus(message, "error");
            setFeedStatus(message, "error");
        };

        if (window.NativeLocation?.isNative) {
            window.NativeLocation.getCurrentPosition(locationOptions)
                .then(handleSuccess)
                .catch(handleError);
            return;
        }

        if (!navigator.geolocation) {
            handleError({ code: 2 });
            return;
        }

        navigator.geolocation.getCurrentPosition(
            handleSuccess,
            handleError,
            locationOptions
        );
    });
locationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = locationInput.value.trim();
        if (!query) {
            setStatus("Enter a Bengaluru locality to search.", "error");
            setFeedStatus("Enter a Bengaluru locality to search.", "error");
            locationInput.focus();
            return;
        }
        const searchId = beginSearch();
        const isListedLocality = Array.from(localitySelect.options)
            .some((option) => option.value === query);
        geocodeLocation(query, searchId, isListedLocality ? query : null);
    });

    locationInput.addEventListener("input", () => {
        localitySelect.value = "";
    });

    localitySelect.addEventListener("change", () => {
        const locality = localitySelect.value;
        if (!locality) return;
        locationInput.value = locality;
        const searchId = beginSearch();
        geocodeLocation(locality, searchId, locality);
    });

    areaButton.addEventListener("click", () => {
        if (map.getZoom() < 8) return;
        localitySelect.value = "";
        locationInput.value = "";
        const center = map.getCenter();
        const searchId = beginSearch();
        fetchNearbyStations({
            latitude: center.lat,
            longitude: center.lng
        }, "the selected map area", searchId);
    });

    [sortSelect, discoverySortSelect].filter(Boolean).forEach((control) => {
        control.addEventListener("change", () => {
            [sortSelect, discoverySortSelect].filter(Boolean).forEach((sortControl) => {
                sortControl.value = control.value;
            });
            renderResults();
        });
    });
    if (retryButton) {
        retryButton.addEventListener("click", () => {
            if (!bengaluruBoundary) {
                void loadBengaluruBoundary();
                return;
            }
            if (!lastStationSearch) return;
            const searchId = beginSearch();
            fetchNearbyStations(
                lastStationSearch.coordinates,
                lastStationSearch.locationLabel,
                searchId,
                lastStationSearch.localityArea
            );
        });
    }
    refreshStationsButton.addEventListener("click", () => {
        if (!lastStationSearch || isStationRefreshInProgress) return;
        const search = lastStationSearch;
        const searchId = beginSearch();
        setRefreshStationsLoading(true);
        fetchNearbyStations(
            search.coordinates,
            search.locationLabel,
            searchId,
            search.localityArea,
            true
        ).finally(() => {
            if (searchId === activeSearchId) setRefreshStationsLoading(false);
        });
    });

    if (detailsClose) {
        detailsClose.addEventListener("click", closeDetailsPanel);
    }

    if (detailsDirections) {
        detailsDirections.addEventListener("click", (event) => {
            event.preventDefault();
            if (selectedStation) openInAppGoogleMaps(selectedStation, "d");
        });
    }

    /* ── Google Maps In-App Navigation Modal Controls ─────────────────── */
    gmapsModeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const mode = button.dataset.mode;
            if (currentNavStation) {
                openInAppGoogleMaps(currentNavStation, mode);
            }
        });
    });

    if (gmapsModalClose) {
        gmapsModalClose.addEventListener("click", closeInAppGoogleMaps);
    }
    if (gmapsModalDoneBtn) {
        gmapsModalDoneBtn.addEventListener("click", closeInAppGoogleMaps);
    }
    if (gmapsModalBackdrop) {
        gmapsModalBackdrop.addEventListener("click", (event) => {
            if (event.target === gmapsModalBackdrop) closeInAppGoogleMaps();
        });
    }
    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && gmapsModalBackdrop && !gmapsModalBackdrop.hidden) {
            closeInAppGoogleMaps();
        }
    });
    detailsFavoriteButton.addEventListener("click", () => {
        if (selectedStation) toggleStationFavorite(selectedStation);
    });
    reportIssueButton.addEventListener("click", () => {
        if (!selectedStation || reportIssueButton.disabled) return;
        if (reportModal.open) {
            closeStationReportForm();
            return;
        }
        reportModal.showModal();
        reportIssueButton.setAttribute("aria-expanded", "true");
        reportIssueType.focus();
    });
    reportCloseButton.addEventListener("click", closeStationReportForm);
    reportCancelButton.addEventListener("click", closeStationReportForm);
    reportModal.addEventListener("close", () => {
        reportIssueButton.setAttribute("aria-expanded", "false");
    });
    reportModal.addEventListener("click", (event) => {
        if (event.target === reportModal) closeStationReportForm();
    });
    crowdReportButton.addEventListener("click", () => {
        if (!selectedStation || crowdReportIsSubmitting) return;
        resetCrowdReportForm(selectedStation);
        crowdReportModal.showModal();
        crowdReportButton.setAttribute("aria-expanded", "true");
        crowdReportLevel.focus();
    });
    crowdReportCloseButton.addEventListener("click", closeCrowdReportForm);
    crowdReportCancelButton.addEventListener("click", closeCrowdReportForm);
    crowdReportModal.addEventListener("close", () => {
        crowdReportButton.setAttribute("aria-expanded", "false");
        crowdReportStation = null;
    });
    crowdReportModal.addEventListener("click", (event) => {
        if (event.target === crowdReportModal) closeCrowdReportForm();
    });
    crowdReportForm.addEventListener("submit", submitCrowdReport);
    reportIssueType.addEventListener("change", () => {
        reportIssueType.setCustomValidity("");
        setStationReportStatus("", "");
    });
    stationReportForm.addEventListener("submit", submitStationReport);
    clearRecentlyViewedButton.addEventListener("click", clearRecentlyViewedHistory);
    analyticsRefreshButton.addEventListener("click", () => updateStationAnalyticsDashboard(true));

    mapFilters.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.discoveryFilter;
            mapFilters.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            stationPills.forEach((pill) => {
                const isActive = pill.dataset.filter === activeFilter;
                pill.classList.toggle("active", isActive);
                pill.setAttribute("aria-pressed", String(isActive));
            });
            renderResults();
        });
    });

    recommendationFilters.forEach((button) => {
        button.addEventListener("click", () => {
            activeRecommendationFilter = button.dataset.recommendationFilter;
            recommendationFilters.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            renderRecommendations();
        });
    });

    const loadBengaluruBoundary = async () => {
        if (boundaryController) boundaryController.abort();
        const requestId = ++boundaryRequestId;
        const controller = new AbortController();
        boundaryController = controller;
        const params = new URLSearchParams({
            format: "jsonv2",
            q: "Bengaluru, Karnataka, India",
            polygon_geojson: "1",
            addressdetails: "1",
            limit: "1"
        });
        const requestUrl = `${nominatimEndpoint}?${params}`;
        if (retryButton) retryButton.disabled = true;
        setStatus("Loading the Bengaluru boundary from OpenStreetMap...", "loading");
        setFeedStatus("Loading Bengaluru, Karnataka station boundary...", "loading");
        try {
            const matches = await requestNominatim(requestUrl, controller.signal);
            if (requestId !== boundaryRequestId) return;
            const match = Array.isArray(matches) ? matches[0] : null;
            const isBengaluruBoundary = match
                && match.osm_type === "relation"
                && match.type === "administrative"
                && match.addresstype === "city"
                && match.address
                && match.address.city === "Bengaluru"
                && match.address.state === "Karnataka"
                && match.geojson
                && ["Polygon", "MultiPolygon"].includes(match.geojson.type)
                && Array.isArray(match.geojson.coordinates)
                && Array.isArray(match.boundingbox)
                && match.boundingbox.length === 4;
            if (!isBengaluruBoundary) {
                throw new Error("OpenStreetMap did not return Bengaluru's administrative boundary.");
            }
            bengaluruBoundary = {
                geojson: match.geojson,
                bounds: {
                    south: parseCoordinate(match.boundingbox[0]),
                    north: parseCoordinate(match.boundingbox[1]),
                    west: parseCoordinate(match.boundingbox[2]),
                    east: parseCoordinate(match.boundingbox[3])
                }
            };
            const boundaryBounds = bengaluruBoundary.bounds;
            if (!Number.isFinite(boundaryBounds.south)
                || !Number.isFinite(boundaryBounds.north)
                || !Number.isFinite(boundaryBounds.west)
                || !Number.isFinite(boundaryBounds.east)
                || boundaryBounds.south > boundaryBounds.north
                || boundaryBounds.west > boundaryBounds.east) {
                bengaluruBoundary = null;
                throw new Error("OpenStreetMap returned invalid Bengaluru boundary bounds.");
            }
            const center = {
                latitude: parseCoordinate(match.lat),
                longitude: parseCoordinate(match.lon)
            };
            if (!isValidCoordinates(center) || !isWithinBengaluru(center)) {
                throw new Error("OpenStreetMap returned an invalid Bengaluru map center.");
            }
            map.setView([center.latitude, center.longitude], 11);
            setSearchAvailability(true);
            if (retryButton) {
                retryButton.hidden = true;
                retryButton.disabled = false;
                retryButton.textContent = "Retry station search";
            }
            loadFavoriteStations();
            loadRecentlyViewedStations();
            setStatus("Search a Bengaluru locality or use your location. Results are restricted to Bengaluru, Karnataka.", "");
            setFeedStatus("Only OpenStreetMap petrol and EV stations within Bengaluru are shown. Coverage may be incomplete.", "");
        } catch (error) {
            if (requestId !== boundaryRequestId) return;
            console.error("Could not load Bengaluru's OpenStreetMap boundary:", error);
            bengaluruBoundary = null;
            const message = error && error.isTimeout
                ? "Loading Bengaluru's OpenStreetMap boundary timed out. Station search is unavailable until it can be verified."
                : "Could not load Bengaluru's OpenStreetMap boundary. Station search is unavailable until it can be verified.";
            setStatus(message, "error");
            setFeedStatus(message, "error");
            setSearchAvailability(false);
            if (retryButton) {
                retryButton.hidden = false;
                retryButton.disabled = false;
                retryButton.textContent = "Retry Bengaluru boundary";
            }
            favoriteLoadFailed = true;
            favoriteStatusMessage = "Saved favourites cannot be verified because the Bengaluru boundary could not be loaded.";
            renderFavorites();
            recentlyViewedLoaded = true;
            recentlyViewedStatusMessage = "Saved history cannot be verified because the Bengaluru boundary could not be loaded.";
            renderRecentlyViewed();
        } finally {
            if (requestId === boundaryRequestId) boundaryController = null;
        }
    };

    renderFavorites();
    renderRecentlyViewed();
    setSearchAvailability(false);
    void refreshCommunityCrowdReports();
    window.setInterval(() => {
        void refreshCommunityCrowdReports();
    }, 60 * 1000);
    loadBengaluruBoundary();
}

function initScrollAnimations() {
    const prefersReducedMotion = typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    // Clean, natural entrance without distorting the persistent full-screen 3D canvas
    gsap.to("#hero .hero-content", {
        y: -64,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true
        }
    });

    const sectionEntrance = (trigger, start = "top 82%") => ({
        trigger,
        start,
        toggleActions: "play none none reverse",
        once: false
    });

    const stationHeaderItems = "#stations .section-header > *";
    gsap.fromTo(stationHeaderItems,
        { autoAlpha: 0, y: 30, scale: 0.985 },
        {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: sectionEntrance("#stations .section-header")
        }
    );

    const filterPills = "#stations .filter-pill";
    gsap.fromTo(filterPills,
        { autoAlpha: 0, y: 18, scale: 0.97 },
        {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            immediateRender: false,
            onComplete: () => gsap.set(filterPills, { clearProps: "transform,opacity,visibility" }),
            scrollTrigger: {
                ...sectionEntrance("#stations .filter-bar", "top 88%")
            }
        }
    );

    const stationControls = "#stations .station-feed-controls";
    gsap.fromTo(stationControls,
        { autoAlpha: 0, y: 22 },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
                ...sectionEntrance("#stations .station-feed-controls", "top 88%")
            }
        }
    );

    gsap.fromTo("#network .dual-energy-showcase",
        { autoAlpha: 0, y: 48, scale: 0.985 },
        {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
                trigger: "#network",
                start: "top 78%",
                toggleActions: "play none none reverse"
            }
        }
    );

    gsap.fromTo("#how-it-works .project-info-card",
        { autoAlpha: 0, y: 26 },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: sectionEntrance("#how-it-works .how-it-works-grid", "top 82%")
        }
    );

    gsap.fromTo("#how-it-works .about-project-card",
        { autoAlpha: 0, y: 30 },
        {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: sectionEntrance("#how-it-works .about-project-card", "top 88%")
        }
    );

}

/* ==========================================================================
   2. CINEMATIC 3D VEHICLE HIGHWAY EXPERIENCE (THREE.JS)
   ========================================================================== */

function initCinematicVehicleExperience() {
    const container = document.getElementById("three-scene-container");
    const heroSection = document.getElementById("hero");
    const stationSection = document.getElementById("stations");
    const networkSection = document.getElementById("network");
    const servicesSection = document.getElementById("services");
    const footerSection = document.querySelector(".footer");
    if (!container || !heroSection || !stationSection || !networkSection) return;
    const prefersReducedMotion = typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Clean up any previously appended canvas
    const existingCanvas = container.querySelector("canvas");
    if (existingCanvas) {
        existingCanvas.remove();
    }

    const loadingStatus = document.createElement("div");
    loadingStatus.className = "scene-loading-status";
    loadingStatus.setAttribute("role", "status");
    loadingStatus.setAttribute("aria-live", "polite");
    loadingStatus.textContent = "Loading 3D vehicle...";
    container.appendChild(loadingStatus);
    const stationStatus = container.querySelector(".station-model-status");

    const showLoadingError = (message) => {
        loadingStatus.classList.add("is-error");
        loadingStatus.setAttribute("role", "alert");
        loadingStatus.textContent = message;
    };

    if (typeof THREE === "undefined" || !THREE.GLTFLoader) {
        showLoadingError("The 3D viewer could not be initialized. Please reload the page.");
        if (stationStatus) {
            stationStatus.classList.add("is-visible", "is-error");
            stationStatus.setAttribute("role", "alert");
            stationStatus.textContent = "The petrol station viewer could not be initialized.";
        }
        return;
    }

    // --- Scene, Depth Fog & Perspective Camera ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x080a10, 12, 58);

    const stationRoot = new THREE.Group();
    stationRoot.position.set(0, 0.02, -18);
    stationRoot.visible = false;
    scene.add(stationRoot);

    const evStationRoot = new THREE.Group();
    evStationRoot.position.set(0, 0, -108);
    evStationRoot.visible = false;
    scene.add(evStationRoot);

    let stationModelLoaded = false;
    let stationLoadFailed = false;
    let stationProgress = 0;
    let cameraTourProgress = 0;
    let evProgress = 0;
    let stationBounds = null;
    let evCameraPath = null;
    let evCameraTargetPath = null;
    const stationCameraPoints = [];

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 260);
    let compactViewport = width < 768;
    camera.fov = compactViewport ? 56 : 40;

    const vehicleLaneOffset = 1.35;
    const baseCameraPos = {
        x: vehicleLaneOffset + 0.35,
        y: compactViewport ? 2.15 : 1.8,
        z: compactViewport ? 9 : 6.4
    };
    const cameraTarget = new THREE.Vector3(
        vehicleLaneOffset - (compactViewport ? 0.45 : 0),
        compactViewport ? 1 : 0.62,
        0.0
    );
    camera.position.set(baseCameraPos.x, baseCameraPos.y, baseCameraPos.z);
    camera.lookAt(cameraTarget);
    const initialCameraPosition = camera.position.clone();
    const initialCameraTarget = cameraTarget.clone();
    const stationCameraPosition = new THREE.Vector3(0, 8, -2);
    const stationCameraTarget = new THREE.Vector3(0, 2.4, -18);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const tourViews = [
        { title: "Wide", description: "Full scene" },
        { title: "Approach", description: "Front-left angle" },
        { title: "Overhead", description: "High-angle view" },
        { title: "Side pass", description: "Side profile" },
        { title: "Reverse", description: "Far-side view" }
    ];
    const stationTour = document.createElement("div");
    stationTour.className = "station-tour";
    stationTour.setAttribute("role", "group");
    stationTour.setAttribute("aria-label", "Station camera viewpoints");
    const tourPoints = tourViews.map((view, index) => {
        const point = document.createElement("div");
        point.className = "station-tour-point";
        point.title = `${view.title}: ${view.description}`;

        const marker = document.createElement("span");
        marker.className = "station-tour-marker";
        marker.setAttribute("aria-hidden", "true");

        const number = document.createElement("span");
        number.className = "station-tour-number";
        number.textContent = String(index + 1).padStart(2, "0");

        const copy = document.createElement("span");
        copy.className = "station-tour-copy";
        const title = document.createElement("span");
        title.className = "station-tour-title";
        title.textContent = view.title;
        const description = document.createElement("span");
        description.className = "station-tour-description";
        description.textContent = view.description;
        copy.append(title, description);
        point.append(marker, number, copy);
        stationTour.appendChild(point);
        return point;
    });
    document.body.appendChild(stationTour);
    const evStageCopy = networkSection.querySelector(".ev-stage-copy");
    const evStageIndexLabel = networkSection.querySelector("[data-ev-stage-index]");
    const evStageTitle = networkSection.querySelector("[data-ev-stage-title]");
    const evStageDescription = networkSection.querySelector("[data-ev-stage-description]");

    // --- Studio Automotive Lighting ---
    const ambientLight = new THREE.HemisphereLight(0xb9c9e8, 0x171820, 0.9);
    scene.add(ambientLight);

    // Overhead key light and soft contact shadows
    const overheadLight = new THREE.DirectionalLight(0xffffff, 2.4);
    overheadLight.position.set(2, 10, 4);
    overheadLight.castShadow = true;
    overheadLight.shadow.mapSize.set(512, 512);
    overheadLight.shadow.camera.left = -5;
    overheadLight.shadow.camera.right = 5;
    overheadLight.shadow.camera.top = 5;
    overheadLight.shadow.camera.bottom = -5;
    overheadLight.shadow.camera.near = 0.5;
    overheadLight.shadow.camera.far = 24;
    overheadLight.shadow.bias = -0.0003;
    scene.add(overheadLight);

    const stationShadowLight = new THREE.DirectionalLight(0xffe6ce, 0.85);
    stationShadowLight.position.set(0, 11, -8);
    stationShadowLight.target = stationRoot;
    stationShadowLight.castShadow = true;
    stationShadowLight.shadow.mapSize.set(512, 512);
    stationShadowLight.shadow.camera.left = -12;
    stationShadowLight.shadow.camera.right = 12;
    stationShadowLight.shadow.camera.top = 10;
    stationShadowLight.shadow.camera.bottom = -3;
    stationShadowLight.shadow.camera.near = 0.5;
    stationShadowLight.shadow.camera.far = 32;
    stationShadowLight.shadow.bias = -0.0004;
    stationShadowLight.visible = false;
    scene.add(stationShadowLight);

    // Orange Petrol Rim Light (Left flank)
    const petrolLight = new THREE.DirectionalLight(0xff8a35, 1.2);
    petrolLight.position.set(-8, 3.5, -1);
    scene.add(petrolLight);

    // Electric Green EV Rim Light (Right flank)
    const evLight = new THREE.DirectionalLight(0x4dffc0, 1.2);
    evLight.position.set(8, 3.5, 1.5);
    scene.add(evLight);

    // Frontal Cool Fill
    const frontFillLight = new THREE.DirectionalLight(0x93c5fd, 0.8);
    frontFillLight.position.set(0, 3, 10);
    scene.add(frontFillLight);

    const evKeyLight = new THREE.DirectionalLight(0xfff2d9, 1.7);
    evKeyLight.position.set(-12, 18, 12);
    evKeyLight.target.position.set(0, 1.5, 0);
    evKeyLight.castShadow = true;
    evKeyLight.shadow.mapSize.set(512, 512);
    evKeyLight.shadow.camera.left = -18;
    evKeyLight.shadow.camera.right = 18;
    evKeyLight.shadow.camera.top = 16;
    evKeyLight.shadow.camera.bottom = -8;
    evKeyLight.shadow.camera.far = 55;
    evStationRoot.add(evKeyLight, evKeyLight.target);

    const evCoolFill = new THREE.DirectionalLight(0x9acfff, 0.85);
    evCoolFill.position.set(10, 9, 16);
    evCoolFill.target.position.set(0, 1, 0);
    evStationRoot.add(evCoolFill, evCoolFill.target);

    const evCanopyLights = [-3.6, 0, 3.6].map((x) => {
        const light = new THREE.PointLight(0x6fffc3, 0.8, 15, 2);
        light.position.set(x, 5.05, 0);
        evStationRoot.add(light);
        return light;
    });

    function createRoundedShape(width, height, radius) {
        const shape = new THREE.Shape();
        const left = -width * 0.5;
        const right = width * 0.5;
        const bottom = -height * 0.5;
        const top = height * 0.5;

        shape.moveTo(left + radius, bottom);
        shape.lineTo(right - radius, bottom);
        shape.quadraticCurveTo(right, bottom, right, bottom + radius);
        shape.lineTo(right, top - radius);
        shape.quadraticCurveTo(right, top, right - radius, top);
        shape.lineTo(left + radius, top);
        shape.quadraticCurveTo(left, top, left, top - radius);
        shape.lineTo(left, bottom + radius);
        shape.quadraticCurveTo(left, bottom, left + radius, bottom);
        return shape;
    }

    function createRoundedMesh(width, height, depth, radius, material, bevel = 0.04) {
        const geometry = new THREE.ExtrudeGeometry(createRoundedShape(width, height, radius), {
            depth,
            bevelEnabled: bevel > 0,
            bevelSegments: 3,
            steps: 1,
            bevelSize: bevel,
            bevelThickness: bevel
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        return mesh;
    }

    function createEvScreenTexture() {
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 192;
        const context = canvas.getContext("2d");
        const gradient = context.createLinearGradient(0, 0, 256, 192);
        gradient.addColorStop(0, "#10251f");
        gradient.addColorStop(1, "#07110f");
        context.fillStyle = gradient;
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.strokeStyle = "rgba(0, 255, 135, 0.8)";
        context.lineWidth = 5;
        context.strokeRect(12, 12, 232, 168);
        context.fillStyle = "#00ff87";
        context.beginPath();
        context.arc(52, 58, 15, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "rgba(210, 245, 232, 0.88)";
        context.fillRect(82, 48, 132, 8);
        context.fillStyle = "rgba(0, 255, 135, 0.5)";
        context.fillRect(30, 104, 190, 6);
        context.fillRect(30, 126, 128, 6);
        context.fillStyle = "rgba(210, 245, 232, 0.55)";
        context.fillRect(30, 152, 165, 5);
        const texture = new THREE.CanvasTexture(canvas);
        texture.encoding = THREE.sRGBEncoding;
        return texture;
    }

    function createEvLabelTexture() {
        const canvas = document.createElement("canvas");
        canvas.width = 384;
        canvas.height = 192;
        const context = canvas.getContext("2d");
        context.fillStyle = "#071a13";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.strokeStyle = "#00ff87";
        context.lineWidth = 6;
        context.strokeRect(8, 8, 368, 176);
        context.fillStyle = "#eafff5";
        context.font = "700 96px Arial";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText("EV", 192, 96);
        const texture = new THREE.CanvasTexture(canvas);
        texture.encoding = THREE.sRGBEncoding;
        return texture;
    }

    function createEvStationEnvironment() {
        const materials = {
            ground: new THREE.MeshStandardMaterial({ color: 0x12191e, roughness: 0.92, metalness: 0.08 }),
            asphalt: new THREE.MeshStandardMaterial({ color: 0x293137, roughness: 0.78, metalness: 0.18 }),
            canopy: new THREE.MeshStandardMaterial({ color: 0x29333a, roughness: 0.3, metalness: 0.72 }),
            canopyUnderside: new THREE.MeshStandardMaterial({ color: 0x111a1d, roughness: 0.58, metalness: 0.42 }),
            column: new THREE.MeshStandardMaterial({ color: 0x52636b, roughness: 0.35, metalness: 0.82 }),
            charger: new THREE.MeshStandardMaterial({ color: 0xd8e3e3, roughness: 0.3, metalness: 0.42 }),
            chargerDark: new THREE.MeshStandardMaterial({ color: 0x101a1d, roughness: 0.24, metalness: 0.52 }),
            glass: new THREE.MeshPhysicalMaterial({
                color: 0x89c7d8,
                roughness: 0.12,
                metalness: 0.18,
                transparent: true,
                opacity: 0.46,
                clearcoat: 0.8
            }),
            cable: new THREE.MeshStandardMaterial({ color: 0x111619, roughness: 0.74, metalness: 0.12 }),
            green: new THREE.MeshStandardMaterial({
                color: 0x00d875,
                emissive: 0x00b85f,
                emissiveIntensity: 1.1,
                roughness: 0.3,
                metalness: 0.28
            }),
            marking: new THREE.MeshBasicMaterial({ color: 0xdfe9e5, transparent: true, opacity: 0.76, side: THREE.DoubleSide }),
            building: new THREE.MeshStandardMaterial({ color: 0x26333b, roughness: 0.7, metalness: 0.28 }),
            foliage: new THREE.MeshStandardMaterial({ color: 0x164431, roughness: 0.88 }),
            trunk: new THREE.MeshStandardMaterial({ color: 0x463b32, roughness: 0.95 })
        };
        const screenTexture = createEvScreenTexture();
        const signTexture = createEvLabelTexture();

        const ground = new THREE.Mesh(new THREE.PlaneGeometry(72, 72), materials.ground);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.12;
        ground.receiveShadow = true;
        evStationRoot.add(ground);

        const forecourt = new THREE.Mesh(new THREE.PlaneGeometry(30, 25), materials.asphalt);
        forecourt.rotation.x = -Math.PI / 2;
        forecourt.position.set(0, -0.025, 0);
        forecourt.receiveShadow = true;
        evStationRoot.add(forecourt);

        const bayLineGeometry = new THREE.PlaneGeometry(0.1, 8.6);
        [-6, -2, 2, 6].forEach((x) => {
            const line = new THREE.Mesh(bayLineGeometry, materials.marking);
            line.rotation.x = -Math.PI / 2;
            line.position.set(x, 0.018, 0);
            evStationRoot.add(line);
        });
        const stopLineGeometry = new THREE.PlaneGeometry(12, 0.12);
        [-3.8, 3.8].forEach((z) => {
            const line = new THREE.Mesh(stopLineGeometry, materials.marking);
            line.rotation.x = -Math.PI / 2;
            line.position.set(0, 0.02, z);
            evStationRoot.add(line);
        });

        const canopyGeometry = new THREE.ExtrudeGeometry(createRoundedShape(15, 10, 0.8), {
            depth: 0.46,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 1,
            bevelSize: 0.18,
            bevelThickness: 0.12
        });
        canopyGeometry.rotateX(-Math.PI / 2);
        const canopyRoof = new THREE.Mesh(canopyGeometry, materials.canopy);
        canopyRoof.position.y = 5.8;
        canopyRoof.castShadow = true;
        canopyRoof.receiveShadow = true;
        evStationRoot.add(canopyRoof);

        const underside = new THREE.Mesh(
            new THREE.PlaneGeometry(13.9, 8.9),
            materials.canopyUnderside
        );
        underside.rotation.x = -Math.PI / 2;
        underside.position.y = 5.77;
        evStationRoot.add(underside);

        const canopyOutline = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-6.9, 5.72, -4.5),
            new THREE.Vector3(6.9, 5.72, -4.5),
            new THREE.Vector3(6.9, 5.72, 4.5),
            new THREE.Vector3(-6.9, 5.72, 4.5),
            new THREE.Vector3(-6.9, 5.72, -4.5)
        ], false, "centripetal");
        evStationRoot.add(new THREE.Mesh(
            new THREE.TubeGeometry(canopyOutline, 72, 0.055, 8, false),
            materials.green
        ));

        const columnGeometry = new THREE.CylinderGeometry(0.2, 0.34, 5.42, 16, 1);
        const columnBaseGeometry = new THREE.CylinderGeometry(0.52, 0.62, 0.18, 24);
        const columnLedGeometry = new THREE.CylinderGeometry(0.045, 0.045, 4.5, 8);
        [-1, 1].forEach((sideX) => {
            [-1, 1].forEach((sideZ) => {
                const x = sideX * 6.05;
                const z = sideZ * 3.72;
                const base = new THREE.Mesh(columnBaseGeometry, materials.column);
                base.position.set(x, 0.08, z);
                base.castShadow = true;
                evStationRoot.add(base);

                const column = new THREE.Mesh(columnGeometry, materials.column);
                column.position.set(x, 2.8, z);
                column.castShadow = true;
                column.receiveShadow = true;
                evStationRoot.add(column);

                const led = new THREE.Mesh(columnLedGeometry, materials.green);
                led.position.set(x + sideX * 0.17, 2.8, z);
                evStationRoot.add(led);
            });
        });

        [-4.6, -1.6, 1.6, 4.6].forEach((x) => {
            const light = new THREE.Mesh(
                new THREE.CylinderGeometry(0.22, 0.28, 0.06, 18),
                new THREE.MeshBasicMaterial({ color: 0xc3fff0 })
            );
            light.position.set(x, 5.65, 0);
            evStationRoot.add(light);
        });

        const signFrame = createRoundedMesh(2.1, 1.15, 0.16, 0.18, materials.chargerDark, 0.045);
        signFrame.position.set(-5.3, 5.2, 3.82);
        evStationRoot.add(signFrame);
        const signFace = new THREE.Mesh(
            new THREE.PlaneGeometry(1.82, 0.86),
            new THREE.MeshBasicMaterial({ map: signTexture, toneMapped: false })
        );
        signFace.position.set(-5.3, 5.2, 4.02);
        evStationRoot.add(signFace);

        const chargerShape = createRoundedShape(0.92, 1.92, 0.16);
        const chargerGeometry = new THREE.ExtrudeGeometry(chargerShape, {
            depth: 0.5,
            bevelEnabled: true,
            bevelSegments: 3,
            steps: 1,
            bevelSize: 0.075,
            bevelThickness: 0.06
        });
        const chargerFaceGeometry = new THREE.ExtrudeGeometry(createRoundedShape(0.76, 1.52, 0.12), {
            depth: 0.045,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: 0.025,
            bevelThickness: 0.02
        });
        const chargerScreenGeometry = new THREE.PlaneGeometry(0.55, 0.42);
        function addConnector(point) {
            const connector = new THREE.Group();
            connector.position.copy(point);
            connector.rotation.z = -0.22;

            const handle = createRoundedMesh(0.24, 0.56, 0.16, 0.08, materials.chargerDark, 0.025);
            connector.add(handle);

            const grip = new THREE.Mesh(
                new THREE.CylinderGeometry(0.075, 0.09, 0.24, 12),
                materials.charger
            );
            grip.rotation.z = Math.PI / 2;
            grip.position.set(-0.2, 0.02, 0.05);
            connector.add(grip);

            const tip = new THREE.Mesh(
                new THREE.CylinderGeometry(0.065, 0.08, 0.22, 12),
                materials.glass
            );
            tip.rotation.z = Math.PI / 2;
            tip.position.set(-0.38, 0.02, 0.05);
            connector.add(tip);

            const accent = new THREE.Mesh(
                new THREE.TorusGeometry(0.1, 0.025, 6, 16),
                materials.green
            );
            accent.position.set(0, 0.16, 0.16);
            connector.add(accent);
            evStationRoot.add(connector);
        }

        [
            { x: 4.05, z: 2.65 },
            { x: 4.05, z: -0.65 },
            { x: 4.05, z: -3.8 }
        ].forEach((position, index) => {
            const unit = new THREE.Group();
            unit.position.set(position.x, 0.12, position.z);

            const pedestal = new THREE.Mesh(
                new THREE.CylinderGeometry(0.48, 0.56, 0.18, 24),
                materials.chargerDark
            );
            pedestal.position.y = 0.08;
            unit.add(pedestal);

            const housing = new THREE.Mesh(chargerGeometry, materials.charger);
            housing.position.y = 1.08;
            housing.castShadow = true;
            housing.receiveShadow = true;
            unit.add(housing);

            const fascia = new THREE.Mesh(chargerFaceGeometry, materials.chargerDark);
            fascia.position.set(0, 1.22, 0.54);
            unit.add(fascia);

            const screen = new THREE.Mesh(
                chargerScreenGeometry,
                new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false })
            );
            screen.position.set(0, 1.55, 0.6);
            unit.add(screen);

            const lightBar = new THREE.Mesh(
                new THREE.CylinderGeometry(0.035, 0.035, 0.52, 8),
                materials.green
            );
            lightBar.position.set(0.31, 0.95, 0.63);
            unit.add(lightBar);

            const collar = new THREE.Mesh(
                new THREE.TorusGeometry(0.11, 0.028, 6, 16),
                materials.green
            );
            collar.position.set(-0.34, 1.47, 0.61);
            unit.add(collar);
            evStationRoot.add(unit);

            const start = new THREE.Vector3(position.x - 0.44, 1.7, position.z + 0.1);
            const cablePoints = index === 0
                ? [
                    start,
                    new THREE.Vector3(position.x - 1.0, 1.24, position.z + 0.35),
                    new THREE.Vector3(position.x - 1.2, 0.22, position.z + 0.62),
                    new THREE.Vector3(2.25, 0.16, 3.1),
                    new THREE.Vector3(1.32, 0.88, 2.62)
                ]
                : [
                    start,
                    new THREE.Vector3(position.x - 0.8, 1.15, position.z + 0.34),
                    new THREE.Vector3(position.x - 0.62, 0.22, position.z + 0.62),
                    new THREE.Vector3(position.x - 0.05, 0.18, position.z + 0.48),
                    new THREE.Vector3(position.x - 0.24, 0.78, position.z + 0.25)
                ];
            const cableCurve = new THREE.CatmullRomCurve3(cablePoints, false, "centripetal");
            evStationRoot.add(new THREE.Mesh(
                new THREE.TubeGeometry(cableCurve, 36, 0.055, 8, false),
                materials.cable
            ));
            addConnector(cablePoints[cablePoints.length - 1]);
        });

        const buildingShape = new THREE.Shape();
        buildingShape.moveTo(-10, 0);
        buildingShape.lineTo(10, 0);
        buildingShape.lineTo(10, 5.6);
        buildingShape.lineTo(8.7, 7);
        buildingShape.lineTo(-8.7, 7);
        buildingShape.lineTo(-10, 5.6);
        buildingShape.closePath();
        const backgroundBuilding = new THREE.Mesh(
            new THREE.ExtrudeGeometry(buildingShape, { depth: 1.8, bevelEnabled: false }),
            materials.building
        );
        backgroundBuilding.position.set(0, 0, -14);
        backgroundBuilding.castShadow = true;
        backgroundBuilding.receiveShadow = true;
        evStationRoot.add(backgroundBuilding);

        const windowGeometry = new THREE.PlaneGeometry(1.1, 1.55);
        const windowMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x4e798a,
            emissive: 0x122632,
            roughness: 0.16,
            metalness: 0.2,
            clearcoat: 0.9
        });
        for (let row = 0; row < 2; row++) {
            for (let column = 0; column < 8; column++) {
                const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
                windowMesh.position.set(-8.2 + column * 2.35, 2.0 + row * 2.15, -12.15);
                evStationRoot.add(windowMesh);
            }
        }

        function addTree(x, z, scale) {
            const tree = new THREE.Group();
            tree.position.set(x, 0, z);
            tree.scale.setScalar(scale);

            const trunk = new THREE.Mesh(
                new THREE.CylinderGeometry(0.16, 0.24, 2.25, 10),
                materials.trunk
            );
            trunk.position.y = 1.1;
            trunk.castShadow = true;
            tree.add(trunk);

            const foliageGeometry = new THREE.IcosahedronGeometry(1, 1);
            [
                new THREE.Vector3(0, 2.3, 0),
                new THREE.Vector3(-0.48, 2.75, 0.08),
                new THREE.Vector3(0.46, 2.82, -0.06),
                new THREE.Vector3(0.05, 3.28, 0.02)
            ].forEach((offset, index) => {
                const leaves = new THREE.Mesh(foliageGeometry, materials.foliage);
                leaves.position.copy(offset);
                leaves.scale.setScalar(index === 0 ? 1.05 : 0.7);
                leaves.castShadow = true;
                tree.add(leaves);
            });
            evStationRoot.add(tree);
        }

        addTree(-13, 5, 1.15);
        addTree(13, 5, 1.05);
        addTree(-14, -9, 0.9);
        addTree(14, -10, 1.2);

        const edgeLineGeometry = new THREE.PlaneGeometry(0.1, 18);
        [-11.5, 11.5].forEach((x) => {
            const edgeLine = new THREE.Mesh(edgeLineGeometry, materials.green);
            edgeLine.rotation.x = -Math.PI / 2;
            edgeLine.position.set(x, 0.02, 7);
            evStationRoot.add(edgeLine);
        });
    }

    createEvStationEnvironment();

    // --- Highway Environment ---
    const roadGroup = new THREE.Group();
    scene.add(roadGroup);

    // Reflective Wet Asphalt Highway
    const roadGeo = new THREE.PlaneGeometry(16, 220);
    const roadMat = new THREE.MeshStandardMaterial({
        color: 0x0a0c12,
        roughness: 0.28,
        metalness: 0.82
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0, -40);
    roadMesh.receiveShadow = true;
    roadGroup.add(roadMesh);

    // Dual-Energy Shoulder Neon Rails
    const railGeo = new THREE.BoxGeometry(0.18, 0.22, 220);

    const petrolRailMat = new THREE.MeshStandardMaterial({
        color: 0xff6b00,
        emissive: 0xff6b00,
        emissiveIntensity: 2.6
    });
    const leftRail = new THREE.Mesh(railGeo, petrolRailMat);
    leftRail.position.set(-7.4, 0.1, -40);
    roadGroup.add(leftRail);

    const evRailMat = new THREE.MeshStandardMaterial({
        color: 0x00ff87,
        emissive: 0x00ff87,
        emissiveIntensity: 2.6
    });
    const rightRail = new THREE.Mesh(railGeo, evRailMat);
    rightRail.position.set(7.4, 0.1, -40);
    roadGroup.add(rightRail);

    // Moving Center Lane Dashes
    const laneDashes = [];
    const dashGeo = new THREE.PlaneGeometry(0.24, 3.2);
    const dashMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.75
    });

    for (let i = 0; i < 22; i++) {
        const dash = new THREE.Mesh(dashGeo, dashMat);
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(0, 0.015, -8 - i * 8.5);
        roadGroup.add(dash);
        laneDashes.push(dash);
    }

    // Overhead Cyber Highway Portals
    const cyberArches = [];
    const archMat = new THREE.MeshStandardMaterial({
        color: 0x10131d,
        emissive: 0x00ff87,
        emissiveIntensity: 0.75,
        metalness: 0.92,
        roughness: 0.2
    });

    function createPortalArch() {
        const arch = new THREE.Group();
        const top = new THREE.Mesh(new THREE.BoxGeometry(15, 0.32, 0.5), archMat);
        top.position.y = 5.2;
        arch.add(top);

        const leftCol = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 0.5), archMat);
        leftCol.position.set(-7.5, 2.6, 0);
        arch.add(leftCol);

        const rightCol = new THREE.Mesh(new THREE.BoxGeometry(0.42, 5.2, 0.5), archMat);
        rightCol.position.set(7.5, 2.6, 0);
        arch.add(rightCol);

        const neonStrip = new THREE.Mesh(
            new THREE.BoxGeometry(14.6, 0.05, 0.52),
            new THREE.MeshBasicMaterial({ color: 0x00ff87 })
        );
        neonStrip.position.y = 5.0;
        arch.add(neonStrip);

        return arch;
    }

    for (let i = 0; i < 3; i++) {
        const arch = createPortalArch();
        arch.position.set(0, 0, -18 - i * 36);
        roadGroup.add(arch);
        cyberArches.push(arch);
    }

    // =========================================================================
    // 3. VEHICLE ROOT AND SOFT CONTACT SHADOW
    // =========================================================================
    const vehicleRoot = new THREE.Group();
    vehicleRoot.position.x = vehicleLaneOffset;
    vehicleRoot.rotation.y = Math.PI;
    scene.add(vehicleRoot);

    function createGroundShadowTexture() {
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 512;
        const ctx = canvas.getContext("2d");
        const shadowGradient = ctx.createRadialGradient(128, 256, 24, 128, 256, 250);
        shadowGradient.addColorStop(0, "rgba(0, 0, 0, 0.72)");
        shadowGradient.addColorStop(0.55, "rgba(0, 0, 0, 0.4)");
        shadowGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = shadowGradient;
        ctx.fillRect(0, 0, 256, 512);
        return new THREE.CanvasTexture(canvas);
    }

    const groundShadowGeo = new THREE.PlaneGeometry(2.8, 5.4);
    const groundShadowMat = new THREE.MeshBasicMaterial({
        map: createGroundShadowTexture(),
        transparent: true,
        opacity: 0.55,
        depthWrite: false
    });
    const groundShadow = new THREE.Mesh(groundShadowGeo, groundShadowMat);
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.set(vehicleLaneOffset, 0.003, 0);
    scene.add(groundShadow);

    // =========================================================================
    // 4. LOAD AND FIT THE ORIGINAL GLTF VEHICLE
    // =========================================================================
    const animatedWheels = [];
    const loader = new THREE.GLTFLoader();
    loader.load(
        "assets/models/car.optimized.glb",
        (gltf) => {
            const model = gltf.scene;
            const bounds = new THREE.Box3().setFromObject(model);
            const size = bounds.getSize(new THREE.Vector3());
            const center = bounds.getCenter(new THREE.Vector3());
            const largestDimension = Math.max(size.x, size.y, size.z);

            if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
                showLoadingError("The 3D vehicle model has invalid dimensions.");
                return;
            }

            const scale = 4.65 / largestDimension;
            model.scale.setScalar(scale);
            model.position.set(
                -center.x * scale,
                -bounds.min.y * scale,
                -center.z * scale
            );
            model.traverse((object) => {
                if (object.isMesh) {
                    object.castShadow = true;
                    object.receiveShadow = true;

                    if (object.name.toLowerCase().includes("wheel") && object.geometry) {
                        object.geometry = object.geometry.clone();
                        object.geometry.computeBoundingBox();
                        const wheelCenter = object.geometry.boundingBox.getCenter(new THREE.Vector3());
                        const wheelSize = object.geometry.boundingBox.getSize(new THREE.Vector3());
                        object.geometry.translate(-wheelCenter.x, -wheelCenter.y, -wheelCenter.z);
                        object.position.add(wheelCenter);

                        const radius = Math.max(wheelSize.y, wheelSize.z) * scale * 0.5;
                        if (radius > 0) {
                            animatedWheels.push({
                                mesh: object,
                                initialRotation: object.rotation.x,
                                radius
                            });
                        }
                    }
                }
            });
            vehicleRoot.add(model);

            const parkedEvCar = new THREE.Group();
            parkedEvCar.position.set(0, 0.02, 2.15);
            parkedEvCar.rotation.y = Math.PI;
            parkedEvCar.add(model.clone(true));
            evStationRoot.add(parkedEvCar);

            const modelWidth = size.x * scale;
            const modelHeight = size.y * scale;
            const modelLength = size.z * scale;
            const frontZ = modelLength * 0.5;
            const headlightSpacing = modelWidth * 0.27;
            const headlightHeight = modelHeight * 0.34;
            const reflectionCanvas = document.createElement("canvas");
            reflectionCanvas.width = 128;
            reflectionCanvas.height = 512;
            const reflectionContext = reflectionCanvas.getContext("2d");
            const reflectionGradient = reflectionContext.createRadialGradient(64, 256, 8, 64, 256, 220);
            reflectionGradient.addColorStop(0, "rgba(205, 229, 255, 0.55)");
            reflectionGradient.addColorStop(0.45, "rgba(163, 204, 255, 0.24)");
            reflectionGradient.addColorStop(1, "rgba(145, 190, 255, 0)");
            reflectionContext.fillStyle = reflectionGradient;
            reflectionContext.fillRect(0, 0, reflectionCanvas.width, reflectionCanvas.height);

            const reflectionTexture = new THREE.CanvasTexture(reflectionCanvas);
            const reflectionMaterial = new THREE.MeshBasicMaterial({
                map: reflectionTexture,
                color: 0xb9d9ff,
                transparent: true,
                opacity: 0.38,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                side: THREE.DoubleSide
            });

            [-1, 1].forEach((side) => {
                const target = new THREE.Object3D();
                target.position.set(side * headlightSpacing * 0.85, 0.02, frontZ + 7);
                const headlight = new THREE.SpotLight(0xdcecff, 7, 15, Math.PI / 7, 0.72, 1.5);
                headlight.position.set(side * headlightSpacing, headlightHeight, frontZ - 0.05);
                headlight.target = target;
                vehicleRoot.add(headlight, target);

                const roadReflection = new THREE.Mesh(
                    new THREE.PlaneGeometry(1.5, 6),
                    reflectionMaterial
                );
                roadReflection.rotation.x = -Math.PI / 2;
                roadReflection.position.set(side * headlightSpacing, 0.025, frontZ + 0.4);
                vehicleRoot.add(roadReflection);
            });

            const rearLightMaterial = new THREE.MeshBasicMaterial({
                color: 0xff1024,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                side: THREE.DoubleSide
            });
            const rearLightSpacing = modelWidth * 0.32;
            const rearZ = -modelLength * 0.5 - 0.035;

            [-1, 1].forEach((side) => {
                const rearLight = new THREE.Mesh(
                    new THREE.PlaneGeometry(0.28, 0.075),
                    rearLightMaterial
                );
                rearLight.position.set(side * rearLightSpacing, modelHeight * 0.3, rearZ);
                vehicleRoot.add(rearLight);

                const rearGlow = new THREE.PointLight(0xff1024, 1.2, 3.6, 2);
                rearGlow.position.set(side * rearLightSpacing, modelHeight * 0.3, rearZ);
                vehicleRoot.add(rearGlow);
            });

            const rearReflectionCanvas = document.createElement("canvas");
            rearReflectionCanvas.width = 256;
            rearReflectionCanvas.height = 256;
            const rearReflectionContext = rearReflectionCanvas.getContext("2d");
            const rearReflectionGradient = rearReflectionContext.createRadialGradient(128, 128, 8, 128, 128, 125);
            rearReflectionGradient.addColorStop(0, "rgba(255, 20, 42, 0.42)");
            rearReflectionGradient.addColorStop(0.5, "rgba(220, 14, 35, 0.18)");
            rearReflectionGradient.addColorStop(1, "rgba(190, 10, 28, 0)");
            rearReflectionContext.fillStyle = rearReflectionGradient;
            rearReflectionContext.fillRect(0, 0, 256, 256);

            const rearReflection = new THREE.Mesh(
                new THREE.PlaneGeometry(3.2, 3.2),
                new THREE.MeshBasicMaterial({
                    map: new THREE.CanvasTexture(rearReflectionCanvas),
                    transparent: true,
                    opacity: 0.16,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    side: THREE.DoubleSide
                })
            );
            rearReflection.rotation.x = -Math.PI / 2;
            rearReflection.position.set(0, 0.018, rearZ - 1.1);
            vehicleRoot.add(rearReflection);
            loadingStatus.remove();
            if (prefersReducedMotion) renderer.render(scene, camera);
        },
        undefined,
        (error) => {
            console.error("Unable to load assets/models/car.optimized.glb:", error);
            showLoadingError("The 3D vehicle could not be loaded. Please reload the page.");
        }
    );

    const showStationError = (message) => {
        stationLoadFailed = true;
        if (!stationStatus) return;
        stationStatus.classList.add("is-error");
        stationStatus.setAttribute("role", "alert");
        stationStatus.textContent = message;
        if (stationProgress > 0.02) stationStatus.classList.add("is-visible");
    };

    if (stationStatus) stationStatus.textContent = "Loading petrol station model...";
    loader.load(
        "assets/models/energy-station.scene-optimized.glb",
        (gltf) => {
            const model = gltf.scene;
            const bounds = new THREE.Box3().setFromObject(model);
            const size = bounds.getSize(new THREE.Vector3());
            const largestDimension = Math.max(size.x, size.y, size.z);

            if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
                showStationError("The petrol station model has invalid dimensions.");
                return;
            }

            model.position.y = -bounds.min.y;
            model.traverse((object) => {
                if (!object.isMesh) return;
                const name = object.name.toLowerCase();
                object.castShadow = /canopy|fuel-pump|shop-facade|shop-roof|forecourt-car|station-pylon|price-totem/.test(name);
                object.receiveShadow = true;
            });
            stationRoot.add(model);
            stationRoot.updateMatrixWorld(true);
            stationBounds = new THREE.Box3().setFromObject(stationRoot);
            stationModelLoaded = true;
            buildStationCameraPoints();
            buildEvCameraPath();
            updateCameraTourProgress(cameraTourProgress);
            updateEvProgress(evProgress);
            stationRoot.visible = stationProgress > 0.01;
            stationShadowLight.visible = stationRoot.visible;
            if (stationStatus) stationStatus.remove();
            if (prefersReducedMotion) renderer.render(scene, camera);
        },
        undefined,
        (error) => {
            console.error("Unable to load assets/models/energy-station.scene-optimized.glb:", error);
            showStationError("The petrol station model could not be loaded. Please reload the page.");
        }
    );

    // --- Atmospheric Speed Particles Stream ---
    const particleCount = 260;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3] = (Math.random() - 0.5) * 22;
        particlePositions[i * 3 + 1] = Math.random() * 5.8 + 0.3;
        particlePositions[i * 3 + 2] = -Math.random() * 95 - 8;
        particleSpeeds[i] = Math.random() * 0.7 + 0.7;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
        color: 0x00ff87,
        size: 0.07,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // Update HUD Tag
    const hudTag = document.querySelector(".hud-tag.top-left span:last-child");
    if (hudTag) hudTag.textContent = "3D VEHICLE // ACTIVE";

    // --- Mouse Parallax & Dynamic Tracking ---
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let servicesProgress = 0;
    const buildStationCameraPoints = () => {
        if (!stationBounds || stationBounds.isEmpty()) return;

        const center = stationBounds.getCenter(new THREE.Vector3());
        const size = stationBounds.getSize(new THREE.Vector3());
        const halfFovY = THREE.MathUtils.degToRad(camera.fov) * 0.5;
        const halfFovX = Math.atan(Math.tan(halfFovY) * camera.aspect);
        const cameraDirections = [
            { direction: new THREE.Vector3(0.28, 0.28, 1), focus: new THREE.Vector3(0, 0, 0) },
            { direction: new THREE.Vector3(-0.88, 0.2, 0.68), focus: new THREE.Vector3(-size.x * 0.08, size.y * 0.04, 0) },
            { direction: new THREE.Vector3(-0.12, 0.9, 0.36), focus: new THREE.Vector3(0, size.y * 0.06, 0) },
            { direction: new THREE.Vector3(1, 0.22, -0.24), focus: new THREE.Vector3(size.x * 0.06, 0, 0) },
            { direction: new THREE.Vector3(0.16, 0.24, -1), focus: new THREE.Vector3(0, -size.y * 0.03, 0) }
        ];
        const corners = [];
        for (let x = 0; x <= 1; x++) {
            for (let y = 0; y <= 1; y++) {
                for (let z = 0; z <= 1; z++) {
                    corners.push(new THREE.Vector3(
                        x ? stationBounds.max.x : stationBounds.min.x,
                        y ? stationBounds.max.y : stationBounds.min.y,
                        z ? stationBounds.max.z : stationBounds.min.z
                    ));
                }
            }
        }

        stationCameraPoints.length = 0;
        cameraDirections.forEach((view) => {
            const direction = view.direction.clone().normalize();
            const target = center.clone().add(view.focus);
            const forward = direction.clone().negate();
            const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
            const up = new THREE.Vector3().crossVectors(right, forward).normalize();
            let fitDistance = 0;

            corners.forEach((corner) => {
                const offset = corner.clone().sub(target);
                const depth = offset.dot(direction);
                fitDistance = Math.max(
                    fitDistance,
                    depth + Math.abs(offset.dot(right)) / Math.tan(halfFovX),
                    depth + Math.abs(offset.dot(up)) / Math.tan(halfFovY)
                );
            });

            stationCameraPoints.push({
                position: target.clone().addScaledVector(direction, fitDistance * 1.12),
                target
            });
        });
    };

    const evCameraStages = [
        { title: "Station overview", description: "A wide view of the electric charging environment." },
        { title: "Vehicle approach", description: "Moving closer to the parked electric vehicle." },
        { title: "Vehicle detail", description: "A closer view within the charging bay." },
        { title: "Charging unit", description: "Moving toward the charging equipment." },
        { title: "Connector detail", description: "A close view of the flexible cable and connector." },
        { title: "Charging point", description: "An alternate angle on the charging equipment." },
        { title: "Station overview", description: "A wide view of the complete EV station." }
    ];
    let activeEvStage = -1;

    const buildEvCameraPath = () => {
        const stationEnd = stationCameraPoints.length
            ? stationCameraPoints[stationCameraPoints.length - 1]
            : { position: stationCameraPosition.clone(), target: stationCameraTarget.clone() };
        const framing = compactViewport ? 1.16 : 1;
        const localPoint = (x, y, z) => new THREE.Vector3(x, y, z).add(evStationRoot.position);
        const widePosition = localPoint(0, 15 * framing, 42 * framing);
        const wideTarget = localPoint(0, 2.5, 0);
        const positions = [
            stationEnd.position.clone(),
            widePosition,
            localPoint(-9 * framing, 6.6 * framing, 20 * framing),
            localPoint(-5 * framing, 3.8 * framing, 10 * framing),
            localPoint(8 * framing, 2.5 * framing, 9 * framing),
            localPoint(4.5 * framing, 2 * framing, 5.3 * framing),
            localPoint(-3.5 * framing, 3 * framing, 3.8 * framing),
            widePosition.clone()
        ];
        const targets = [
            stationEnd.target.clone(),
            wideTarget,
            localPoint(0, 1.1, 2.15),
            localPoint(0, 1.05, 2.15),
            localPoint(1.32, 1.18, 2.62),
            localPoint(1.32, 1.18, 2.62),
            localPoint(4.05, 1.2, -3.8),
            wideTarget.clone()
        ];

        evCameraPath = new THREE.CatmullRomCurve3(positions, false, "centripetal", 0.5);
        evCameraTargetPath = new THREE.CatmullRomCurve3(targets, false, "centripetal", 0.5);
    };

    const updateEvStage = (progress) => {
        const stageIndex = Math.round(progress * (evCameraStages.length - 1));
        if (stageIndex === activeEvStage) return;
        activeEvStage = stageIndex;

        const stage = evCameraStages[stageIndex];
        evStageIndexLabel.textContent = `EV NETWORK / ${String(stageIndex + 1).padStart(2, "0")}`;
        evStageTitle.textContent = stage.title;
        evStageDescription.textContent = stage.description;

        if (prefersReducedMotion || typeof gsap === "undefined") return;

        gsap.killTweensOf(evStageCopy);
        gsap.fromTo(evStageCopy, {
            autoAlpha: 0.72,
            y: 5
        }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.28,
            ease: "power2.out"
        });
    };

    const updateEvProgress = (progress) => {
        evProgress = Math.max(0, Math.min(1, progress));
        const evActive = evProgress > 0.005;
        networkSection.classList.toggle("is-ev-active", evActive);
        if (hudTag) hudTag.textContent = evActive ? "EV NETWORK // ACTIVE" : "3D VEHICLE // ACTIVE";
        evStationRoot.visible = evActive;
        if (evProgress > 0.4) {
            stationRoot.visible = false;
        } else if (stationProgress > 0.01 && stationModelLoaded) {
            stationRoot.visible = true;
        }
        evKeyLight.intensity = 1.7 * evProgress;
        evCoolFill.intensity = 0.85 * evProgress;
        evCanopyLights.forEach((light) => {
            light.intensity = 0.8 * evProgress;
        });
        scene.fog.far = 58 + evProgress * 120;
        renderer.toneMappingExposure = 1.35 - stationProgress * 0.35 + evProgress * 0.08;

        const roadTravelVisible = evProgress > 0.025 && evProgress < 0.32;
        laneDashes.forEach((dash) => {
            dash.visible = stationProgress < 0.15 || roadTravelVisible;
        });
        cyberArches.forEach((arch) => {
            arch.visible = stationProgress < 0.15 || (evProgress > 0.04 && evProgress < 0.24);
        });
        leftRail.visible = stationProgress < 0.15 || roadTravelVisible;
        rightRail.visible = stationProgress < 0.15 || roadTravelVisible;
        particleSystem.visible = stationProgress < 0.15 || (evProgress > 0.025 && evProgress < 0.28);
        updateEvStage(evProgress);

        if (prefersReducedMotion) {
            if (evCameraPath) {
                evCameraPath.getPoint(evProgress, camera.position);
                evCameraTargetPath.getPoint(evProgress, cameraTarget);
            } else {
                camera.position.lerpVectors(initialCameraPosition, stationCameraPosition, stationProgress);
                cameraTarget.lerpVectors(initialCameraTarget, stationCameraTarget, stationProgress);
            }
            camera.lookAt(cameraTarget);
            renderer.render(scene, camera);
        }
    };

    buildEvCameraPath();

    const updateCameraTourProgress = (progress) => {
        cameraTourProgress = Math.max(0, Math.min(1, progress));
        if (stationCameraPoints.length) {
            const pointPosition = cameraTourProgress * (stationCameraPoints.length - 1);
            const startIndex = Math.min(Math.floor(pointPosition), stationCameraPoints.length - 1);
            const endIndex = Math.min(startIndex + 1, stationCameraPoints.length - 1);
            const segmentProgress = pointPosition - startIndex;
            const startPoint = stationCameraPoints[startIndex];
            const endPoint = stationCameraPoints[endIndex];

            stationCameraPosition.lerpVectors(startPoint.position, endPoint.position, segmentProgress);
            stationCameraTarget.lerpVectors(startPoint.target, endPoint.target, segmentProgress);
        }

        const activeIndex = Math.round(cameraTourProgress * (tourPoints.length - 1));
        tourPoints.forEach((point, index) => {
            point.classList.toggle("is-active", index === activeIndex);
            if (index === activeIndex) {
                point.setAttribute("aria-current", "step");
            } else {
                point.removeAttribute("aria-current");
            }
        });

        if (prefersReducedMotion) {
            camera.position.lerpVectors(initialCameraPosition, stationCameraPosition, stationProgress);
            cameraTarget.lerpVectors(initialCameraTarget, stationCameraTarget, stationProgress);
            camera.lookAt(cameraTarget);
            renderer.render(scene, camera);
        }
    };

    const updateStationProgress = (progress) => {
        stationProgress = progress;
        const stationActive = stationProgress > 0.01;
        stationRoot.visible = stationActive && stationModelLoaded;
        stationShadowLight.visible = stationRoot.visible;
        stationShadowLight.intensity = 0.85 * stationProgress;
        renderer.toneMappingExposure = 1.35 - stationProgress * 0.35;
        ambientLight.intensity = 0.9 - stationProgress * 0.25;
        overheadLight.intensity = 2.4 - stationProgress * 0.75;
        petrolLight.intensity = 1.2 - stationProgress * 0.35;
        evLight.intensity = 1.2 - stationProgress * 0.45;
        frontFillLight.intensity = 0.8 - stationProgress * 0.3;

        laneDashes.forEach((dash) => {
            dash.visible = stationProgress < 0.15;
        });
        cyberArches.forEach((arch) => {
            arch.visible = stationProgress < 0.15;
        });
        leftRail.visible = stationProgress < 0.15;
        rightRail.visible = stationProgress < 0.15;
        particleSystem.visible = stationProgress < 0.15;

        if (stationStatus && !stationModelLoaded) {
            stationStatus.textContent = stationLoadFailed
                ? stationStatus.textContent
                : "Loading petrol station model...";
            if (stationActive) {
                stationStatus.classList.add("is-visible");
            } else if (!stationLoadFailed) {
                stationStatus.classList.remove("is-visible");
            }
        } else if (stationStatus && stationLoadFailed && stationActive) {
            stationStatus.classList.add("is-visible");
        }

        if (prefersReducedMotion) {
            camera.position.lerpVectors(initialCameraPosition, stationCameraPosition, stationProgress);
            cameraTarget.lerpVectors(initialCameraTarget, stationCameraTarget, stationProgress);
            camera.lookAt(cameraTarget);
            renderer.render(scene, camera);
        }
    };

    const onMouseMove = (e) => {
        const rect = heroSection.getBoundingClientRect();
        const clientX = e.clientX - rect.left;
        const clientY = e.clientY - rect.top;

        mouse.targetX = Math.max(-1, Math.min(1, (clientX / rect.width) * 2 - 1));
        mouse.targetY = Math.max(-1, Math.min(1, -(clientY / rect.height) * 2 + 1));
    };

    heroSection.addEventListener("pointermove", onMouseMove, { passive: true });
    heroSection.addEventListener("pointerleave", () => {
        mouse.targetX = 0;
        mouse.targetY = 0;
    }, { passive: true });

    stationSection.addEventListener("pointermove", (e) => {
        mouse.targetX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
        mouse.targetY = Math.max(-1, Math.min(1, -(e.clientY / window.innerHeight) * 2 + 1));
    }, { passive: true });
    stationSection.addEventListener("pointerleave", () => {
        mouse.targetX = 0;
        mouse.targetY = 0;
    }, { passive: true });

    networkSection.addEventListener("pointermove", (e) => {
        mouse.targetX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
        mouse.targetY = Math.max(-1, Math.min(1, -(e.clientY / window.innerHeight) * 2 + 1));
    }, { passive: true });
    networkSection.addEventListener("pointerleave", () => {
        mouse.targetX = 0;
        mouse.targetY = 0;
    }, { passive: true });

    if (servicesSection) {
        servicesSection.addEventListener("pointermove", (e) => {
            mouse.targetX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
            mouse.targetY = Math.max(-1, Math.min(1, -(e.clientY / window.innerHeight) * 2 + 1));
        }, { passive: true });
        servicesSection.addEventListener("pointerleave", () => {
            mouse.targetX = 0;
            mouse.targetY = 0;
        }, { passive: true });
    }

    const updateServicesProgress = (progress) => {
        servicesProgress = Math.max(0, Math.min(1, progress));
        if (prefersReducedMotion) {
            renderer.render(scene, camera);
        }
    };

    // --- GSAP ScrollTrigger Integration ---
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.create({
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
            onUpdate: (self) => {
                scrollProgress = self.progress;
            }
        });

        ScrollTrigger.create({
            trigger: stationSection,
            start: "top 82%",
            end: "top 24%",
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateStationProgress(self.progress),
            onLeaveBack: () => updateStationProgress(0)
        });

        ScrollTrigger.create({
            trigger: stationSection,
            start: "top 26%",
            end: "bottom 20%",
            scrub: 1.2,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateCameraTourProgress(self.progress),
            onEnter: () => stationTour.classList.add("is-visible"),
            onEnterBack: () => stationTour.classList.add("is-visible"),
            onLeaveBack: () => {
                stationTour.classList.remove("is-visible");
                updateCameraTourProgress(0);
            },
            onLeave: () => {
                stationTour.classList.remove("is-visible");
                updateCameraTourProgress(1);
            }
        });

        ScrollTrigger.create({
            trigger: networkSection,
            start: "top 20%",
            end: "bottom 20%",
            scrub: 1.4,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateEvProgress(self.progress),
            onEnter: () => updateEvProgress(0.01),
            onEnterBack: () => updateEvProgress(0.99),
            onLeaveBack: () => updateEvProgress(0),
            onLeave: () => updateEvProgress(1)
        });

        if (servicesSection) {
            ScrollTrigger.create({
                trigger: servicesSection,
                start: "top 75%",
                end: "bottom bottom",
                scrub: 1.2,
                invalidateOnRefresh: true,
                onUpdate: (self) => updateServicesProgress(self.progress),
                onLeaveBack: () => updateServicesProgress(0)
            });
        }

        ScrollTrigger.refresh();
    } else {
        window.addEventListener("scroll", () => {
            const hero = document.getElementById("hero");
            if (hero) {
                const heroHeight = hero.offsetHeight || window.innerHeight;
                scrollProgress = Math.min(Math.max(window.scrollY / heroHeight, 0), 1);
            }

            const stationStart = stationSection.offsetTop - window.innerHeight * 0.82;
            const stationEnd = stationSection.offsetTop - window.innerHeight * 0.24;
            const stationRange = Math.max(stationEnd - stationStart, 1);
            updateStationProgress(Math.min(Math.max((window.scrollY - stationStart) / stationRange, 0), 1));

            const tourStart = stationSection.offsetTop - window.innerHeight * 0.26;
            const tourEnd = stationSection.offsetTop + stationSection.offsetHeight - window.innerHeight * 0.2;
            const tourRange = Math.max(tourEnd - tourStart, 1);
            stationTour.classList.toggle("is-visible", window.scrollY >= tourStart && window.scrollY <= tourEnd);
            updateCameraTourProgress(Math.min(Math.max((window.scrollY - tourStart) / tourRange, 0), 1));

            const evStart = networkSection.offsetTop - window.innerHeight * 0.2;
            const evEnd = networkSection.offsetTop + networkSection.offsetHeight - window.innerHeight * 0.2;
            const evRange = Math.max(evEnd - evStart, 1);
            updateEvProgress(Math.min(Math.max((window.scrollY - evStart) / evRange, 0), 1));

            if (servicesSection) {
                const servicesStart = servicesSection.offsetTop - window.innerHeight * 0.75;
                const servicesEnd = document.documentElement.scrollHeight - window.innerHeight;
                const servicesRange = Math.max(servicesEnd - servicesStart, 1);
                updateServicesProgress(Math.min(Math.max((window.scrollY - servicesStart) / servicesRange, 0), 1));
            }
        }, { passive: true });
    }

    // --- Responsive Viewport Resizing ---
    let isVisible = !("IntersectionObserver" in window);
    let animationFrameId = null;
    const clock = new THREE.Clock();
    const cameraPositionTarget = new THREE.Vector3();
    const cameraLookAtTarget = new THREE.Vector3();
    const stationCameraPositionTarget = new THREE.Vector3();
    const stationCameraLookAtTarget = new THREE.Vector3();
    const onResize = () => {
        const newWidth = container.clientWidth;
        const newHeight = container.clientHeight;
        if (!newWidth || !newHeight) return;

        compactViewport = newWidth < 768;
        camera.fov = compactViewport ? 56 : 40;
        baseCameraPos.y = compactViewport ? 2.15 : 1.8;
        baseCameraPos.z = compactViewport ? 9 : 6.4;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
        buildStationCameraPoints();
        buildEvCameraPath();
        updateCameraTourProgress(cameraTourProgress);
    };

    window.addEventListener("resize", onResize, { passive: true });

    // Optimization: Sleep loop when scrolled away, keep persistent across all content
    if ("IntersectionObserver" in window) {
        const visibleSections = new Set();
        const observer = new IntersectionObserver((entries) => {
            const wasVisible = isVisible;
            entries.forEach((entry) => {
                if (entry.isIntersecting) visibleSections.add(entry.target);
                else visibleSections.delete(entry.target);
            });

            isVisible = visibleSections.size > 0;
            if (wasVisible && !isVisible && animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            } else if (!wasVisible && isVisible) {
                clock.getDelta();
                animate();
            }
        }, { threshold: 0.02 });
        if (heroSection) observer.observe(heroSection);
        if (stationSection) observer.observe(stationSection);
        if (networkSection) observer.observe(networkSection);
        if (servicesSection) observer.observe(servicesSection);
        if (footerSection) observer.observe(footerSection);
    }

    // --- Cinematic Animation Loop ---
    const driveSpeed = 30.0;

    function animate() {
        if (!isVisible) return;
        if (!prefersReducedMotion) animationFrameId = requestAnimationFrame(animate);

        const delta = Math.min(clock.getDelta(), 0.05);
        const time = prefersReducedMotion ? 0 : clock.getElapsedTime();
        if (prefersReducedMotion) {
            renderer.render(scene, camera);
            return;
        }
        const easing = 1 - Math.exp(-delta * 5);

        // 1. Mouse Lerping (Smooth Easing)
        mouse.x += (mouse.targetX - mouse.x) * easing;
        mouse.y += (mouse.targetY - mouse.y) * easing;

        // 2. Highway Center Dashes Continuous Flow
        const dashStep = driveSpeed * delta;
        laneDashes.forEach((dash) => {
            dash.position.z += dashStep;
            if (dash.position.z > 18) {
                dash.position.z -= 175;
            }
        });

        // 3. Cyber Highway Overhead Portals Flow
        cyberArches.forEach((arch) => {
            arch.position.z += dashStep * 0.9;
            if (arch.position.z > 18) {
                arch.position.z -= 108;
            }
        });

        // 4. Subtle Vehicle Dynamics
        const scrollFactor = scrollProgress;
        const forwardTravel = -scrollFactor * 6;
        const suspensionY = Math.sin(time * 3.2) * 0.008;
        vehicleRoot.position.y = suspensionY;
        vehicleRoot.position.z += (forwardTravel - vehicleRoot.position.z) * easing;
        vehicleRoot.rotation.y = Math.PI + mouse.x * 0.035;
        vehicleRoot.rotation.x = -mouse.y * 0.015;
        groundShadow.position.x = vehicleRoot.position.x;
        groundShadow.position.z = vehicleRoot.position.z;
        animatedWheels.forEach((wheel) => {
            wheel.mesh.rotation.x = wheel.initialRotation - vehicleRoot.position.z / wheel.radius;
        });

        // 5. Atmospheric Speed Particles Flow
        const positions = particleGeo.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
            positions[i * 3 + 2] += driveSpeed * particleSpeeds[i] * delta * 1.4;
            if (positions[i * 3 + 2] > 14) {
                positions[i * 3 + 2] = -95;
                positions[i * 3] = (Math.random() - 0.5) * 22;
                positions[i * 3 + 1] = Math.random() * 5.8 + 0.3;
            }
        }
        particleGeo.attributes.position.needsUpdate = true;

        // 6. Subtle Cinematic Camera Sway & GSAP Scroll Choreography
        const cinematicSwayX = Math.sin(time * 0.65) * 0.05;
        const cinematicSwayY = Math.cos(time * 0.5) * 0.03;

        const targetCamX = baseCameraPos.x + scrollFactor * 0.25 + mouse.x * 0.4 + cinematicSwayX;
        const targetCamY = baseCameraPos.y + scrollFactor * 0.12 + mouse.y * 0.2 + cinematicSwayY;
        const targetCamZ = baseCameraPos.z + vehicleRoot.position.z - scrollFactor * 0.25;

        cameraPositionTarget.set(targetCamX, targetCamY, targetCamZ);
        stationCameraPositionTarget.copy(stationCameraPosition);
        stationCameraPositionTarget.x += mouse.x * 0.28;
        stationCameraPositionTarget.y -= mouse.y * 0.12;
        cameraPositionTarget.lerp(stationCameraPositionTarget, stationProgress);
        if (evProgress > 0.001 && evCameraPath) {
            evCameraPath.getPoint(evProgress, cameraPositionTarget);
            cameraPositionTarget.x += mouse.x * 0.18;
            cameraPositionTarget.y -= mouse.y * 0.08;
        }
        if (servicesProgress > 0.001) {
            const overviewPos = new THREE.Vector3(
                mouse.x * 0.6,
                compactViewport ? 14 : 11,
                compactViewport ? -48 : -40
            );
            cameraPositionTarget.lerp(overviewPos, servicesProgress);
        }
        camera.position.lerp(cameraPositionTarget, easing);

        cameraLookAtTarget.set(
            vehicleRoot.position.x - (compactViewport ? 0.45 : 0) + mouse.x * 0.1 + cinematicSwayX * 0.2,
            (compactViewport ? 1 : 0.62) + scrollFactor * 0.08,
            vehicleRoot.position.z
        );
        stationCameraLookAtTarget.copy(stationCameraTarget);
        stationCameraLookAtTarget.x += mouse.x * 0.16;
        stationCameraLookAtTarget.y -= mouse.y * 0.08;
        cameraLookAtTarget.lerp(stationCameraLookAtTarget, stationProgress);
        if (evProgress > 0.001 && evCameraTargetPath) {
            evCameraTargetPath.getPoint(evProgress, cameraLookAtTarget);
            cameraLookAtTarget.x += mouse.x * 0.1;
            cameraLookAtTarget.y -= mouse.y * 0.05;
        }
        if (servicesProgress > 0.001) {
            const overviewTarget = new THREE.Vector3(0, 1.2, -90);
            cameraLookAtTarget.lerp(overviewTarget, servicesProgress);
        }
        cameraTarget.lerp(cameraLookAtTarget, easing);
        camera.lookAt(cameraTarget);

        renderer.render(scene, camera);
    }

    animate();
}
