import React, { useState } from 'react';
import {
    AlertTriangle, CheckCircle, Clock,
    Calendar, MapPin, User, Settings, Zap, Wifi, Gauge,
    BarChart3, PieChart, RefreshCw, Plus, ChevronLeft, ChevronRight, X,
    Eye, Edit, Trash2
} from 'lucide-react';

const DecisionEngineAnalytics = ({ isDarkTheme }) => {
    const [selectedTab, setSelectedTab] = useState('classification');
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [showEventModal, setShowEventModal] = useState(false);
    const [showCreateRuleModal, setShowCreateRuleModal] = useState(false);
    const [showViewRuleModal, setShowViewRuleModal] = useState(false);
    const [showEditRuleModal, setShowEditRuleModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [editingEvent, setEditingEvent] = useState(null);
    const [selectedRule, setSelectedRule] = useState(null);
    const [editRuleData, setEditRuleData] = useState({
        category: '',
        condition: '',
        action: ''
    });
    const [scheduleData, setScheduleData] = useState({
        station: '',
        technicians: [],
        date: '',
        time: '',
        notes: ''
    });
    const [newRuleData, setNewRuleData] = useState({
        category: '',
        condition: '',
        action: ''
    });
    const [currentDate, setCurrentDate] = useState(new Date());
    const [calendarEvents, setCalendarEvents] = useState(() => {
        const today = new Date();

        // Create events for the next few days
        const events = [
            {
                id: 'CAL-2024-001',
                title: 'Site Visit - Weather Station Alpha',
                date: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                time: '09:00',
                technician: 'Juan Dela Cruz',
                status: 'confirmed'
            },
            {
                id: 'CAL-2024-002',
                title: 'Maintenance - Weather Station Beta',
                date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                time: '14:00',
                technician: 'Maria Santos',
                status: 'pending'
            },
            {
                id: 'CAL-2024-003',
                title: 'Calibration Check - Weather Station Gamma',
                date: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                time: '10:30',
                technician: 'Pedro Reyes',
                status: 'confirmed'
            }
        ];

        return events;
    });

    // Mock classification rules - now stateful for dynamic updates
    const [classificationRules, setClassificationRules] = useState({
        Power: [
            {
                id: 'PWR-001',
                condition: 'Battery level < 20%',
                action: 'Auto-escalate to high priority',
                status: 'active',
                triggers: 45
            },
            {
                id: 'PWR-002',
                condition: 'Power supply voltage unstable',
                action: 'Schedule immediate site visit',
                status: 'active',
                triggers: 12
            },
            {
                id: 'PWR-003',
                condition: 'Solar panel efficiency < 70%',
                action: 'Create maintenance ticket',
                status: 'active',
                triggers: 28
            }
        ],
        Communication: [
            {
                id: 'COMM-001',
                condition: 'Signal strength < 50%',
                action: 'Monitor for 24 hours',
                status: 'active',
                triggers: 67
            },
            {
                id: 'COMM-002',
                condition: 'Data transmission failed > 3 times',
                action: 'Auto-escalate and notify technician',
                status: 'active',
                triggers: 23
            },
            {
                id: 'COMM-003',
                condition: 'Network latency > 500ms',
                action: 'Run connectivity diagnostics',
                status: 'active',
                triggers: 34
            }
        ],
        Sensor: [
            {
                id: 'SEN-001',
                condition: 'Temperature reading outside -10°C to 50°C',
                action: 'Flag for calibration',
                status: 'active',
                triggers: 18
            },
            {
                id: 'SEN-002',
                condition: 'Sensor drift > 5% from baseline',
                action: 'Schedule recalibration',
                status: 'active',
                triggers: 31
            },
            {
                id: 'SEN-003',
                condition: 'Multiple sensor failures in same station',
                action: 'Immediate site inspection',
                status: 'active',
                triggers: 7
            }
        ]
    });



    // Mock escalation history
    const escalationHistory = [
        {
            id: 'ESC-2024-001',
            station: 'Weather Station Alpha (WS-101)',
            issue: 'Critical power supply failure',
            triggered: '2024-01-15 08:30',
            action: 'Auto-scheduled site visit',
            status: 'completed',
            technician: 'Juan Dela Cruz',
            resolution: 'Replaced faulty battery pack'
        },
        {
            id: 'ESC-2024-002',
            station: 'Weather Station Beta (WS-102)',
            issue: 'Repeated communication failures',
            triggered: '2024-01-14 16:45',
            action: 'Escalated to senior technician',
            status: 'in_progress',
            technician: 'Maria Santos',
            resolution: 'Investigating antenna alignment'
        },
        {
            id: 'ESC-2024-003',
            station: 'Weather Station Gamma (WS-103)',
            issue: 'Multiple sensor malfunctions',
            triggered: '2024-01-13 11:20',
            action: 'Immediate site inspection scheduled',
            status: 'scheduled',
            technician: 'Pedro Reyes',
            resolution: 'Pending'
        },
        {
            id: 'ESC-2024-004',
            station: 'Weather Station Delta (WS-104)',
            issue: 'Solar panel efficiency drop',
            triggered: '2024-01-12 09:15',
            action: 'Maintenance ticket created',
            status: 'completed',
            technician: 'Ana Garcia',
            resolution: 'Cleaned and realigned solar panels'
        }
    ];

    const handleScheduleVisit = () => {
        if (!scheduleData.station || scheduleData.technicians.length === 0 || !scheduleData.date || !scheduleData.time) {
            alert('Please fill in all required fields');
            return;
        }

        // Generate unique ID
        const newId = `CAL-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;

        // Create new event object
        const newEvent = {
            id: newId,
            title: `Site Visit - ${scheduleData.station.split(' (')[0]}`,
            date: scheduleData.date,
            time: scheduleData.time,
            technician: scheduleData.technicians[0], // Use first technician for display
            status: 'confirmed'
        };

        // Add to calendar events
        setCalendarEvents(prev => [...prev, newEvent]);

        // Reset form and close modal
        setScheduleData({ station: '', technicians: [], date: '', time: '', notes: '' });
        setShowScheduleModal(false);

        alert(`Site visit scheduled successfully!`);
    };

    const handleTechnicianChange = (technician) => {
        setScheduleData(prev => ({
            ...prev,
            technicians: prev.technicians.includes(technician)
                ? prev.technicians.filter(t => t !== technician)
                : [...prev.technicians, technician]
        }));
    };

    const handleViewEvent = (event) => {
        setSelectedEvent(event);
        setShowEventModal(true);
    };

    const handleDeleteEvent = () => {
        if (selectedEvent) {
            setCalendarEvents(prev => prev.filter(event => event.id !== selectedEvent.id));
            setShowEventModal(false);
            setSelectedEvent(null);
            alert('Site visit cancelled successfully!');
        }
    };

    // Calendar helper functions
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(day);
        }
        return days;
    };

    const getEventsForDate = (day) => {
        if (!day) return [];
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return calendarEvents.filter(event => event.date === dateStr);
    };

    const navigateMonth = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + direction);
            return newDate;
        });
    };

    const handleDateClick = (day) => {
        if (!day) return;
        const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const dateStr = selectedDate.toISOString().split('T')[0];
        setScheduleData(prev => ({ ...prev, date: dateStr }));
        setShowScheduleModal(true);
    };

    const handleCreateRule = () => {
        if (!newRuleData.category || !newRuleData.condition || !newRuleData.action) {
            alert('Please fill in all required fields');
            return;
        }

        // Generate unique ID based on category
        const categoryPrefix = newRuleData.category === 'Power' ? 'PWR' :
            newRuleData.category === 'Communication' ? 'COMM' : 'SEN';
        const existingRules = classificationRules[newRuleData.category] || [];
        const nextId = existingRules.length + 1;
        const newId = `${categoryPrefix}-${String(nextId).padStart(3, '0')}`;

        const newRule = {
            id: newId,
            condition: newRuleData.condition,
            action: newRuleData.action,
            status: 'active',
            triggers: 0
        };

        setClassificationRules(prev => ({
            ...prev,
            [newRuleData.category]: [...(prev[newRuleData.category] || []), newRule]
        }));


        setNewRuleData({ category: '', condition: '', action: '' });
        setShowCreateRuleModal(false);

        alert('New classification rule created successfully!');
    };

    const handleViewRule = (rule) => {
        setSelectedRule(rule);
        setShowViewRuleModal(true);
    };

    const handleEditRule = (rule) => {
        setSelectedRule(rule);
        setEditRuleData({
            category: Object.keys(classificationRules).find(cat => classificationRules[cat].some(r => r.id === rule.id)),
            condition: rule.condition,
            action: rule.action
        });
        setShowEditRuleModal(true);
    };

    const handleUpdateRule = () => {
        if (!editRuleData.category || !editRuleData.condition || !editRuleData.action) {
            alert('Please fill in all required fields');
            return;
        }

        setClassificationRules(prev => {
            const updatedRules = { ...prev };
            const category = editRuleData.category;
            const ruleIndex = updatedRules[category].findIndex(rule => rule.id === selectedRule.id);

            if (ruleIndex !== -1) {
                updatedRules[category][ruleIndex] = {
                    ...updatedRules[category][ruleIndex],
                    condition: editRuleData.condition,
                    action: editRuleData.action
                };
            }

            return updatedRules;
        });

        // Reset form and close modal
        setEditRuleData({ category: '', condition: '', action: '' });
        setSelectedRule(null);
        setShowEditRuleModal(false);

        alert('Rule updated successfully!');
    };

    const handleDeleteRule = (rule) => {
        if (window.confirm(`Are you sure you want to delete the rule "${rule.id}"?`)) {
            setClassificationRules(prev => {
                const updatedRules = { ...prev };
                const category = Object.keys(updatedRules).find(cat => updatedRules[cat].some(r => r.id === rule.id));

                if (category) {
                    updatedRules[category] = updatedRules[category].filter(r => r.id !== rule.id);
                }

                return updatedRules;
            });

            alert('Rule deleted successfully!');
        }
    };
    const ClassificationRules = () => (
        <div className="space-y-6">
            {/* Header with Create Rule button */}
            <div className="flex justify-between items-center">
                <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                    Classification Rules Management
                </h2>
                <button
                    onClick={() => setShowCreateRuleModal(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg"
                >
                    <Plus size={20} />
                    Create Rule
                </button>
            </div>

            {Object.entries(classificationRules).map(([category, rules]) => (
                <div key={category} className={`p-6 rounded-xl ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <div className="flex items-center gap-3 mb-4">
                        {category === 'Power' && <Zap size={24} className="text-yellow-400" />}
                        {category === 'Communication' && <Wifi size={24} className="text-blue-400" />}
                        {category === 'Sensor' && <Gauge size={24} className="text-green-400" />}
                        <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            {category} Classification Rules
                        </h3>
                    </div>
                    <div className="space-y-3">
                        {rules.map(rule => (
                            <div key={rule.id} className={`p-4 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className={`font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                        {rule.id}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-1 rounded text-xs ${rule.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                                            {rule.status}
                                        </span>
                                        <span className="text-sm text-gray-500">
                                            {rule.triggers} triggers
                                        </span>
                                    </div>
                                </div>
                                <p className={`text-sm mb-1 ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                    <strong>Condition:</strong> {rule.condition}
                                </p>
                                <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                    <strong>Action:</strong> {rule.action}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <button
                                        onClick={() => handleViewRule(rule)}
                                        className={`p-1 rounded hover:bg-blue-500 hover:text-white transition ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}
                                        title="View Rule"
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleEditRule(rule)}
                                        className={`p-1 rounded hover:bg-yellow-500 hover:text-white transition ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}
                                        title="Edit Rule"
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteRule(rule)}
                                        className={`p-1 rounded hover:bg-red-500 hover:text-white transition ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}
                                        title="Delete Rule"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );



    const EscalationHistory = () => (
        <div className={`rounded-xl overflow-hidden shadow-lg ${isDarkTheme ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className={`${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <tr>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                ID
                            </th>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                Station
                            </th>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                Issue
                            </th>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                Action
                            </th>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                Status
                            </th>
                            <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                Technician
                            </th>
                        </tr>
                    </thead>
                    <tbody className={`divide-y ${isDarkTheme ? 'divide-gray-700' : 'divide-gray-200'}`}>
                        {escalationHistory.map((item) => (
                            <tr key={item.id} className={`${isDarkTheme ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                    {item.id}
                                </td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    {item.station}
                                </td>
                                <td className={`px-6 py-4 text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    {item.issue}
                                </td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    {item.action}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${item.status === 'completed' ? 'bg-green-500 text-white' :
                                        item.status === 'in_progress' ? 'bg-yellow-500 text-white' :
                                            'bg-blue-500 text-white'
                                        }`}>
                                        {item.status.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-500'}`}>
                                    {item.technician}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const GoogleCalendarIntegration = () => {
        const days = getDaysInMonth(currentDate);
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h3 className={`text-xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Site Visit Calendar
                    </h3>
                    <button
                        onClick={() => setShowScheduleModal(true)}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg"
                    >
                        <Plus size={20} />
                        Schedule Visit
                    </button>
                </div>

                <div className={`p-6 rounded-xl ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    {/* Calendar Header */}
                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={() => navigateMonth(-1)}
                            className={`p-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h4 className={`text-lg font-semibold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                        </h4>
                        <button
                            onClick={() => navigateMonth(1)}
                            className={`p-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1 mb-4">
                        {dayNames.map(day => (
                            <div key={day} className={`p-2 text-center text-sm font-medium ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day, index) => {
                            const eventsForDay = getEventsForDate(day);
                            const isToday = day === new Date().getDate() &&
                                currentDate.getMonth() === new Date().getMonth() &&
                                currentDate.getFullYear() === new Date().getFullYear();

                            return (
                                <div
                                    key={index}
                                    onClick={() => handleDateClick(day)}
                                    className={`min-h-[80px] p-2 border rounded-lg cursor-pointer transition ${day
                                        ? `${isDarkTheme ? 'bg-gray-700 border-gray-600 hover:bg-gray-600' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`
                                        : 'border-transparent'
                                        } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
                                >
                                    {day && (
                                        <>
                                            <div className={`text-sm font-medium mb-1 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                                {day}
                                            </div>
                                            <div className="space-y-1">
                                                {eventsForDay.slice(0, 2).map(event => (
                                                    <div
                                                        key={event.id}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleViewEvent(event);
                                                        }}
                                                        className={`text-xs p-1 rounded truncate cursor-pointer ${event.status === 'confirmed'
                                                            ? 'bg-green-500 text-white'
                                                            : event.status === 'cancelled'
                                                                ? 'bg-red-500 text-white'
                                                                : 'bg-yellow-500 text-white'
                                                            }`}
                                                        title={`${event.title} - ${event.time} with ${event.technician}`}
                                                    >
                                                        {event.title.split(' - ')[1]}
                                                    </div>
                                                ))}
                                                {eventsForDay.length > 2 && (
                                                    <div className={`text-xs ${isDarkTheme ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        +{eventsForDay.length - 2} more
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Upcoming Events List */}
                    <div className="mt-6">
                        <h5 className={`text-md font-semibold mb-3 ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                            Upcoming Site Visits
                        </h5>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                            {calendarEvents
                                .filter(event => new Date(event.date) >= new Date())
                                .sort((a, b) => new Date(a.date) - new Date(b.date))
                                .map(event => (
                                    <div key={event.id} className={`p-3 rounded-lg ${isDarkTheme ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={`font-medium text-sm ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                                                {event.title}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <span className={`px-2 py-1 rounded text-xs ${event.status === 'confirmed' ? 'bg-green-500 text-white' :
                                                    event.status === 'cancelled' ? 'bg-red-500 text-white' :
                                                        'bg-yellow-500 text-white'
                                                    }`}>
                                                    {event.status}
                                                </span>
                                                <button
                                                    onClick={() => handleViewEvent(event)}
                                                    className="p-1 rounded hover:bg-blue-500 hover:text-white transition"
                                                    title="View event details"
                                                >
                                                    <User size={14} />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs">
                                            <div className="flex items-center gap-1">
                                                <Calendar size={12} className="text-blue-400" />
                                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                                    {event.date} at {event.time}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <User size={12} className="text-green-400" />
                                                <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-600'}>
                                                    {event.technician}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className={`text-3xl font-bold ${isDarkTheme ? 'text-white' : 'text-gray-900'}`}>
                        Operational Insight Hub
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className={isDarkTheme ? 'text-gray-300' : 'text-gray-700'}></span>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className={`p-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                        title="Refresh Analytics"
                    >
                        <RefreshCw size={16} />
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className={`rounded-xl p-1 ${isDarkTheme ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                <div className="flex gap-1">
                    {[
                        { id: 'classification', label: 'Classification Rules', icon: Settings },
                        { id: 'escalation', label: 'Escalation History', icon: AlertTriangle },
                        { id: 'calendar', label: 'Site Scheduling', icon: Calendar }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setSelectedTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition ${selectedTab === tab.id
                                ? 'bg-blue-600 text-white shadow-lg'
                                : isDarkTheme ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            <tab.icon size={16} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            {selectedTab === 'classification' && <ClassificationRules />}
            {selectedTab === 'escalation' && <EscalationHistory />}
            {selectedTab === 'calendar' && <GoogleCalendarIntegration />}

            {/* Schedule Modal */}
            {showScheduleModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Schedule Site Visit</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Station *</label>
                                    <select
                                        value={scheduleData.station}
                                        onChange={(e) => setScheduleData({ ...scheduleData, station: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="">Select Station</option>
                                        <option value="Weather Station Alpha (WS-101)">Weather Station Alpha (WS-101)</option>
                                        <option value="Weather Station Beta (WS-102)">Weather Station Beta (WS-102)</option>
                                        <option value="Weather Station Gamma (WS-103)">Weather Station Gamma (WS-103)</option>
                                        <option value="Weather Station Delta (WS-104)">Weather Station Delta (WS-104)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Technicians *</label>
                                    <div className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border`}>
                                        <div className="space-y-2">
                                            {['Juan Dela Cruz', 'Maria Santos', 'Pedro Reyes', 'Ana Garcia'].map(technician => (
                                                <label key={technician} className="flex items-center gap-2">
                                                    <input
                                                        type="checkbox"
                                                        checked={scheduleData.technicians.includes(technician)}
                                                        onChange={() => handleTechnicianChange(technician)}
                                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                    />
                                                    <span className="text-sm">{technician}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Date *</label>
                                        <input
                                            type="date"
                                            value={scheduleData.date}
                                            onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                                            className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Time *</label>
                                        <input
                                            type="time"
                                            value={scheduleData.time}
                                            onChange={(e) => setScheduleData({ ...scheduleData, time: e.target.value })}
                                            className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Notes</label>
                                    <textarea
                                        value={scheduleData.notes}
                                        onChange={(e) => setScheduleData({ ...scheduleData, notes: e.target.value })}
                                        placeholder="Additional notes..."
                                        rows={3}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowScheduleModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleScheduleVisit}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Schedule Visit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Event Modal */}
            {showEventModal && selectedEvent && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-md w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Event Details</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedEvent.title}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Date & Time</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedEvent.date} at {selectedEvent.time}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Technician</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedEvent.technician}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <span className={`px-2 py-1 rounded text-xs ${selectedEvent.status === 'confirmed' ? 'bg-green-500 text-white' :
                                        selectedEvent.status === 'cancelled' ? 'bg-red-500 text-white' :
                                            'bg-yellow-500 text-white'
                                        }`}>
                                        {selectedEvent.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowEventModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Close
                                </button>
                                <button
                                    onClick={handleDeleteEvent}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                >
                                    Delete Event
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Rule Modal */}
            {showCreateRuleModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Create New Classification Rule</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category *</label>
                                    <select
                                        value={newRuleData.category}
                                        onChange={(e) => setNewRuleData({ ...newRuleData, category: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Power">Power</option>
                                        <option value="Communication">Communication</option>
                                        <option value="Sensor">Sensor</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Condition *</label>
                                    <input
                                        type="text"
                                        value={newRuleData.condition}
                                        onChange={(e) => setNewRuleData({ ...newRuleData, condition: e.target.value })}
                                        placeholder="e.g., Battery level < 20%"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Action *</label>
                                    <input
                                        type="text"
                                        value={newRuleData.action}
                                        onChange={(e) => setNewRuleData({ ...newRuleData, action: e.target.value })}
                                        placeholder="e.g., Auto-escalate to high priority"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => setShowCreateRuleModal(false)}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleCreateRule}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Create Rule
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* View Rule Modal */}
            {showViewRuleModal && selectedRule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">View Classification Rule</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Rule ID</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedRule.id}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>
                                        {Object.keys(classificationRules).find(cat => classificationRules[cat].some(r => r.id === selectedRule.id))}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Condition</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedRule.condition}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Action</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedRule.action}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <span className={`px-2 py-1 rounded text-xs ${selectedRule.status === 'active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}>
                                        {selectedRule.status}
                                    </span>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Triggers</label>
                                    <p className={`text-sm ${isDarkTheme ? 'text-gray-300' : 'text-gray-600'}`}>{selectedRule.triggers}</p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => {
                                        setShowViewRuleModal(false);
                                        setSelectedRule(null);
                                    }}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Rule Modal */}
            {showEditRuleModal && selectedRule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className={`max-w-lg w-full rounded-xl shadow-2xl ${isDarkTheme ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                        <div className="p-6">
                            <h2 className="text-xl font-bold mb-4">Edit Classification Rule</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category *</label>
                                    <select
                                        value={editRuleData.category}
                                        onChange={(e) => setEditRuleData({ ...editRuleData, category: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Power">Power</option>
                                        <option value="Communication">Communication</option>
                                        <option value="Sensor">Sensor</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Condition *</label>
                                    <input
                                        type="text"
                                        value={editRuleData.condition}
                                        onChange={(e) => setEditRuleData({ ...editRuleData, condition: e.target.value })}
                                        placeholder="e.g., Battery level < 20%"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Action *</label>
                                    <input
                                        type="text"
                                        value={editRuleData.action}
                                        onChange={(e) => setEditRuleData({ ...editRuleData, action: e.target.value })}
                                        placeholder="e.g., Auto-escalate to high priority"
                                        className={`w-full px-3 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 text-gray-900 border-gray-300'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={() => {
                                        setShowEditRuleModal(false);
                                        setSelectedRule(null);
                                        setEditRuleData({ category: '', condition: '', action: '' });
                                    }}
                                    className={`px-4 py-2 rounded-lg ${isDarkTheme ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdateRule}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Update Rule
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DecisionEngineAnalytics;
