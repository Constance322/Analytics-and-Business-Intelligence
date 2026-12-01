const { useState } = React;

// --- Icons (Recreated inline to avoid 'lucide-react' import errors in the browser) ---
const Map = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" x2="9" y1="3" y2="18"></line><line x1="15" x2="15" y1="6" y2="21"></line></svg>;
const Zap = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>;
const Water = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7.7c.6 1.3.4 3-1 4.3l-2.6 2.6c-.6.6-.7 1.5-.4 2.3.4 1.2 1.5 2 2.7 2h.2c.7 0 1.3-.3 1.8-.7l2.8-2.8c1-1 2.3-1.6 3.7-1.6h.4c1.4 0 2.7.6 3.7 1.6l2.8 2.8c.5.5 1.1.7 1.8.7h.2c1.2 0 2.3-.8 2.7-2 .3-.8.2-1.7-.4-2.3l-2.6-2.6c-1.4-1.3-1.6-3-.9-4.3.4-1.2.9-2 1.4-2.7C19.7 4.7 18.2 2 15 2c-1.4 0-2.6.5-3.5 1.4-1.1 1.1-1.6 2.4-1.6 4.1v.2C9.4 6 7.9 6.8 7 7.7z"/></svg>;
const Pill = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a2 2 0 0 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0 2 2zM12 3a2 2 0 0 0-2 2 2 2 0 0 0 2 2 2 2 0 0 0 2-2 2 2 0 0 0-2-2zM4 12a2 2 0 0 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0 2 2zM20 12a2 2 0 0 0-2-2 2 2 0 0 0 2-2 2 2 0 0 0-2-2 2 2 0 0 0 2 2z"/></svg>;
const Clock = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
// NEW ICON: User (for trained personnel)
const User = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;


// --- MOCK DATA: Updated to include 'trainedPersonnel' ---
const RISK_DATA = {
    "Region_A_Sahel": {
        riskLevel: "High",
        riskColor: "bg-red-600",
        incidents: "3 major droughts, 1 conflict event (last 6 months)",
        resources: { waterPoints: 45, medicalCenters: 12, warehouses: 3, trainedPersonnel: 50 }, // ADDED
        timeline: "Forecasted food insecurity peak: Q2 2025",
    },
    "Region_B_Coastal": {
        riskLevel: "Medium",
        riskColor: "bg-yellow-600",
        incidents: "2 minor floods, 5 disease outbreaks (last 12 months)",
        resources: { waterPoints: 120, medicalCenters: 35, warehouses: 8, trainedPersonnel: 180 }, // ADDED
        timeline: "Tropical storm season starts: September",
    },
    "Region_C_Highland": {
        riskLevel: "Low",
        riskColor: "bg-green-600",
        incidents: "0 major incidents (last 2 years)",
        resources: { waterPoints: 200, medicalCenters: 50, warehouses: 15, trainedPersonnel: 300 }, // ADDED
        timeline: "No immediate threats identified",
    },
    "Region_D_Urban": {
        riskLevel: "Medium",
        riskColor: "bg-yellow-600",
        incidents: "1 major fire, 1 infrastructure collapse (last 3 months)",
        resources: { waterPoints: 50, medicalCenters: 80, warehouses: 10, trainedPersonnel: 120 }, // ADDED
        timeline: "Infrastructure stress assessment underway",
    },
};

/**
 * Renders a single statistic card for resources. (No change needed here)
 */
const ResourceCard = ({ icon: Icon, title, value, color }) => {
    // Determine hover color by increasing the saturation/darkness of the base color
    const hoverColorClass = color.replace('600', '700'); 
    
    return (
        <div className={`p-4 ${color} rounded-xl shadow-md flex items-center space-x-3 transition duration-300 transform hover:${hoverColorClass} hover:scale-[1.02]`}>
            <Icon className="w-6 h-6 text-white" />
            <div>
                <div className="text-white text-sm font-medium opacity-80 uppercase">{title}</div>
                <div className="text-white text-2xl font-bold">{value}</div>
            </div>
        </div>
    );
};

