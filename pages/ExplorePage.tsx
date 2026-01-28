
import React, { useState, useEffect, useRef } from 'react';
import { MOCK_BUSINESSES, CATEGORIES } from '../constants';
import { Business } from '../types';
import { Link, useNavigate } from 'react-router-dom';

// Declare L as any since it's loaded via CDN in index.html
declare const L: any;

const ExplorePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [neighborhoodSearch, setNeighborhoodSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [minRating, setMinRating] = useState(0);
  const [hoveredBusinessId, setHoveredBusinessId] = useState<string | null>(null);
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersGroupRef = useRef<any>(null);
  const markersMapRef = useRef<{ [key: string]: any }>({});

  // Check if any filters are currently active
  const isAnyFilterActive = searchTerm !== '' || 
                           neighborhoodSearch !== '' || 
                           selectedCategory !== 'Todas' || 
                           minRating !== 0;

  // Filter logic
  const filteredBusinesses = MOCK_BUSINESSES.filter((b) => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        b.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNeighborhood = b.location.neighborhood.toLowerCase().includes(neighborhoodSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || b.category === selectedCategory;
    const matchesRating = b.rating >= minRating;
    return matchesSearch && matchesNeighborhood && matchesCategory && matchesRating;
  });

  // Initialize Map
  useEffect(() => {
    if (mapContainerRef.current && !mapInstanceRef.current) {
      // Maputo coordinates as default center
      const map = L.map(mapContainerRef.current, {
        zoomControl: false // Custom position later or just leave out for clean UI
      }).setView([-25.9692, 32.5732], 13);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      // Add zoom control to top right
      L.control.zoom({ position: 'topright' }).addTo(map);

      mapInstanceRef.current = map;
      markersGroupRef.current = L.layerGroup().addTo(map);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Markers when filteredBusinesses change
  useEffect(() => {
    if (markersGroupRef.current && mapInstanceRef.current) {
      markersGroupRef.current.clearLayers();
      markersMapRef.current = {};

      const bounds: any[] = [];

      filteredBusinesses.forEach((b) => {
        // Custom Pulse Marker Icon
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `
            <div class="relative flex items-center justify-center">
              <div class="absolute w-8 h-8 bg-blue-500 rounded-full opacity-20 animate-ping"></div>
              <div class="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg transition-transform duration-200"></div>
            </div>
          `,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        const marker = L.marker([b.location.lat, b.location.lng], { icon: customIcon })
          .bindTooltip(`
            <div class="p-1">
              <div class="font-bold text-gray-900">${b.name}</div>
              <div class="text-[10px] text-gray-500">${b.location.neighborhood}</div>
              <div class="text-[10px] text-yellow-500 mt-1">★ ${b.rating}</div>
            </div>
          `, {
            permanent: false,
            direction: 'top',
            className: 'custom-map-tooltip'
          })
          .on('click', () => {
            navigate(`/business/${b.id}`);
          })
          .on('mouseover', () => {
            setHoveredBusinessId(b.id);
          })
          .on('mouseout', () => {
            setHoveredBusinessId(null);
          });
        
        marker.addTo(markersGroupRef.current);
        markersMapRef.current[b.id] = marker;
        bounds.push([b.location.lat, b.location.lng]);
      });

      if (bounds.length > 0) {
        mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    }
  }, [filteredBusinesses, navigate]);

  // Effect to highlight marker when list item is hovered
  useEffect(() => {
    Object.keys(markersMapRef.current).forEach(id => {
      const marker = markersMapRef.current[id];
      const isHovered = id === hoveredBusinessId;
      
      const el = marker.getElement();
      if (el) {
        const iconDiv = el.querySelector('.bg-blue-600');
        if (iconDiv) {
          if (isHovered) {
            iconDiv.style.transform = 'scale(1.8)';
            iconDiv.style.backgroundColor = '#1d4ed8'; // Darker blue
            iconDiv.style.zIndex = '1000';
            marker.openTooltip();
          } else {
            iconDiv.style.transform = 'scale(1)';
            iconDiv.style.backgroundColor = '#2563eb'; // Default blue
            iconDiv.style.zIndex = '1';
          }
        }
      }
    });
  }, [hoveredBusinessId]);

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col lg:flex-row bg-white">
      {/* Side Filters & List */}
      <div className="lg:w-[400px] flex flex-col bg-white border-r overflow-hidden z-20 shadow-xl">
        <div className="p-6 border-b space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Explorar</h2>
            <div className="text-[10px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase">Moçambique</div>
          </div>
          
          <div className="space-y-3">
            <div className="relative group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition">🔍</span>
              <input
                type="text"
                placeholder="Pesquisar negócios..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition text-sm border border-transparent focus:border-blue-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-500 transition">🏠</span>
              <input
                type="text"
                placeholder="Qualquer Bairro"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-teal-500 transition text-sm border border-transparent focus:border-teal-200"
                value={neighborhoodSearch}
                onChange={(e) => setNeighborhoodSearch(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['Todas', ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-bold border transition uppercase tracking-wider ${
                  selectedCategory === cat ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
            <span>Classificação:</span>
            <div className="flex gap-1">
              {[0, 3, 4, 4.5].map((val) => (
                <button
                  key={val}
                  onClick={() => setMinRating(val)}
                  className={`px-3 py-1 rounded-lg border transition font-bold ${minRating === val ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white hover:bg-gray-100 text-gray-600'}`}
                >
                  {val === 0 ? 'Todas' : `${val}★`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50/50">
          <div className="flex items-center justify-between px-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
              {filteredBusinesses.length} resultados encontrados
            </p>
            {isAnyFilterActive && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setNeighborhoodSearch('');
                  setSelectedCategory('Todas');
                  setMinRating(0);
                }}
                className="text-[10px] text-blue-600 font-bold hover:underline"
              >
                Limpar Tudo
              </button>
            )}
          </div>
          
          {filteredBusinesses.map((b) => (
            <Link
              key={b.id}
              to={`/business/${b.id}`}
              onMouseEnter={() => setHoveredBusinessId(b.id)}
              onMouseLeave={() => setHoveredBusinessId(null)}
              className={`block p-4 rounded-2xl shadow-sm border transition-all duration-300 group relative ${
                hoveredBusinessId === b.id 
                  ? 'bg-blue-50 border-blue-300 scale-[1.02] shadow-md z-10' 
                  : isAnyFilterActive 
                    ? 'bg-white border-blue-100' 
                    : 'bg-white border-transparent hover:border-blue-200'
              }`}
            >
              {isAnyFilterActive && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[8px] font-black px-2 py-0.5 rounded-full shadow-lg uppercase tracking-tighter z-10">
                  Encontrado
                </span>
              )}
              
              <div className="flex gap-4">
                <div className="relative flex-shrink-0">
                  <img src={b.image} alt={b.name} className="w-20 h-20 rounded-xl object-cover shadow-sm" />
                  {b.isVerified && (
                    <div className="absolute -bottom-1 -right-1 bg-teal-500 text-white p-1 rounded-full border-2 border-white shadow-sm">
                      <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                  )}
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className={`font-bold text-sm transition ${hoveredBusinessId === b.id ? 'text-blue-700' : 'group-hover:text-blue-600'}`}>{b.name}</h3>
                    <div className="flex items-center gap-1 text-[11px] font-black text-yellow-500 bg-yellow-50 px-1.5 py-0.5 rounded">
                      {b.rating} <span>★</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">{b.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <span className="text-[9px] text-gray-400 flex items-center gap-1 bg-white border border-gray-100 px-2 py-0.5 rounded-full font-medium">
                      📍 {b.location.neighborhood}
                    </span>
                    <span className="text-[9px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-full">
                      {b.category}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          
          {filteredBusinesses.length === 0 && (
            <div className="py-20 text-center space-y-3">
              <div className="text-5xl opacity-20">🔎</div>
              <div>
                <p className="text-gray-900 font-bold">Nenhum negócio encontrado</p>
                <p className="text-xs text-gray-400 mt-1 px-10">Tenta remover filtros ou pesquisar noutra zona de Moçambique.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-grow relative bg-gray-50 overflow-hidden">
        <div id="explore-map" ref={mapContainerRef} className="w-full h-full z-10" />

        {/* Floating controls */}
        <div className="absolute top-6 left-6 z-20 hidden lg:block">
           <div className="bg-white/90 backdrop-blur-md p-1.5 rounded-2xl shadow-xl border border-white/50 flex gap-1">
              <button className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black rounded-xl shadow-lg uppercase tracking-wider">Mapa</button>
              <button className="px-4 py-2 hover:bg-white text-gray-500 text-[10px] font-black rounded-xl uppercase tracking-wider transition">Satélite</button>
           </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
           <button 
             onClick={() => {
               if (mapInstanceRef.current) {
                 mapInstanceRef.current.setView([-25.9692, 32.5732], 13);
               }
             }}
             className="bg-white px-6 py-3 rounded-2xl shadow-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-gray-50 transition border border-gray-100 ring-4 ring-white/30"
           >
              📍 Recentrar Maputo
           </button>
        </div>

        {/* Map Legend Overlay */}
        <div className="absolute top-6 right-20 z-20 pointer-events-none">
           <div className="bg-white/80 backdrop-blur p-3 rounded-2xl shadow-lg border border-white/40">
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-600">
                 <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                 Negócios Locais
              </div>
           </div>
        </div>
      </div>

      <style>{`
        .custom-map-tooltip {
          background: white !important;
          border: none !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) !important;
          border-radius: 12px !important;
          padding: 4px 8px !important;
        }
        .leaflet-tooltip-top:before {
          border-top-color: white !important;
        }
        .custom-div-icon {
          background: transparent !important;
          border: none !important;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ExplorePage;
