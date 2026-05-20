import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';
import { 
  Play, 
  Pause, 
  Square, 
  Navigation, 
  Milestone, 
  Clock, 
  Coins, 
  Save, 
  Trash2,
  Compass,
  AlertTriangle,
  Flame,
  Flag,
  Map as MapIcon
} from 'lucide-react';

const getNow = () => Date.now();

// Helper function to interpolate points along a route segment for smooth tracking simulation
const interpolateRoute = (points, stepDist) => {
  if (points.length < 2) return points;
  const interpolated = [];
  
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    
    const latLng1 = L.latLng(p1[0], p1[1]);
    const latLng2 = L.latLng(p2[0], p2[1]);
    const dist = latLng1.distanceTo(latLng2);
    
    if (dist < 0.5) continue;
    
    interpolated.push(p1);
    
    if (dist > stepDist) {
      const numSteps = Math.floor(dist / stepDist);
      for (let j = 1; j <= numSteps; j++) {
        const fraction = j / (numSteps + 1);
        const lat = p1[0] + (p2[0] - p1[0]) * fraction;
        const lng = p1[1] + (p2[1] - p1[1]) * fraction;
        interpolated.push([lat, lng]);
      }
    }
  }
  
  const lastPoint = points[points.length - 1];
  if (interpolated.length === 0) {
    interpolated.push(lastPoint);
  } else {
    const lastAdded = interpolated[interpolated.length - 1];
    if (L.latLng(lastAdded[0], lastAdded[1]).distanceTo(L.latLng(lastPoint[0], lastPoint[1])) > 0.5) {
      interpolated.push(lastPoint);
    }
  }
  
  return interpolated;
};