// ... (RiskSummaryCard remains unchanged) ...

/**
 * Renders the primary risk level indicator.
 */
const RiskSummaryCard = ({ regionData }) => (
    <div className={`p-6 ${regionData.riskColor} text-white rounded-xl shadow-xl w-full`}>
        <div className="flex items-center space-x-4">
            <Zap className="w-10 h-10" />
            <h2 className="text-3xl font-extrabold uppercase">{regionData.riskLevel} Risk</h2>
        </div>
        <p className="mt-2 text-lg font-light opacity-90">
            {regionData.incidents}
        </p>
    </div>
);


// --- Main App Component: Updated to include the new ResourceCard ---

const App = () => {
    // State stores the ID of the currently selected region
    const [selectedRegionId, setSelectedRegionId] = useState("Region_A_Sahel");
    
    // Get the data object for the selected region
    const selectedRegionData = RISK_DATA[selectedRegionId];
    
    // Determine the base color for the detailed panels (based on the risk)
    const baseColorClass = selectedRegionData.riskColor.replace('bg-', 'text-');
    const accentBgColorClass = selectedRegionData.riskColor.replace('bg-', 'bg-');

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold text-gray-800 flex items-center justify-center">
                    <Map className="w-8 h-8 mr-3 text-red-600" />
                    Humanitarian Risk Monitoring Dashboard
                </h1>
                <p className="text-gray-500 mt-2 text-lg">Visualize regional risk levels and critical resource capacity.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                
                {/* 1. Region Selector (Map/List) - Column 1 (No Change) */}
                <div className="md:col-span-1 bg-white p-4 rounded-xl shadow-lg h-min">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700">Select Region</h2>
                    <nav className="space-y-2">
                        {Object.keys(RISK_DATA).map((id) => (
                            <button
                                key={id}
                                onClick={() => setSelectedRegionId(id)}
                                className={`w-full text-left p-3 rounded-lg font-medium transition duration-150 flex items-center justify-between
                                    ${selectedRegionId === id 
                                        ? `${accentBgColorClass} text-white shadow-md` 
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {id.replace(/_/g, ' ')}
                                {selectedRegionId === id && <Zap className="w-4 h-4" />}
                            </button>
                        ))}
                    </nav>
                </div>
                
                {/* 2. Main Dashboard Panel - Columns 2-4 */}
                <div className="md:col-span-3 space-y-6">
                    
                    {/* A. Risk Level Summary Card (No Change) */}
                    <RiskSummaryCard regionData={selectedRegionData} />

                    {/* B. Critical Resources Grid: Updated to use grid-cols-4 and include the new metric */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h2 className={`text-2xl font-semibold mb-5 ${baseColorClass}`}>Critical Resources</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* Water Points */}
                            <ResourceCard 
                                icon={Water} 
                                title="Water Points" 
                                value={selectedRegionData.resources.waterPoints.toLocaleString()} 
                                color={accentBgColorClass}
                            />
                            {/* Medical Centers */}
                            <ResourceCard 
                                icon={Pill} 
                                title="Medical Centers" 
                                value={selectedRegionData.resources.medicalCenters} 
                                color={accentBgColorClass}
                            />
                            {/* Warehouses */}
                            <ResourceCard 
                                icon={Map} 
                                title="Warehouses" 
                                value={selectedRegionData.resources.warehouses} 
                                color={accentBgColorClass}
                            />
                            {/* NEW: Trained Personnel */}
                            <ResourceCard 
                                icon={User} // Using the new User icon
                                title="Trained Staff" 
                                value={selectedRegionData.resources.trainedPersonnel} 
                                color={accentBgColorClass}
                            />
                        </div>
                    </div>

                    {/* C. Timeline and Next Steps (No Change) */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <h2 className={`text-2xl font-semibold mb-4 ${baseColorClass} flex items-center`}>
                            <Clock className="w-6 h-6 mr-2" />
                            Operational Timeline
                        </h2>
                        <p className="text-gray-700 text-lg">{selectedRegionData.timeline}</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Make the App component available globally for index.html to render
window.App = App;