const DashboardMap = ({ user, onSaveRoute }) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const pathOutlineRef = useRef(null);
  const pathRef = useRef(null);
  const markerRef = useRef(null);
  const destMarkerRef = useRef(null);
  const plannedLineRef = useRef(null);
  const startMarkerRef = useRef(null);
  
  const watchIdRef = useRef(null);
  const simIntervalRef = useRef(null);

  const lastGpsPointRef = useRef(null);
  const lastGpsTimeRef = useRef(null);
  const simRoutePointsRef = useRef(null);
  const simRouteIndexRef = useRef(null);

  const [trackingState, setTrackingState] = useState('idle'); // 'idle', 'tracking', 'paused'

  const trackingStateRef = useRef(trackingState);
  useEffect(() => {
    trackingStateRef.current = trackingState;
  }, [trackingState]);
  const [trackingMode, setTrackingMode] = useState('sim'); // 'gps', 'sim'
  const [currentCoords, setCurrentCoords] = useState([19.4326, -99.1332]); // Default CDMX
  const [startCoords, setStartCoords] = useState([19.4326, -99.1332]);
  
  // Simulation presets state
  const [presets, setPresets] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState(null);

  // Tracking stats
  const [routePoints, setRoutePoints] = useState([]);
  const [distance, setDistance] = useState(0); // in meters
  const [steps, setSteps] = useState(0);
  const [calories, setCalories] = useState(0);
  const [duration, setDuration] = useState(0); // in seconds
  
  // Save Route Modal
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [routeName, setRouteName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  // Timer effect
  useEffect(() => {
    let timer;
    if (trackingState === 'tracking') {
      timer = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [trackingState]);

  // Helper to obtain initial location
  const getInitialPosition = async () => {
    try {
      if (Capacitor.isNativePlatform()) {
        await Geolocation.requestPermissions();
        const coordinates = await Geolocation.getCurrentPosition({
          enableHighAccuracy: true,
          timeout: 7000
        });
        return [coordinates.coords.latitude, coordinates.coords.longitude];
      } else {
        return new Promise((resolve, reject) => {
          if (!navigator.geolocation) {
            reject(new Error('Geolocation not supported by browser'));
            return;
          }
          navigator.geolocation.getCurrentPosition(
            (pos) => resolve([pos.coords.latitude, pos.coords.longitude]),
            (err) => reject(err),
            { enableHighAccuracy: true, timeout: 5000 }
          );
        });
      }
    } catch (err) {
      console.warn('Geolocation failed or permission denied, using default CDMX coords.', err);
      throw err;
    }
  };

  // Generate presets based on coordinates
  const generatePresets = (coords) => {
    const list = [
      {
        id: 'corta',
        name: 'Circuito Parque del Barrio',
        desc: 'Caminata corta alrededor de un parque urbano local. Ideal para calentar.',
        lat: coords[0] + 0.004,
        lng: coords[1] + 0.003,
        estimatedDist: 600, // in meters
      },
      {
        id: 'media',
        name: 'Ruta Deportiva y Avenidas',
        desc: 'Ruta de distancia media por andadores peatonales amplios y arbolados.',
        lat: coords[0] - 0.011,
        lng: coords[1] + 0.009,
        estimatedDist: 1800, // in meters
      },
      {
        id: 'larga',
        name: 'Reto Bosque y Senderos',
        desc: 'Caminata de resistencia en ruta boscosa simulada. Máxima recompensa.',
        lat: coords[0] + 0.022,
        lng: coords[1] - 0.018,
        estimatedDist: 3800, // in meters
      }
    ];
    setPresets(list);
  };

  // Leaflet Map Initialization
  useEffect(() => {
    if (!mapRef.current && mapContainerRef.current) {
      // Create Map
      mapRef.current = L.map(mapContainerRef.current, {
        zoomControl: false
      }).setView(currentCoords, 16);

      // Add Tile Layer (Dark Mode Theme)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(mapRef.current);

      // Add Zoom Control on top right
      L.control.zoom({
        position: 'topright'
      }).addTo(mapRef.current);

      // Create Polyline for Path Outline (Strava/Nike Style)
      pathOutlineRef.current = L.polyline([], {
        color: '#000000',
        weight: 9,
        opacity: 0.6,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(mapRef.current);

      // Create Polyline for Path Core
      pathRef.current = L.polyline([], {
        color: '#22c55e',
        weight: 5,
        opacity: 1.0,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(mapRef.current);

      // Click listener on map to select custom destinations
      mapRef.current.on('click', (e) => {
        if (trackingStateRef.current !== 'idle') return;
        const { lat, lng } = e.latlng;
        const customPreset = {
          id: 'custom',
          name: 'Destino Seleccionado',
          desc: `Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          lat,
          lng,
          estimatedDist: 0
        };
        handlePresetSelectRef.current(customPreset);
      });
    }

    // Try to get initial user location on mount
    const fetchLocation = async () => {
      try {
        const coords = await getInitialPosition();
        setCurrentCoords(coords);
        setStartCoords(coords);
        generatePresets(coords);
        if (mapRef.current) {
          mapRef.current.setView(coords, 16);
          updateMarker(coords);
        }
      } catch {
        // Safe fallback
        setStartCoords(currentCoords);
        generatePresets(currentCoords);
      }
    };
    fetchLocation();

    // Clean up map on unmount
    return () => {
      stopGPSWatch();
      stopSimulation();
      if (startMarkerRef.current) {
        startMarkerRef.current.remove();
        startMarkerRef.current = null;
      }
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [routeStreets, setRouteStreets] = useState([]);

  // Handle Preset Destination Selection
  const handlePresetSelect = async (preset) => {
    if (trackingState !== 'idle') return;
    
    setSelectedPreset(preset);
    setRouteStreets([]);

    if (!mapRef.current) return;

    // Remove existing planned elements
    if (destMarkerRef.current) {
      destMarkerRef.current.remove();
      destMarkerRef.current = null;
    }
    if (plannedLineRef.current) {
      plannedLineRef.current.remove();
      plannedLineRef.current = null;
    }
    simRoutePointsRef.current = null;
    simRouteIndexRef.current = 0;

    if (preset) {
      // Draw Destination Flag Marker
      const flagIcon = L.divIcon({
        html: `<div class="relative flex items-center justify-center">
          <div class="absolute w-8 h-8 bg-red-500 rounded-full opacity-20 animate-pulse"></div>
          <div class="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-[0_0_12px_#ef4444] flex items-center justify-center text-white">
            🚩
          </div>
        </div>`,
        className: '',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      destMarkerRef.current = L.marker([preset.lat, preset.lng], { icon: flagIcon })
        .addTo(mapRef.current)
        .bindPopup(`<strong>Destino: ${preset.name}</strong><br/>Calculando ruta...`)
        .openPopup();

      try {
        // Fetch real walking route from OSRM with steps=true
        const response = await fetch(`https://router.project-osrm.org/route/v1/foot/${startCoords[1]},${startCoords[0]};${preset.lng},${preset.lat}?overview=full&geometries=geojson&steps=true`);
        if (!response.ok) throw new Error('OSRM route request failed');
        const data = await response.json();

        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          const route = data.routes[0];
          // OSRM coordinates are [lon, lat], convert to [lat, lon]
          const routeLatLngs = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);

          // Pre-interpolate the path so the simulator flows smoothly at walking speed
          simRoutePointsRef.current = interpolateRoute(routeLatLngs, 3.5);
          simRouteIndexRef.current = 0;

          // Update dynamic distance and steps
          setSelectedPreset(prev => prev ? { ...prev, estimatedDist: route.distance } : null);

          // Extract unique street names
          const stepsData = route.legs?.[0]?.steps || [];
          const streets = Array.from(
            new Set(
              stepsData
                .map(s => s.name)
                .filter(n => n && n.trim() !== '' && n.trim() !== 'undefined' && !n.toLowerCase().includes('camino sin nombre'))
            )
          ).slice(0, 15);
          setRouteStreets(streets);

          // Update popup content with real distance
          if (destMarkerRef.current) {
            destMarkerRef.current.setPopupContent(`<strong>Destino: ${preset.name}</strong><br/>Distancia: ${(route.distance/1000).toFixed(2)} km`);
          }

          // Draw Planned Dashed Route Line following actual streets
          plannedLineRef.current = L.polyline(routeLatLngs, {
            color: '#ef4444',
            weight: 4,
            opacity: 0.6,
            dashArray: '5, 10',
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(mapRef.current);

          const bounds = L.latLngBounds(routeLatLngs);
          mapRef.current.fitBounds(bounds, { padding: [50, 50] });
        } else {
          throw new Error('OSRM routing returned invalid status');
        }
      } catch (err) {
        console.warn('Failed to fetch OSRM route, falling back to direct line:', err);
        // Fallback to straight line
        const fallbackLatLngs = [startCoords, [preset.lat, preset.lng]];
        simRoutePointsRef.current = interpolateRoute(fallbackLatLngs, 3.5);
        simRouteIndexRef.current = 0;

        plannedLineRef.current = L.polyline(fallbackLatLngs, {
          color: '#ef4444',
          weight: 3,
          opacity: 0.5,
          dashArray: '5, 10',
          lineCap: 'round'
        }).addTo(mapRef.current);

        const bounds = L.latLngBounds(fallbackLatLngs);
        mapRef.current.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  };

  const handlePresetSelectRef = useRef(handlePresetSelect);
  handlePresetSelectRef.current = handlePresetSelect;

  // Sync marker on coords update
  function updateMarker(coords) {
    if (!mapRef.current) return;

    const pulseIcon = L.divIcon({
      html: `<div class="relative flex items-center justify-center">
        <div class="absolute w-5 h-5 bg-paso-green rounded-full opacity-40 animate-ping"></div>
        <div class="w-3.5 h-3.5 bg-paso-green rounded-full border-2 border-white shadow-[0_0_12px_#22c55e]"></div>
      </div>`,
      className: '',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    if (markerRef.current) {
      markerRef.current.setLatLng(coords);
    } else {
      markerRef.current = L.marker(coords, { icon: pulseIcon }).addTo(mapRef.current);
    }
  }

  // Prepare the simulated street route using OSRM foot-walking routing API
  const prepareSimulationRoute = async () => {
    const startPoint = currentCoords;
    setStartCoords(startPoint);
    
    if (selectedPreset) {
      // If a preset was selected, we should already have simRoutePointsRef.current from handlePresetSelect.
      // But if it is empty, fetch it now.
      if (simRoutePointsRef.current && simRoutePointsRef.current.length > 0) {
        return;
      }
      try {
        const response = await fetch(`https://router.project-osrm.org/route/v1/foot/${startPoint[1]},${startPoint[0]};${selectedPreset.lng},${selectedPreset.lat}?overview=full&geometries=geojson`);
        if (!response.ok) throw new Error('OSRM preset route failed');
        const data = await response.json();
        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          const routeLatLngs = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
          simRoutePointsRef.current = interpolateRoute(routeLatLngs, 3.5);
          simRouteIndexRef.current = 0;
          return;
        }
      } catch (err) {
        console.error("Failed fetching preset route in preparation, falling back to direct path interpolation", err);
      }
      
      const fallbackLatLngs = [startPoint, [selectedPreset.lat, selectedPreset.lng]];
      simRoutePointsRef.current = interpolateRoute(fallbackLatLngs, 3.5);
      simRouteIndexRef.current = 0;
    } else {
      // Free walk simulation: pick a random destination within 1.5 km and route to it on actual streets
      const randomLat = startPoint[0] + (Math.random() * 0.015 - 0.0075);
      const randomLng = startPoint[1] + (Math.random() * 0.015 - 0.0075);
      
      try {
        const response = await fetch(`https://router.project-osrm.org/route/v1/foot/${startPoint[1]},${startPoint[0]};${randomLng},${randomLat}?overview=full&geometries=geojson`);
        if (!response.ok) throw new Error('OSRM free walk route failed');
        const data = await response.json();
        if (data.code === 'Ok' && data.routes && data.routes[0]) {
          const routeLatLngs = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
          simRoutePointsRef.current = interpolateRoute(routeLatLngs, 3.5);
          simRouteIndexRef.current = 0;
          return;
        }
      } catch (err) {
        console.error("Failed fetching random route in preparation, falling back to direct path interpolation", err);
      }
      
      const fallbackLatLngs = [startPoint, [randomLat, randomLng]];
      simRoutePointsRef.current = interpolateRoute(fallbackLatLngs, 3.5);
      simRouteIndexRef.current = 0;
    }
  };

  // Append route segment coordinates from OSRM to track path
  const appendRouteSegments = (coords) => {
    if (coords.length === 0) return;
    const finalPoint = coords[coords.length - 1];
    
    setCurrentCoords(finalPoint);
    updateMarker(finalPoint);
    if (mapRef.current) {
      mapRef.current.panTo(finalPoint);
    }

    setRoutePoints(prevPoints => {
      const updatedPoints = [...prevPoints, ...coords];
      
      if (pathRef.current) {
        pathRef.current.setLatLngs(updatedPoints);
      }
      if (pathOutlineRef.current) {
        pathOutlineRef.current.setLatLngs(updatedPoints);
      }

      // Calculate distance delta along the OSRM segment
      let segmentDist = 0;
      let tempLast = prevPoints[prevPoints.length - 1];
      for (let i = 0; i < coords.length; i++) {
        if (tempLast) {
          segmentDist += L.latLng(tempLast[0], tempLast[1]).distanceTo(L.latLng(coords[i][0], coords[i][1]));
        }
        tempLast = coords[i];
      }

      setDistance(prevDist => {
        const newDist = prevDist + segmentDist;
        const newSteps = Math.round(newDist / 0.75);
        setSteps(newSteps);

        const weightFactor = (user.weight || 70) / 70;
        setCalories(Math.round(newSteps * 0.045 * weightFactor));

        return newDist;
      });

      return updatedPoints;
    });
  };

  // Process GPS updates, filter jumps, and snap routes to streets
  const handleGPSLocationUpdate = async (position) => {
    if (!position || !position.coords) return;
    const { latitude, longitude, accuracy } = position.coords;
    
    // Check accuracy. If accuracy is poor, skip this point unless it's the first one.
    if (accuracy && accuracy > 40 && routePoints.length > 0) {
      console.warn("GPS accuracy is poor:", accuracy, "meters. Skipping point.");
      return;
    }

    const newPoint = [latitude, longitude];

    if (routePoints.length === 0) {
      handleNewTrackingPoint(newPoint);
      lastGpsPointRef.current = newPoint;
      lastGpsTimeRef.current = getNow();
      return;
    }

    const lastPoint = lastGpsPointRef.current || routePoints[routePoints.length - 1];
    const lastLatLng = L.latLng(lastPoint[0], lastPoint[1]);
    const newLatLng = L.latLng(newPoint[0], newPoint[1]);
    const dist = lastLatLng.distanceTo(newLatLng);

    // If movement is too small (e.g. < 8 meters), don't process yet
    if (dist < 8) {
      return;
    }

    // Check for GPS jump/speed anomaly
    const now = getNow();
    const timeDiff = lastGpsTimeRef.current ? (now - lastGpsTimeRef.current) / 1000 : 5;
    const speed = dist / (timeDiff || 1); // meters per second

    // If speed > 6 m/s (21.6 km/h) for walking, it's probably a GPS jump/glitch
    if (speed > 6 && timeDiff < 45) {
      console.warn("GPS jump detected. Speed:", speed, "m/s. Skipping point.");
      return;
    }

    // Update GPS tracking refs
    lastGpsPointRef.current = newPoint;
    lastGpsTimeRef.current = now;

    // Fetch OSRM route to snap to roads
    try {
      const response = await fetch(
        `https://router.project-osrm.org/route/v1/foot/${lastPoint[1]},${lastPoint[0]};${newPoint[1]},${newPoint[0]}?overview=full&geometries=geojson`
      );
      if (!response.ok) throw new Error('OSRM API error');
      const data = await response.json();

      if (data.code === 'Ok' && data.routes && data.routes[0]) {
        const routeCoords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
        const segmentCoords = routeCoords.slice(1); // skip duplicate start point
        appendRouteSegments(segmentCoords);
      } else {
        throw new Error('OSRM returned no route');
      }
    } catch (error) {
      console.warn("OSRM routing failed during GPS tracking, falling back to direct line:", error);
      handleNewTrackingPoint(newPoint);
    }
  };

  // Start Real GPS Tracking
  const startGPSWatch = async () => {
    stopGPSWatch();
    setErrorMsg('');
    try {
      if (Capacitor.isNativePlatform()) {
        await Geolocation.requestPermissions();
        const watchId = await Geolocation.watchPosition(
          {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
          },
          (position, err) => {
            if (err) {
              console.error('Capacitor Geolocation error:', err);
              setErrorMsg('Error de señal GPS en el dispositivo.');
              return;
            }
            if (position) {
              handleGPSLocationUpdate(position);
            }
          }
        );
        watchIdRef.current = watchId;
      } else {
        if (!navigator.geolocation) {
          setErrorMsg('Tu navegador no soporta geolocalización.');
          return;
        }

        watchIdRef.current = navigator.geolocation.watchPosition(
          (position) => {
            handleGPSLocationUpdate(position);
          },
          (error) => {
            console.error('GPS Web Watch error:', error);
            setErrorMsg('Error de señal GPS. Revisa los permisos de ubicación de tu navegador.');
            setTrackingMode('sim');
          },
          {
            enableHighAccuracy: true,
            timeout: 8000,
            maximumAge: 0
          }
        );
      }
    } catch (error) {
      console.error('Permissions denied or tracking error:', error);
      setErrorMsg('No se otorgaron los permisos de ubicación necesarios para el GPS.');
      setTrackingMode('sim');
    }
  };

  // Stop GPS Watch
  async function stopGPSWatch() {
    if (watchIdRef.current) {
      try {
        if (Capacitor.isNativePlatform()) {
          await Geolocation.clearWatch({ id: watchIdRef.current });
        } else {
          navigator.geolocation.clearWatch(watchIdRef.current);
        }
      } catch (err) {
        console.error('Error clearing location watch:', err);
      }
      watchIdRef.current = null;
    }
  }

  // Start Simulated Tracking
  const startSimulation = () => {
    stopSimulation();

    const routePointsList = simRoutePointsRef.current || [];
    if (routePointsList.length === 0) {
      console.error("No simulation route points available.");
      return;
    }

    let currentIndex = simRouteIndexRef.current || 0;

    simIntervalRef.current = setInterval(() => {
      if (currentIndex >= routePointsList.length) {
        clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
        
        setTrackingState('paused');
        setShowCompletionModal(true);
        return;
      }

      const newPoint = routePointsList[currentIndex];
      handleNewTrackingPoint(newPoint);
      
      currentIndex++;
      simRouteIndexRef.current = currentIndex;
    }, 1200);
  };

  // Stop Simulation
  function stopSimulation() {
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
  }

  // Handle a new coordinate point
  const handleNewTrackingPoint = (newPoint) => {
    setCurrentCoords(newPoint);
    updateMarker(newPoint);
    
    if (mapRef.current) {
      mapRef.current.panTo(newPoint);
    }

    setRoutePoints(prevPoints => {
      const updatedPoints = [...prevPoints, newPoint];
      
      // Update Polyline path
      if (pathRef.current) {
        pathRef.current.setLatLngs(updatedPoints);
      }
      if (pathOutlineRef.current) {
        pathOutlineRef.current.setLatLngs(updatedPoints);
      }

      // Calculate distance if there are at least two points
      if (prevPoints.length > 0) {
        const lastPoint = prevPoints[prevPoints.length - 1];
        const lastLatLng = L.latLng(lastPoint[0], lastPoint[1]);
        const newLatLng = L.latLng(newPoint[0], newPoint[1]);
        const distDelta = lastLatLng.distanceTo(newLatLng); // in meters

        setDistance(prevDist => {
          const newDist = prevDist + distDelta;
          
          // 1 step is approx 0.75 meters
          const newSteps = Math.round(newDist / 0.75);
          setSteps(newSteps);

          // Calorie burn approximation
          const weightFactor = (user.weight || 70) / 70;
          setCalories(Math.round(newSteps * 0.045 * weightFactor));

          return newDist;
        });
      }

      return updatedPoints;
    });
  };

  // Button Handlers
  const handleStart = async () => {
    if (trackingState === 'idle') {
      const currentStart = currentCoords;
      setStartCoords(currentStart);

      if (trackingMode === 'sim') {
        await prepareSimulationRoute();
      }

      // Remove planned route dashed line
      if (plannedLineRef.current) {
        plannedLineRef.current.remove();
        plannedLineRef.current = null;
      }
      
      setRoutePoints([currentStart]);
      setDistance(0);
      setSteps(0);
      setCalories(0);
      setDuration(0);
      
      if (pathRef.current) {
        pathRef.current.setLatLngs([currentStart]);
      }
      if (pathOutlineRef.current) {
        pathOutlineRef.current.setLatLngs([currentStart]);
      }

      // Add visual start marker
      if (startMarkerRef.current) {
        startMarkerRef.current.remove();
        startMarkerRef.current = null;
      }
      
      const startIcon = L.divIcon({
        html: `<div class="w-3.5 h-3.5 bg-white border-2 border-slate-900 shadow-[0_0_6px_rgba(0,0,0,0.5)] rounded-full"></div>`,
        className: '',
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });
      startMarkerRef.current = L.marker(currentStart, { icon: startIcon }).addTo(mapRef.current);
    }

    setTrackingState('tracking');

    if (trackingMode === 'gps') {
      startGPSWatch();
    } else {
      startSimulation();
    }
  };

  const handlePause = () => {
    setTrackingState('paused');
    stopGPSWatch();
    stopSimulation();
  };

  const handleStop = () => {
    setTrackingState('paused');
    stopGPSWatch();
    stopSimulation();
    setShowSaveModal(true);
  };

  const handleCancel = () => {
    if (window.confirm('¿Estás seguro de que quieres descartar esta ruta? No guardarás pasos ni PasoCoins.')) {
      resetTrackingState();
    }
  };

  const resetTrackingState = () => {
    stopGPSWatch();
    stopSimulation();

    setTrackingState('idle');
    setRoutePoints([]);
    setDistance(0);
    setSteps(0);
    setCalories(0);
    setDuration(0);
    setRouteStreets([]);
    
    // Clear Leaflet elements
    if (pathRef.current) {
      pathRef.current.setLatLngs([]);
    }
    if (pathOutlineRef.current) {
      pathOutlineRef.current.setLatLngs([]);
    }
    if (destMarkerRef.current) {
      destMarkerRef.current.remove();
      destMarkerRef.current = null;
    }
    if (plannedLineRef.current) {
      plannedLineRef.current.remove();
      plannedLineRef.current = null;
    }
    if (startMarkerRef.current) {
      startMarkerRef.current.remove();
      startMarkerRef.current = null;
    }
    setSelectedPreset(null);
    setShowSaveModal(false);
    setShowCompletionModal(false);
    setRouteName('');

    // Reset Refs
    simRoutePointsRef.current = null;
    simRouteIndexRef.current = 0;
    lastGpsPointRef.current = null;
    lastGpsTimeRef.current = null;
  };

  const handleSaveRoute = () => {
    const finalName = routeName.trim() || (selectedPreset ? `Destino: ${selectedPreset.name}` : 'Recorrido Libre');

    // Calculate PasoCoins earned: 100 steps = 1 PasoCoin
    const coinsEarned = Math.max(1, Math.round(steps / 100));

    const newRoute = {
      id: Date.now(),
      name: finalName,
      date: new Date().toLocaleDateString('es-MX', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      steps,
      distance: parseFloat((distance / 1000).toFixed(2)), // to km
      calories,
      duration,
      path: routePoints
    };

    const updatedUser = {
      ...user,
      pasoCoins: (user.pasoCoins || 0) + coinsEarned,
      routes: [...(user.routes || []), newRoute]
    };

    onSaveRoute(updatedUser);
    
    alert(`🎉 ¡Ruta guardada con éxito!\nHas sumado ${steps.toLocaleString()} pasos y ganado ${coinsEarned} PasoCoins.`);
    resetTrackingState();
  };

  // Convert duration seconds to HH:MM:SS
  const formatTime = (secs) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remainingSecs = secs % 60;
    
    const pad = (n) => n.toString().padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(remainingSecs)}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Seguimiento en Vivo</h1>
          <p className="text-slate-400 mt-1">Registra tu actividad en tiempo real usando tu ubicación GPS o el simulador.</p>
        </div>

        {/* Mode Selector (Enabled only when IDLE) */}
        {trackingState === 'idle' && (
          <div className="flex bg-slate-900 border border-white/5 p-1 rounded-2xl">
            <button
              onClick={() => {
                setTrackingMode('sim');
                setErrorMsg('');
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${trackingMode === 'sim' ? 'bg-paso-green text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Compass size={14} />
              Simular Caminata
            </button>
            <button
              onClick={() => {
                setTrackingMode('gps');
                setErrorMsg('');
                handlePresetSelect(null); // Clear presets for real GPS
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${trackingMode === 'gps' ? 'bg-paso-green text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Navigation size={14} />
              GPS en Vivo
            </button>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm">
          <AlertTriangle size={18} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map & Pre-selector Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map Container */}
          <div className="relative h-[380px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            <div ref={mapContainerRef} className="w-full h-full bg-slate-950" />
            
            {/* Overlay Tag */}
            <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-2 text-xs font-bold text-slate-300 z-[1000]">
              <div className={`w-2.5 h-2.5 rounded-full ${trackingState === 'tracking' ? 'bg-red-500 animate-pulse' : trackingState === 'paused' ? 'bg-amber-500' : 'bg-slate-500'}`} />
              <span>
                {trackingState === 'tracking' 
                  ? `GRABANDO (${trackingMode === 'gps' ? 'GPS' : 'Simulación'})` 
                  : trackingState === 'paused' 
                    ? 'PAUSADO' 
                    : 'LISTO'}
              </span>
            </div>
          </div>

          {/* Destinations Selection (Only in Simulation & Idle state) */}
          {trackingMode === 'sim' && trackingState === 'idle' && (
            <div className="glass-card rounded-3xl p-5 border border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-slate-300">
                <MapIcon size={18} className="text-paso-green" />
                <h3 className="font-bold text-sm">Selecciona una Ruta de Destino</h3>
              </div>
              
              <div className="grid sm:grid-cols-3 gap-3">
                {presets.map((preset) => {
                  const estSteps = Math.round(preset.estimatedDist / 0.75);
                  const estCoins = Math.max(1, Math.round(estSteps / 100));
                  const isSelected = selectedPreset?.id === preset.id;
                  
                  return (
                    <button
                      key={preset.id}
                      onClick={() => handlePresetSelect(preset)}
                      className={`
                        p-4 rounded-2xl border text-left flex flex-col justify-between gap-3 transition-all duration-300
                        ${isSelected 
                          ? 'bg-paso-green/10 border-paso-green shadow-[0_4px_15px_rgba(34,197,94,0.1)]' 
                          : 'bg-slate-900 border-white/5 hover:border-white/20'}
                      `}
                    >
                      <div>
                        <h4 className={`text-xs font-bold ${isSelected ? 'text-paso-green' : 'text-white'}`}>{preset.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{preset.desc}</p>
                      </div>
                      
                      <div className="flex items-center justify-between w-full border-t border-white/5 pt-2.5 text-[10px] font-semibold text-slate-300">
                        <span>{(preset.estimatedDist/1000).toFixed(2)} km</span>
                        <div className="flex items-center gap-0.5 text-paso-green font-bold">
                          <Coins size={10} />
                          <span>+{estCoins} PC</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Stats & Actions */}
        <div className="lg:col-span-1 flex flex-col justify-between space-y-6">
          {/* Real-time stats card */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 space-y-6 flex-1 flex flex-col justify-center">
            
            {/* If Destination selected but idle, show planned route info */}
            {trackingState === 'idle' && selectedPreset ? (
              <div className="space-y-4 text-center">
                <span className="text-[10px] text-paso-green font-bold uppercase tracking-wider block bg-paso-green/10 border border-paso-green/20 rounded-full px-3 py-1 w-fit mx-auto">
                  Ruta Seleccionada
                </span>
                <h3 className="font-extrabold text-white text-lg">{selectedPreset.name}</h3>
                <p className="text-slate-400 text-xs px-2">{selectedPreset.desc}</p>
                
                <hr className="border-white/5" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[9px] text-slate-400 font-bold block uppercase mb-1">Pasos Estimados</span>
                    <strong className="text-xl font-black text-white">
                      {Math.round(selectedPreset.estimatedDist / 0.75).toLocaleString()}
                    </strong>
                  </div>
                  <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[9px] text-slate-400 font-bold block uppercase mb-1">PasoCoins a Obtener</span>
                    <strong className="text-xl font-black text-paso-green flex items-center justify-center gap-1">
                      <Coins size={16} />
                      <span>{Math.max(1, Math.round(Math.round(selectedPreset.estimatedDist / 0.75) / 100))}</span>
                    </strong>
                  </div>
                </div>

                {routeStreets.length > 0 && (
                  <div className="text-left space-y-2 mt-4 bg-slate-950/40 p-4 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1">Calles por donde pasarás:</span>
                    <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto pr-1">
                      {routeStreets.map((street, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-paso-green" />
                          <span>{street}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Active tracking metrics
              <>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">Métricas del Recorrido</h3>
                
                {/* Circular Steps Counter */}
                <div className="text-center space-y-1">
                  <span className="text-slate-400 text-xs font-medium">Pasos Acumulados</span>
                  <h2 className="text-5xl font-black text-white tracking-tight tabular-nums">
                    {steps.toLocaleString()}
                  </h2>
                  <div className="inline-flex items-center gap-1 bg-paso-green/10 text-paso-green px-2.5 py-0.5 rounded-full text-xs font-bold mt-1">
                    <Coins size={12} />
                    <span>+{Math.max(0, Math.round(steps / 100))} PC acumulados</span>
                  </div>
                </div>

                <hr className="border-white/5" />

                {/* Grid of details */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center space-y-1">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mx-auto mb-1.5">
                      <Milestone size={18} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Distancia</span>
                    <span className="text-base font-extrabold text-white tabular-nums">
                      {(distance / 1000).toFixed(2)} <span className="text-xs font-normal">km</span>
                    </span>
                  </div>

                  <div className="text-center space-y-1">
                    <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center mx-auto mb-1.5">
                      <Flame size={18} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Calorías</span>
                    <span className="text-base font-extrabold text-white tabular-nums">
                      {calories} <span className="text-xs font-normal">kcal</span>
                    </span>
                  </div>

                  <div className="text-center space-y-1">
                    <div className="w-9 h-9 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center mx-auto mb-1.5">
                      <Clock size={18} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold block uppercase">Duración</span>
                    <span className="text-base font-extrabold text-white tabular-nums font-mono">
                      {formatTime(duration)}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            {trackingState === 'idle' ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStart}
                className="w-full bg-paso-green text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2.5 shadow-[0_4px_20px_rgba(34,197,94,0.3)]"
              >
                <Play size={20} fill="currentColor" />
                <span>
                  {selectedPreset 
                    ? `Iniciar Ruta (${(selectedPreset.estimatedDist/1000).toFixed(2)} km)` 
                    : 'Comenzar Recorrido Libre'}
                </span>
              </motion.button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {trackingState === 'tracking' ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePause}
                    className="bg-amber-500 text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2.5"
                  >
                    <Pause size={20} fill="currentColor" />
                    <span>Pausar</span>
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleStart}
                    className="bg-paso-green text-slate-950 font-bold py-4 rounded-2xl flex items-center justify-center gap-2.5"
                  >
                    <Play size={20} fill="currentColor" />
                    <span>Reanudar</span>
                  </motion.button>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStop}
                  className="bg-red-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2.5"
                >
                  <Square size={20} fill="currentColor" />
                  <span>Terminar</span>
                </motion.button>
              </div>
            )}

            {trackingState !== 'idle' && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCancel}
                className="w-full bg-slate-900 border border-white/5 text-red-400 font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={16} />
                <span>Descartar Recorrido</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Completion Modal Dialogue (Arrived at preset destination) */}
      <AnimatePresence>
        {showCompletionModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card w-full max-w-sm rounded-3xl border border-paso-green/20 p-6 text-center text-white z-10 space-y-4"
            >
              <div className="w-14 h-14 bg-paso-green/20 rounded-2xl flex items-center justify-center mx-auto text-paso-green animate-bounce">
                <Flag size={28} />
              </div>
              
              <h3 className="text-xl font-bold">¡Has llegado a tu destino! 🏁</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                ¡Excelente esfuerzo! Lograste completar la ruta hasta <strong>{selectedPreset?.name}</strong>.
              </p>

              <div className="bg-slate-900 border border-white/10 rounded-2xl p-4 space-y-2 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total pasos:</span>
                  <span className="font-bold text-white">{steps.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Distancia recorrida:</span>
                  <span className="font-bold text-white">{(distance/1000).toFixed(2)} km</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2 text-paso-green font-bold">
                  <span>Monedas Estimadas:</span>
                  <span>+{Math.max(1, Math.round(steps / 100))} PC</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowCompletionModal(false);
                    setShowSaveModal(true);
                  }}
                  className="w-full bg-paso-green text-slate-950 font-bold py-3 rounded-xl hover:bg-green-400 transition-colors"
                >
                  Reclamar PC
                </button>
                <button
                  onClick={() => {
                    setShowCompletionModal(false);
                    resetTrackingState();
                  }}
                  className="w-full bg-slate-900 border border-white/5 text-slate-400 font-semibold py-3 rounded-xl hover:text-white transition-all"
                >
                  Descartar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Save Route Modal Dialog */}
      <AnimatePresence>
        {showSaveModal && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setShowSaveModal(false)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card w-full max-w-md rounded-3xl border border-white/10 p-6 relative text-white z-10"
            >
              <div className="flex items-center gap-2 text-paso-green mb-4">
                <Save size={24} />
                <h3 className="text-xl font-bold">Guardar Recorrido</h3>
              </div>
              
              <p className="text-sm text-slate-300 mb-6">
                ¡Felicidades por terminar! Ingresa un nombre descriptivo para guardar esta caminata en tu historial y recibir tus PasoCoins.
              </p>

              <div className="bg-slate-900/60 rounded-2xl p-4 border border-white/5 mb-6 space-y-2.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Pasos logrados:</span>
                  <strong className="text-white">{steps.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Distancia:</span>
                  <strong className="text-white">{(distance / 1000).toFixed(2)} km</strong>
                </div>
                <div className="flex justify-between">
                  <span>Tiempo total:</span>
                  <strong className="text-white font-mono">{formatTime(duration)}</strong>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-2 font-bold text-paso-green">
                  <span>PasoCoins Ganadas:</span>
                  <span>+{Math.max(1, Math.round(steps / 100))} PC</span>
                </div>
              </div>

              <div className="space-y-1.5 mb-6">
                <label className="text-xs font-semibold text-slate-300">Nombre de la Ruta</label>
                <input
                  type="text"
                  value={routeName}
                  onChange={(e) => setRouteName(e.target.value)}
                  placeholder={selectedPreset ? `Destino: ${selectedPreset.name}` : "Ej. Caminata matutina en el parque"}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowSaveModal(false)}
                  className="w-full bg-slate-900 border border-white/5 text-slate-400 font-semibold py-3 rounded-xl hover:text-white transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveRoute}
                  className="w-full bg-paso-green text-slate-950 font-bold py-3 rounded-xl hover:bg-green-400 transition-colors shadow-[0_4px_15px_rgba(34,197,94,0.2)]"
                >
                  Guardar y Recibir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardMap;
